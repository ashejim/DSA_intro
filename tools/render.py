"""Render the site sources: src/ -> book/, filling {{ name }} from links.yml.

    uv run python tools/render.py

Copies every file from src/ to book/ (same layout, so relative links and image
paths keep working) and, in .md files, replaces each {{ name }} with its value from
links.yml. Stops on a name that isn't defined, so a typo can't publish a broken link.
book/ is generated: edit src/ and links.yml, never book/.
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT, LINKS = ROOT / "src", ROOT / "book", ROOT / "links.yml"
NAME = re.compile(r"\{\{\s*([A-Za-z_][A-Za-z0-9_]*)\s*\}\}")


def load_links(path: Path) -> dict:
    """Flat `name: value` pairs; values may be quoted. No YAML library needed."""
    links = {}
    for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        s = line.strip()
        if not s or s.startswith("#"):
            continue
        m = re.match(r"^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.+)$", s)
        if not m:
            sys.exit(f"links.yml line {n}: expected `name: value`")
        val = m.group(2).strip()
        if len(val) >= 2 and val[0] == val[-1] and val[0] in "\"'":
            val = val[1:-1]
        links[m.group(1)] = val
    return links


def main():
    links = load_links(LINKS)
    if OUT.exists():
        shutil.rmtree(OUT)
    missing = set()
    n_md = n_sub = 0
    for src in SRC.rglob("*"):
        dst = OUT / src.relative_to(SRC)
        if src.is_dir():
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        if src.suffix != ".md":
            shutil.copy2(src, dst)
            continue
        text = src.read_text(encoding="utf-8")

        def sub(m):
            nonlocal n_sub
            if m.group(1) not in links:
                missing.add(f"{m.group(1)} (in {src.relative_to(ROOT)})")
                return m.group(0)
            n_sub += 1
            return links[m.group(1)]

        dst.write_text(NAME.sub(sub, text), encoding="utf-8")
        n_md += 1
    if missing:
        sys.exit("Unknown link names (add them to links.yml):\n  " + "\n  ".join(sorted(missing)))
    print(f"rendered {n_md} pages into book/, {n_sub} links filled in")


if __name__ == "__main__":
    main()
