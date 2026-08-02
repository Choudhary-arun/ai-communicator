from app.services.translation_service import install_language_package

print("Downloading English → Japanese model...")

install_language_package("en", "ja")

print("Done!")