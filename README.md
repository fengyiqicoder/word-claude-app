# Word AI Alt

A free AI alternative to Microsoft Word that runs as a Claude artifact: Word for the web's layout, ribbon and shortcuts, opens and saves `.docx` files with pages, headers and footers, section breaks, comments, footnotes and tracked changes intact, everything stored on your computer, with Claude built in (draft, rewrite, proofread or translate; every AI edit is a tracked change you accept or reject).

**Use it:** https://claude.ai/artifact/NfDBTqMg5uTBSpbvMvf4Zw

- `index.html`: the app (single file).
- `FEATURES.md`: every control of the original, how each is implemented (code / AI / local / not possible), and the test matrix.
- `i18n/`: English and Chinese strings.
- `build/`: build script (`build.sh`), the base file (`index.before.html`), patch layers (`*_patch.py`, `build/`) and dictionaries. Paths written as `$SCRATCH` and `$STORE_REPO` are placeholders.

Part of [Claude AppStore](https://github.com/fengyiqicoder/claude-appstore).

Unofficial. Not affiliated with, endorsed by or connected to Microsoft Corporation. "Microsoft" and "Word" are trademarks of their owner and are used only to say what this app is an alternative to. No original artwork is used.
