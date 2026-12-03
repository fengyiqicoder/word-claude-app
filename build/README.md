# Build

`../index.html` is generated from the files in this folder. From this folder run:

    bash build.sh

`build.sh` regenerates the ribbon (`build/ribgen.py`), applies the patch layers to `index.before.html` (`patch.py`, which runs every `*_patch.py` and reads `build/`), merges the dictionaries (`merge_i18n.py`, then `ask_attach_i18n.py` for the Ask Claude attach strings), then runs the store's three after-build steps (`data/i18n/apply.py`, `data/icons/apply_dock_icons.py`, `data/apply_install_prompt.py`), checks script syntax (`syntax.py`) and writes two local test pages (`mk.py`, into `www/`).

The build writes `$STORE_REPO/apps/document-editor/index.html`, so it needs a checkout of [Claude AppStore](https://github.com/fengyiqicoder/claude-appstore). Paths written as `$STORE_REPO` (that checkout) are placeholders and must be set before building: replace them in the scripts (the Python files use them as literal text). It needs Python 3 and Node, and no network.

Checked on 2026-12-03: with the store at the commit that shipped this `index.html`, the build reproduces it and the dictionary in `../i18n/` byte for byte.

- `FEATURES.md` generator and tests are not included (they read a private inventory of the original's controls and private test files).
