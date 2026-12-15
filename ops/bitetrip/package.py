"""Build a static BiteTrip site from the reviewed source files.

  --target web  (default) the HTTPS web preview: 576 px illustrations, plain and gzip JSON.
  --target ios  the bundle inside the iOS app: 448 px illustrations, catalogue as .gz only
                (the page inflates it, see src/runtime-catalog.js) and no raw data layers.
"""
import argparse
import gzip
import hashlib
import json
import re
import shutil
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

DATA = ("catalog", "meal-scope-country", "dining-scope-census", "dietary-corrections",
        "ingredient-guards", "meal-enrichment", "meal-expansion-45", "meal-expansion-46",
        "meal-usage-updates", "ingredient-reviews-47", "recipe-suitability-48", "ingredient-details")
ART = Path("public/illustrations/warm-paper-v1")
APP_PAGES = ("index.html", "explore.html", "saved.html", "recent.html")
LEGAL_PAGES = ("privacy.html", "support.html")
EMAIL_PLACEHOLDER = "SUPPORT_EMAIL_PLACEHOLDER"
# A phone shows the result circle at most ~150 CSS px (450 device px at 3x); the web also serves desktops.
PROFILES = {"web": {"size": 576, "quality": 87, "thumb_quality": 84},
            "ios": {"size": 448, "quality": 80, "thumb_quality": 78}}


def images(app, site, profile="web", reuse=None):
    manifest = json.loads((app / "public/data/food-art.json").read_text())
    destination = site / ART
    (destination / "thumbs").mkdir(parents=True, exist_ok=True)
    settings = PROFILES[profile]
    previous = {}
    if reuse:
        # Reuse illustrations converted by an earlier build of the same profile, if their source fingerprints match.
        prior = json.loads((reuse / "public/data/food-art.json").read_text())
        if prior.get("profile") == profile:
            previous = {row["id"]: row for row in prior["foods"]}

    def convert(row):
        food_id = row["id"]
        if not re.fullmatch(r"[A-Za-z0-9_-]+", food_id) or row["url"] != f"/{ART}/{food_id}.png":
            raise ValueError("Unexpected illustration path")
        source = app / row["url"].lstrip("/")
        target = destination / (food_id + ".webp")
        old = previous.get(food_id)
        if old and old.get("sourceSha256") == row["sha256"]:
            shutil.copyfile(reuse / ART / target.name, target)
            shutil.copyfile(reuse / ART / "thumbs" / target.name, destination / "thumbs" / target.name)
            if hashlib.sha256(target.read_bytes()).hexdigest() != old["sha256"]:
                raise ValueError("Reused illustration changed: " + food_id)
            return old
        if hashlib.sha256(source.read_bytes()).hexdigest() != row["sha256"]:
            raise ValueError("Illustration changed: " + food_id)
        with Image.open(source) as image:
            image = image.convert("RGBA")
            image.thumbnail((settings["size"], settings["size"]), Image.Resampling.LANCZOS)
            image.save(target, "WEBP", quality=settings["quality"], method=4)
            width, height = image.size
            image.thumbnail((144, 144), Image.Resampling.LANCZOS)
            image.save(destination / "thumbs" / target.name, "WEBP", quality=settings["thumb_quality"], method=4)
        return {**row, "sourceSha256": row["sha256"], "url": f"/{ART}/{target.name}",
                "width": width, "height": height,
                "sha256": hashlib.sha256(target.read_bytes()).hexdigest()}

    ids = [row["id"] for row in manifest["foods"]]
    if len(ids) != len(set(ids)):
        raise ValueError("Duplicate illustration IDs")
    with ThreadPoolExecutor(max_workers=6) as workers:
        manifest["foods"] = list(workers.map(convert, manifest["foods"]))
    manifest["profile"] = profile
    (site / "public/data").mkdir(parents=True, exist_ok=True)
    (site / "public/data/food-art.json").write_text(json.dumps(manifest, separators=(",", ":")))


def frontend(app, site, target="web"):
    files = [Path(name) for name in (*APP_PAGES, *LEGAL_PAGES, "public/favicon.svg")]
    if target == "web":
        files += [Path("public/data") / (name + ".json") for name in DATA]
    files += [path.relative_to(app) for pattern in ("*.js", "*.css") for path in (app / "src").glob(pattern)]
    for relative in files:
        path = app / relative
        if path.is_symlink() or not path.is_file():
            raise ValueError(str(relative))
        (site / relative).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(path, site / relative)
    subprocess.run(["node", str(app / "scripts/build-runtime.mjs"), str(app),
                    str(site / "public/runtime"), str(site / "public/data/food-art.json")], check=True)
    if target == "ios":
        index_path = site / "public/runtime/index.json"
        index = json.loads(index_path.read_text())
        version = site / "public/runtime" / index["version"]
        for path in version.rglob("*.json"):
            if not path.with_suffix(".json.gz").is_file():
                raise ValueError("Missing gzip copy: " + str(path))
            path.unlink()
        index["encoding"] = "gzip"
        index_path.write_text(json.dumps(index, separators=(",", ":")))
        # The app reads only the runtime catalogue. public/data keeps just the illustration index,
        # which lets the next build reuse unchanged illustrations (--reuse-images).
        return
    for path in (site / "public/data").glob("*.json"):
        path.with_suffix(".json.gz").write_bytes(gzip.compress(path.read_bytes(), compresslevel=7, mtime=0))


def configure(site, support_email=None, share_base=None, require_contact=False):
    if support_email and not re.fullmatch(r"[^@\s<>\"']+@[^@\s<>\"']+\.[^@\s<>\"']+", support_email):
        raise ValueError("Invalid support email")
    if share_base and not re.fullmatch(r"https://[^\s<>\"']+/", share_base):
        raise ValueError("Share base must be an https address ending with /")
    for name in LEGAL_PAGES:
        page = site / name
        text = page.read_text()
        if support_email:
            text = text.replace(EMAIL_PLACEHOLDER, support_email)
        if require_contact and EMAIL_PLACEHOLDER in text:
            raise ValueError("Support email is required for a release build (--support-email)")
        page.write_text(text)
    if share_base:
        meta = f'<meta name="bitetrip-share-base" content="{share_base}">'
        for name in APP_PAGES:
            page = site / name
            text = page.read_text()
            anchor = '<meta name="theme-color" content="#1e2326">'
            if anchor not in text:
                raise ValueError("Missing theme-color meta in " + name)
            page.write_text(text.replace(anchor, anchor + "\n  " + meta, 1))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("app", type=Path)
    parser.add_argument("destination", type=Path, help="New output directory")
    parser.add_argument("--target", choices=sorted(PROFILES), default="web")
    parser.add_argument("--support-email", help="Replaces the contact placeholder in privacy.html and support.html")
    parser.add_argument("--share-base", help="Public https web address used for share links inside the iOS app")
    parser.add_argument("--require-contact", action="store_true", help="Fail if the support email is not filled in")
    parser.add_argument("--reuse-images", type=Path, help="Earlier build of the same target to copy unchanged illustrations from")
    args = parser.parse_args()
    args.destination.mkdir(exist_ok=False, parents=True)
    images(args.app, args.destination, args.target, args.reuse_images)
    frontend(args.app, args.destination, args.target)
    configure(args.destination, args.support_email, args.share_base, args.require_contact)
