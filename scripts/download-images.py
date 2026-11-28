#!/usr/bin/env python3
"""Download every image listed in scripts/images-manifest.csv into public/images/.

Usage (from the project root, needs internet + Python 3, no extra packages):
    python3 scripts/download-images.py            # download everything that is missing / still a placeholder
    python3 scripts/download-images.py --force    # re-download and overwrite all
    python3 scripts/download-images.py --only kashmir   # only rows whose path contains "kashmir"

To use a better photo for a trip: edit the `url` column of that row in
images-manifest.csv (any direct .jpg/.png/.webp link you have rights to use), then run again with --force --only <slug>.
Files that fail are listed at the end and keep their placeholder, so the site never breaks.
"""
import argparse, csv, pathlib, sys, time, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "scripts" / "images-manifest.csv"
MARKER = ROOT / "public" / "images" / ".downloaded.txt"   # remembers files already replaced by real photos
MAGIC = (b"\xff\xd8\xff", b"\x89PNG", b"RIFF")             # jpg, png, webp

def fetch(url, tries=3):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (TheBackpacker image downloader)"})
            with urllib.request.urlopen(req, timeout=45) as r:
                data = r.read()
            if len(data) < 5000 or not data.startswith(MAGIC):
                raise ValueError("response is not a valid image")
            return data
        except Exception as e:
            last = e; time.sleep(1.5 * (i + 1))
    raise last

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", default="")
    a = ap.parse_args()
    done = set(MARKER.read_text().split("\n")) if MARKER.exists() else set()
    rows = [r for r in csv.DictReader(open(MANIFEST, encoding="utf-8")) if a.only in r["file"]]
    ok, skipped, failed = 0, 0, []
    for r in rows:
        target, url = ROOT / r["file"], r["url"].strip()
        if not url:
            failed.append((r["file"], "no url in manifest")); continue
        if r["file"] in done and not a.force:
            skipped += 1; continue
        try:
            data = fetch(url)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data); done.add(r["file"]); ok += 1
            print(f"OK    {r['file']}  ({len(data)//1024} KB)")
        except Exception as e:
            failed.append((r["file"], str(e))); print(f"FAIL  {r['file']}  -> {e}")
    MARKER.parent.mkdir(parents=True, exist_ok=True)
    MARKER.write_text("\n".join(sorted(done)))
    print(f"\nDownloaded {ok}, already done {skipped}, failed {len(failed)} (of {len(rows)}).")
    if failed:
        print("Failed files keep their placeholder image. Fix the url in scripts/images-manifest.csv and re-run.")
        sys.exit(1)

if __name__ == "__main__":
    main()
