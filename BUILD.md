# Building the site

Jupyter Book 2 (MyST) in a uv-managed environment (`pyproject.toml` + `uv.lock`).

**Layout**
- `src/`: the page sources, images, worksheets and downloads. Edit these.
- `links.yml`: the link dictionary. Define each link once; use `{{ name }}` in any page.
- `tools/render.py`: copies `src/` to `book/` and fills in the `{{ name }}` links.
  It stops on an unknown name.
- `book/`: generated, do not edit (git-ignored). `myst.yml` builds from here.

**Build**

    uv sync                                    # once per machine
    uv run python tools/render.py              # src/ -> book/
    rm -rf _build && uv run jupyter book build --html    # site in _build/html

Clear `_build` before building: a stale build cache can silently leave out new images.
Preview while editing: `uv run jupyter book start` (re-run render.py after editing `src/`).

The unit pages, practice pages, terms page, resources page and worksheet PDFs are
generated from the instructor materials by an export script kept outside this repo.
Edit the source materials and re-export rather than editing those files by hand.
