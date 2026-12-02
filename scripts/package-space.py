"""Build a Hugging Face Space folder from the checked-out application."""

from argparse import ArgumentParser
from pathlib import Path
from shutil import copy2, copytree

ROOT = Path(__file__).resolve().parents[1]
SPACE = ROOT / "hf_space"
APP_FILES = (
    "README.md",
    "app.py",
    "detail.css",
    "detail.html",
    "detail.js",
    "language.js",
    "requirements.txt",
    "theme.css",
    "assets/earthrise.webp",
)


def main() -> None:
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path, help="New directory for the Space files")
    destination = parser.parse_args().destination.resolve()
    if any(not (SPACE / path).is_file() for path in APP_FILES):
        parser.error("One or more required files are missing from hf_space.")

    destination.mkdir(parents=True, exist_ok=False)
    for path in APP_FILES:
        target = destination / path
        target.parent.mkdir(parents=True, exist_ok=True)
        copy2(SPACE / path, target)
    copy2(ROOT / "LICENSE", destination / "LICENSE")
    copytree(
        ROOT / "src" / "kandinsky_image_sr",
        destination / "kandinsky_image_sr",
        ignore=lambda _folder, names: {"__pycache__"}.intersection(names),
    )
    print(destination)


if __name__ == "__main__":
    main()
