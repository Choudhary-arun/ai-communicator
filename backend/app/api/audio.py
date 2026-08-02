from pathlib import Path
import shutil
from uuid import uuid4

from fastapi import APIRouter, File, Form, UploadFile

from app.services.speech_service import transcribe
from app.services.translation_service import translate
from app.services.tts.manager import tts_manager

router = APIRouter(prefix="/audio", tags=["Audio"])

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/upload")
async def upload_audio(
    file: UploadFile = File(...),
    source_language: str = Form(...),
    target_language: str = Form(...),
):
    filename = f"{uuid4()}.webm"
    file_path = UPLOAD_DIR / filename

    with file_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Step 1: Convert speech to text
    transcript = transcribe(str(file_path))

    # Step 2: Translate the transcript
    if source_language == target_language:
        translated = transcript
    else:
        translated = translate(
            transcript,
            source_language,
            target_language,
        )
        tts_manager.generate(
        translated,
        target_language,
        "",
)
    print("Transcript:", transcript)
    print("Translation:", translated)

    return {
    "success": True,
    "transcript": transcript,
    "translation": translated,
    "audio": {
        "available": False,
        "url": None,
    },
}