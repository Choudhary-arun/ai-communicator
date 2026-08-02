from app.services.tts.engines.dummy_engine import DummyEngine


class TTSManager:

    def __init__(self):
        self.engine = DummyEngine()

    def generate(
        self,
        text: str,
        language: str,
        output_path: str,
    ):
        return self.engine.generate(
            text,
            language,
            output_path,
        )


tts_manager = TTSManager()