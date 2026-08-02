from app.services.tts.base import BaseTTSEngine


class DummyEngine(BaseTTSEngine):

    def generate(
        self,
        text: str,
        language: str,
        output_path: str,
    ) -> str:
        print("========== TTS ==========")
        print("Language :", language)
        print("Text     :", text)
        print("=========================")

        return ""