#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
# SmartFarm AI — start the FastAPI model server
#
# Usage:
#   bash start.sh
#
# Options (set as env vars before running):
#   MODEL_DIR          path to folder with model.safetensors   (default: .)
#   MAX_NEW_TOKENS     max tokens to generate                   (default: 400)
#   TEMPERATURE        sampling temperature                      (default: 0.7)
#   PORT               port to listen on                         (default: 8000)
#
# Example:
#   MODEL_DIR=/path/to/model PORT=8080 bash start.sh
# ─────────────────────────────────────────────────────────────

set -e

PORT="${PORT:-8000}"
MODEL_DIR="${MODEL_DIR:-.}"

echo ""
echo "======================================================"
echo "  SmartFarm AI — FastAPI backend"
echo "  Model dir : $MODEL_DIR"
echo "  Port      : $PORT"
echo "======================================================"
echo ""

# Install / upgrade dependencies
pip install -r requirements.txt --quiet

# Launch
MODEL_DIR="$MODEL_DIR" uvicorn main:app \
  --host 0.0.0.0 \
  --port "$PORT" \
  --reload \
  --log-level info
