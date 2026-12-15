#!/usr/bin/env python3
"""Package only the browser application's explicit public files."""
import hashlib
import json
from pathlib import Path
import sys
import tarfile

PUBLIC_FILES = [
    "index.html", "app.js", "catalog.js", "state.js", "location.js", "styles.css",
    "data/menu-sample.json", "data/menu-catalog.json", "data/venue-locations.json",
    "assets/mark.svg", "assets/beef.svg", "assets/stew.svg", "assets/chicken.svg",
    "assets/tteokbokki.svg", "assets/tofu.svg", "assets/gimbap.svg", "assets/noodles.svg",
]

def package(source, destination):
    source = Path(source).resolve(strict=True)
    destination = Path(destination).resolve()
    hashes = {}
    for name in PUBLIC_FILES:
        path = source / name
        if path.is_symlink() or not path.is_file():
            raise ValueError(f"Missing or symlinked public file: {name}")
        hashes[name] = hashlib.sha256(path.read_bytes()).hexdigest()
    for name in PUBLIC_FILES:
        if name.endswith(".json"):
            json.loads((source / name).read_text())
    digest = hashlib.sha256(json.dumps(hashes, sort_keys=True).encode()).hexdigest()
    destination.mkdir(parents=True, exist_ok=False)
    with tarfile.open(destination / "public.tar.gz", "w:gz") as archive:
        for name in PUBLIC_FILES:
            archive.add(source / name, arcname=name, recursive=False)
    manifest = {"content_sha256": digest, "files": hashes}
    (destination / "manifest.json").write_text(json.dumps(manifest, indent=2)+"\n")
    print(json.dumps({"file_count": len(hashes), "content_sha256": digest,
                      "archive": str(destination / "public.tar.gz")}))

if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("Usage: package.py APP_DIRECTORY NEW_OUTPUT_DIRECTORY")
    package(sys.argv[1], sys.argv[2])
