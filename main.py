"""
SmartFarm AI — FastAPI backend
Works on both GPU (4-bit quantized, fast) and CPU (float32, slower).
BitsAndBytes requires CUDA — on CPU the model loads in float32 automatically.

Place this file alongside your model files:
  model.safetensors, config.json, tokenizer.json,
  tokenizer_config.json, special_tokens_map.json, generation_config.json

Run:
  uvicorn main:app --host 0.0.0.0 --port 8000 --reload
"""

import os
import torch
from threading import Thread

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from transformers import (
    AutoTokenizer,
    AutoModelForCausalLM,
    BitsAndBytesConfig,
    TextIteratorStreamer,
)

# ─────────────────────────────────────────────────────────────
# Configuration
# ─────────────────────────────────────────────────────────────

MODEL_DIR          = os.getenv("MODEL_DIR",          ".")
MAX_NEW_TOKENS     = int(os.getenv("MAX_NEW_TOKENS",     "400"))
TEMPERATURE        = float(os.getenv("TEMPERATURE",      "0.7"))
TOP_P              = float(os.getenv("TOP_P",            "0.9"))
TOP_K              = int(os.getenv("TOP_K",              "50"))
REPETITION_PENALTY = float(os.getenv("REPETITION_PENALTY", "1.1"))
MAX_INPUT_LENGTH   = 512

SYSTEM_PROMPT = (
    "You are SmartFarm AI, an expert agricultural advisor. "
    "You provide accurate, practical farming advice covering crop recommendation, "
    "soil management, pest control, irrigation, equipment, financial planning, "
    "government schemes, and seasonal planning. "
    "Always give detailed, actionable, well-structured responses with clear sections, "
    "numbered steps where applicable, and specific recommendations."
)

ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# ─────────────────────────────────────────────────────────────
# App
# ─────────────────────────────────────────────────────────────

app = FastAPI(
    title="SmartFarm AI API",
    description="Fine-tuned TinyLlama 1.1B agricultural advisor",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─────────────────────────────────────────────────────────────
# Device detection — GPU uses 4-bit quant, CPU uses float32
# ─────────────────────────────────────────────────────────────

HAS_GPU = torch.cuda.is_available()
DEVICE  = "cuda" if HAS_GPU else "cpu"

print(f"\n{'='*55}")
print("SmartFarm AI — loading model")
print(f"  MODEL_DIR  : {os.path.abspath(MODEL_DIR)}")
print(f"  Device     : {DEVICE}")
if HAS_GPU:
    vram = torch.cuda.get_device_properties(0).total_memory / 1024**3
    print(f"  GPU        : {torch.cuda.get_device_name(0)}")
    print(f"  VRAM       : {vram:.1f} GB")
    print(f"  Mode       : 4-bit NF4 quantized (BitsAndBytes)")
else:
    print("  Mode       : CPU float32  (BitsAndBytes needs CUDA, skipping)")
    print("  Note       : Responses take ~30-90s on CPU — this is normal")
print(f"{'='*55}\n")

tokenizer = AutoTokenizer.from_pretrained(MODEL_DIR, trust_remote_code=True)
tokenizer.pad_token    = tokenizer.eos_token
tokenizer.padding_side = "right"

if HAS_GPU:
    # Fast GPU path — 4-bit NF4 quantization
    bnb_config = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_quant_type="nf4",
        bnb_4bit_compute_dtype=torch.float16,
        bnb_4bit_use_double_quant=True,
    )
    model = AutoModelForCausalLM.from_pretrained(
        MODEL_DIR,
        quantization_config=bnb_config,
        device_map="auto",
        torch_dtype=torch.float16,
        trust_remote_code=True,
    )
else:
    # CPU path — full float32, no BitsAndBytes (it requires CUDA)
    model = AutoModelForCausalLM.from_pretrained(
        MODEL_DIR,
        device_map="cpu",
        torch_dtype=torch.float32,
        trust_remote_code=True,
        low_cpu_mem_usage=True,   # streams weights to avoid RAM spike on load
    )

model.config.use_cache = True
model.eval()

total_params = sum(p.numel() for p in model.parameters()) / 1e6
print(f"Model loaded — {total_params:.0f}M params  |  device={DEVICE}")
if HAS_GPU:
    used = torch.cuda.memory_allocated(0) / 1024**3
    print(f"VRAM used: {used:.2f} GB")
print("Ready.\n")

# ─────────────────────────────────────────────────────────────
# Schemas
# ─────────────────────────────────────────────────────────────

class ChatRequest(BaseModel):
    instruction: str = Field(..., min_length=1, max_length=1000)
    input_text:  str = Field("", max_length=2000)

class HealthResponse(BaseModel):
    status:    str
    model_dir: str
    device:    str
    vram_gb:   float | None

# ─────────────────────────────────────────────────────────────
# Endpoints
# ─────────────────────────────────────────────────────────────

@app.get("/health", response_model=HealthResponse)
def health():
    vram = None
    if HAS_GPU:
        vram = round(torch.cuda.memory_allocated(0) / 1024**3, 2)
    return HealthResponse(
        status="ok",
        model_dir=os.path.abspath(MODEL_DIR),
        device=DEVICE,
        vram_gb=vram,
    )


@app.post("/generate")
async def generate(req: ChatRequest):
    user_msg = (
        f"{req.instruction.strip()}\n\n{req.input_text.strip()}"
        if req.input_text.strip()
        else req.instruction.strip()
    )
    prompt = (
        f"<|system|>\n{SYSTEM_PROMPT}</s>\n"
        f"<|user|>\n{user_msg}</s>\n"
        f"<|assistant|>\n"
    )

    inputs = tokenizer(
        prompt,
        return_tensors="pt",
        truncation=True,
        max_length=MAX_INPUT_LENGTH,
        padding=False,
    ).to(DEVICE)

    if inputs["input_ids"].shape[1] >= MAX_INPUT_LENGTH:
        raise HTTPException(
            status_code=422,
            detail="Prompt too long. Shorten your instruction or context."
        )

    streamer = TextIteratorStreamer(
        tokenizer,
        skip_prompt=True,
        skip_special_tokens=True,
        timeout=300.0,   # generous timeout for CPU inference
    )

    gen_kwargs = dict(
        **inputs,
        streamer=streamer,
        max_new_tokens=MAX_NEW_TOKENS,
        temperature=TEMPERATURE,
        top_p=TOP_P,
        top_k=TOP_K,
        do_sample=True,
        pad_token_id=tokenizer.eos_token_id,
        eos_token_id=tokenizer.eos_token_id,
        repetition_penalty=REPETITION_PENALTY,
    )

    Thread(target=model.generate, kwargs=gen_kwargs, daemon=True).start()

    def token_stream():
        try:
            for token in streamer:
                if token:
                    safe = token.replace("\n", "\\n")
                    yield f"data: {safe}\n\n"
        except Exception as e:
            yield f"data: [ERROR] {e}\n\n"
        finally:
            yield "data: [DONE]\n\n"

    return StreamingResponse(
        token_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control":     "no-cache",
            "X-Accel-Buffering": "no",
            "Connection":        "keep-alive",
        },
    )