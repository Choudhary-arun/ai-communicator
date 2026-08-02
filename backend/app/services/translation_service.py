import argostranslate.package
import argostranslate.translate

def install_language_package(from_code: str, to_code: str):
    available_packages = argostranslate.package.get_available_packages()

    package_to_install = next(
        (
            package
            for package in available_packages
            if package.from_code == from_code
            and package.to_code == to_code
        ),
        None,
    )

    if package_to_install is None:
        raise Exception(f"No package found for {from_code} -> {to_code}")

    download_path = package_to_install.download()

    argostranslate.package.install_from_path(download_path)


def translate(text: str, from_code: str, to_code: str) -> str:
    installed_languages = argostranslate.translate.get_installed_languages()

    from_lang = next(lang for lang in installed_languages if lang.code == from_code)
    to_lang = next(lang for lang in installed_languages if lang.code == to_code)

    translation = from_lang.get_translation(to_lang)

    return translation.translate(text)