# AURA Verify — AI Image Detection Backend

A small [FastAPI](https://fastapi.tiangolo.com/) service that detects whether an
uploaded image is **AI-generated** or a **real photograph**, using the free,
locally-hosted [`Organika/sdxl-detector`](https://huggingface.co/Organika/sdxl-detector)
model via 🤗 `transformers`. No API key required; works offline after the first run.

## Setup & run

```bash
cd backend
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

> **First run** downloads the model (~330 MB) into `~/.cache/huggingface`. The startup
> log prints `Model ready.` once it can serve requests. Until then `/detect` returns
> HTTP 503.

## Endpoints

### `GET /health`
```json
{ "status": "ok", "model_loaded": true }
```

### `POST /detect`
Multipart form upload with field `file` (an image).

```bash
curl -F "file=@some.jpg" http://localhost:8000/detect
```

Response:
```json
{
  "verdict": "AI_GENERATED",   // or "AUTHENTIC"
  "confidence": 94.2,           // % confidence in the verdict
  "ai_probability": 94.2,       // % probability the image is AI-generated
  "raw": [ { "label": "artificial", "score": 0.942 }, ... ]
}
```

Interactive API docs are available at <http://localhost:8000/docs>.

## CORS

The Vite dev origin (`http://localhost:5173`) is allowed by default — see
`ALLOWED_ORIGINS` in [main.py](main.py) to add more.
