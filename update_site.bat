@echo off
SET /P Message=Enter commit comment:
title Intro to DSA: render, build, commit + push, publish website

@REM Always run from THIS script's folder (the repo root).
cd /d "%~dp0"

where uv >nul 2>&1
if errorlevel 1 (
  echo *** 'uv' not found on PATH. Install it ^(https://docs.astral.sh/uv/^) then re-run. ***
  pause
  exit /b 1
)

uv sync
if errorlevel 1 (
  echo *** uv sync failed. Aborting. ***
  pause
  exit /b 1
)

@REM Sync with GitHub first so the push can't be rejected (skipped on the very first run,
@REM when there is no upstream yet).
git rev-parse --abbrev-ref --symbolic-full-name @{u} >nul 2>&1
if not errorlevel 1 (
  git pull --rebase --autostash
  if errorlevel 1 (
    echo *** git pull failed ^(likely a conflict^). Resolve it, then re-run. ***
    pause
    exit /b 1
  )
)

@REM Fill in the {{ name }} links: src\ -> book\
uv run python tools\render.py
if errorlevel 1 (
  echo *** render.py failed ^(unknown link name?^). Nothing published. ***
  pause
  exit /b 1
)

@REM Clean build for GitHub Pages (site lives under /DSA_intro). A stale cache can drop new images.
if exist _build rd /s /q _build
set BASE_URL=/DSA_intro
uv run jupyter book build --html
if errorlevel 1 (
  echo *** Build FAILED. Nothing committed or published. ***
  pause
  exit /b 1
)

@REM Commit + push the source (main), then publish _build\html to gh-pages.
@REM -n adds .nojekyll, which GitHub Pages needs for folders starting with "_".
git add -A
git commit -m "%Message%"
git push -u origin main
uv run ghp-import -n -p -f _build/html
start https://ashejim.github.io/DSA_intro/
echo The site may take a few minutes to update. END
pause
