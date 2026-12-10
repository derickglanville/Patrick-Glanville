"""Build a public GitHub Pages artifact from the site's required files only."""
import json
import os
import re
import shutil
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "_site"
build_id = "-".join(filter(None, [os.getenv("GITHUB_SHA", "local")[:12], os.getenv("GITHUB_RUN_ID", ""), os.getenv("GITHUB_RUN_ATTEMPT", "")]))
if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir()
html = (ROOT / "index.html").read_text(encoding="utf-8")
html, count = re.subn(r'(<meta name="site-build" content=")[^"]*(")', rf'\g<1>{build_id}\2', html, count=1)
if count != 1:
    raise SystemExit("Missing site-build meta tag")
assets = set()
for ref in re.findall(r'(?:src|href)="([^"]+)"', html):
    path = urlsplit(ref).path.lstrip("/")
    if not path or ":" in ref or ref.startswith(("#", "//")):
        continue
    if path.endswith((".js", ".css", ".webmanifest", ".png", ".svg", ".ico")):
        source = ROOT / path
        if not source.is_file():
            raise SystemExit(f"Missing site asset: {path}")
        assets.add(path)
        if path.endswith((".js", ".css")):
            html = html.replace(ref, f"{path}?v={build_id}")
for path in assets:
    dest = OUT / path
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(ROOT / path, dest)
if (ROOT / "icons").is_dir():
    shutil.copytree(ROOT / "icons", OUT / "icons", dirs_exist_ok=True)
(OUT / "index.html").write_text(html, encoding="utf-8")
(OUT / ".nojekyll").write_text("", encoding="utf-8")
(OUT / "site-version.json").write_text(json.dumps({"buildId": build_id, "deployedAt": datetime.now(timezone.utc).isoformat()}), encoding="utf-8")
print(f"Built {build_id} with {len(assets)} referenced assets")
