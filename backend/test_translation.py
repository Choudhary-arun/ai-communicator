from app.services.translation_service import translate

text = translate(
    "Hello, how are you?",
    "en",
    "ja",
)

print(text)