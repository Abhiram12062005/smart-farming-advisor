# SmartFarm AI — FastAPI Backend

Serves the fine-tuned TinyLlama 1.1B model via a streaming HTTP API.

## File placement

Copy these three files into the **same folder** as your saved model files:

```
your-model-folder/
├── main.py                  ← this file
├── requirements.txt         ← this file
├── start.sh                 ← this file
├── model.safetensors        ← your trained weights
├── config.json
├── tokenizer.json
├── tokenizer_config.json
├── special_tokens_map.json
└── generation_config.json
```

If you keep this file in a separate folder, set the `MODEL_DIR` environment
variable to the path of your model folder (see below).

## Quick start

```bash
# Install dependencies
pip install -r requirements.txt

# Start the server (model files are in the current directory)
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Or use the start script
bash start.sh
```

## Environment variables

| Variable           | Default | Description                              |
|--------------------|---------|------------------------------------------|
| `MODEL_DIR`        | `.`     | Path to folder containing model.safetensors |
| `MAX_NEW_TOKENS`   | `400`   | Max tokens generated per response        |
| `TEMPERATURE`      | `0.7`   | Sampling temperature                     |
| `TOP_P`            | `0.9`   | Nucleus sampling threshold               |
| `TOP_K`            | `50`    | Top-K sampling                           |
| `REPETITION_PENALTY` | `1.1` | Penalise repeated phrases               |
| `PORT`             | `8000`  | Port (used by start.sh only)             |

Example with custom model path:

```bash
MODEL_DIR=/home/user/models/smartfarm uvicorn main:app --port 8000
```

## API endpoints

### `GET /health`
Returns model status. Polled by the Next.js sidebar every 15 seconds.

```json
{
  "status": "ok",
  "model_dir": "/absolute/path/to/model",
  "device": "cuda",
  "vram_gb": 3.14
}
```

### `POST /generate`
Streams the model response as Server-Sent Events.

**Request body:**
```json
{
  "instruction": "Recommend farm equipment",
  "input_text": "Farm size: 5 acres, Crop: Rice, Budget: ₹2 lakh"
}
```

**Response:** `text/event-stream`
```
data: For\n
data:  a\n
data:  5-acre\n
...
data: [DONE]
```

`input_text` is optional — leave it empty for simple questions.

## GPU memory

| Setting           | Approx VRAM |
|-------------------|-------------|
| 4-bit NF4 load    | ~0.7 GB     |
| During generation | ~2–3 GB     |
| Safe minimum      | 4 GB VRAM   |

On CPU (no GPU), generation will work but be very slow (~30–60s per response).

## Production

For production deployment, run with gunicorn instead of uvicorn:

```bash
pip install gunicorn
gunicorn -w 1 -k uvicorn.workers.UvicornWorker main:app --bind 0.0.0.0:8000
```

Use only **1 worker** — the model is loaded into GPU memory once and shared.
Multiple workers would try to load multiple model copies and exhaust VRAM.
