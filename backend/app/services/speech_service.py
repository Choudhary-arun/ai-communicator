from pathlib import Path
from faster_whisper import WhisperModel

# Project root (AI_Communicator)
PROJECT_ROOT = Path(__file__).resolve().parents[3]

MODEL_PATH = PROJECT_ROOT / "models" / "faster-whisper-tiny"

print(f"Loading Whisper model from: {MODEL_PATH}")

model = WhisperModel(
    str(MODEL_PATH),
    device="cpu",
    compute_type="int8",
)


def transcribe(audio_path: str) -> str:
    segments, info = model.transcribe(audio_path)

    text = " ".join(segment.text for segment in segments)

    return text.strip()