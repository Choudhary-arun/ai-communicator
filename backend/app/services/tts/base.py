from abc import ABC, abstractmethod


class BaseTTSEngine(ABC):

    @abstractmethod
    def generate(
        self,
        text: str,
        language: str,
        output_path: str,
    ) -> str:
        pass