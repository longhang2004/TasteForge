"""Package the public landing and runnable studies for a static host."""

import argparse
import posixpath
import re
import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
STUDIES = Path("examples/composition-studies")
NEWSREADER = Path("examples/composition-library/fonts/newsreader")
CAPTURE_STATES = {
    "operational": "detail",
    "commerce": "entry",
    "editorial": "entry",
    "collection": "entry",
}


def build(output, revision):
    output.mkdir(parents=True)
    source_url = f"https://github.com/longhang2004/TasteForge/blob/{revision}/"

    def copy(source, target=None):
        destination = output / (target or source)
        destination.parent.mkdir(parents=True, exist_ok=True)
        if source.suffix != ".html":
            shutil.copyfile(ROOT / source, destination)
            return

        def link(match):
            href = match[1]
            if href.startswith(("https://", "#")):
                return match[0]
            relative, separator, fragment = href.partition("#")
            path = posixpath.normpath(posixpath.join(source.parent.as_posix(), relative))
            if (
                path.endswith(".md")
                or path.endswith("/acceptance.json")
                or path.endswith("/evidence/index.html")
                or path.startswith("evals/")
            ):
                return f'href="{source_url}{path}{separator}{fragment}"'
            return match[0]

        html = (ROOT / source).read_text(encoding="utf-8")
        destination.write_text(re.sub(r'href="([^"]+)"', link, html), encoding="utf-8")

    for name in ("index.html", "styles.css", "copy.mjs"):
        copy(Path("site") / name, Path(name))
    for name in (
        "index.html",
        "study.html",
        "gallery.css",
        "shared.css",
        "fixtures.json",
        "app.mjs",
        "operational.css",
        "operational.mjs",
        "commerce.css",
        "commerce.mjs",
        "editorial.css",
        "editorial.mjs",
        "collection.css",
        "collection.mjs",
    ):
        copy(STUDIES / name)
    for asset in sorted((ROOT / STUDIES / "assets").glob("*.svg")):
        copy(asset.relative_to(ROOT))
    for case, state in CAPTURE_STATES.items():
        for condition in ("conventional", "adapted"):
            copy(STUDIES / "evidence/pass-04" / f"{case}-{condition}-1440-{state}.png")
    for name in ("Newsreader[opsz,wght].ttf", "OFL.txt"):
        copy(NEWSREADER / name)

    # Pages serves a real 404 response for missing assets when a 404 page exists.
    (output / "404.html").write_text(
        '<!doctype html><html lang="en"><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>Page unavailable · TasteForge</title>'
        '<main><h1>Page unavailable</h1><p><a href="/">Go to TasteForge</a></p></main></html>\n',
        encoding="utf-8",
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New directory to create")
    parser.add_argument(
        "--revision", required=True, help="Published Git revision for documentation links"
    )
    args = parser.parse_args()
    build(args.output, args.revision)
