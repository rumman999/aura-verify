"""AURA Verify — AI image detection backend.

A small FastAPI service that classifies an uploaded image as AI-generated or a real
photograph using a free, locally-hosted pretrained model (Organika/sdxl-detector).

Run:
    uvicorn main:app --reload --port 8000
"""

import io
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError
from transformers import pipeline

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("aura-verify")

MODEL_NAME = "haywoodsloan/ai-image-detector-deploy"

# Label returned by the model for AI-generated images. The model emits "artificial"
# (AI) and "real" (real photo); we normalise on this one label.
AI_LABEL = "artificial"

# When the AI probability sits inside this band the result is too close to call,
# so we report "UNCERTAIN" instead of a falsely confident verdict.
UNCERTAIN_LOW = 0.45
UNCERTAIN_HIGH = 0.55

# Origins allowed to call this API (the Vite dev server). Extend as needed.
ALLOWED_ORIGINS = [
    "http://localhost:5174",
    "http://127.0.0.1:5174",
]

# Populated at startup so the model is loaded once, not per request.
state: dict = {"detector": None}


@asynccontextmanager
async def lifespan(_: FastAPI):
    logger.info("Loading model %s (first run downloads ~330MB)...", MODEL_NAME)
    state["detector"] = pipeline("image-classification", model=MODEL_NAME)
    logger.info("Model ready.")
    yield
    state["detector"] = None


app = FastAPI(title="AURA Verify — AI Image Detection", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": state["detector"] is not None}


@app.post("/detect")
async def detect(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be an image.")

    detector = state["detector"]
    if detector is None:
        raise HTTPException(status_code=503, detail="Model is still loading. Try again shortly.")

    raw = await file.read()
    try:
        image = Image.open(io.BytesIO(raw)).convert("RGB")
    except UnidentifiedImageError:
        raise HTTPException(status_code=400, detail="Could not read the image file.")

    try:
        predictions = detector(image)
    except Exception:  # noqa: BLE001 - surface a clean error to the client
        logger.exception("Inference failed")
        raise HTTPException(status_code=500, detail="Failed to analyze the image.")

    # predictions: list of {"label": str, "score": float}
    scores = {p["label"].lower(): p["score"] for p in predictions}
    ai_score = scores.get(AI_LABEL, 0.0)

    # Verdict from the AI probability, with a low-confidence "uncertain" band.
    if UNCERTAIN_LOW <= ai_score <= UNCERTAIN_HIGH:
        verdict = "UNCERTAIN"
    elif ai_score > UNCERTAIN_HIGH:
        verdict = "AI_GENERATED"
    else:
        verdict = "AUTHENTIC"

    top = max(predictions, key=lambda p: p["score"])
    confidence = round(top["score"] * 100, 1)
    ai_probability = round(ai_score * 100, 1)

    return {
        "verdict": verdict,
        "confidence": confidence,
        "ai_probability": ai_probability,
        "raw": predictions,
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
