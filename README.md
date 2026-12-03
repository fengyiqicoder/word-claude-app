# Word AI Alt

A free AI alternative to Microsoft Word that runs as a Claude artifact: Word for the web's layout, ribbon and shortcuts, opens and saves `.docx` files with pages, headers and footers, section breaks, comments, footnotes and tracked changes intact, everything stored on your computer, with Claude built in (draft, rewrite, proofread or translate; every AI edit is a tracked change you accept or reject).

Ask Claude also reads files you give it: click the paperclip or drop files on the Ask Claude panel (text, PDF, Word, Excel, PowerPoint and images).

**Use it:** https://claude.ai/artifact/NfDBTqMg5uTBSpbvMvf4Zw

- `index.html`: the app (single file).
- `FEATURES.md`: every control of the original, how each is implemented (code / AI / local / not possible), and the test matrix.
- `i18n/`: English and Chinese strings.
- `build/`: build script (`build.sh`), the base file (`index.before.html`), patch layers (`*_patch.py`, `build/`) and dictionaries. Paths written as `$SCRATCH` and `$STORE_REPO` are placeholders.

## Install

1. Open the link above in Claude for Mac or Windows.
2. Click **Share** at the top right and create a copy. Ask Claude only works in your own copy: in the shared original, Claude is switched off by the platform.
3. In your copy, choose **Install as app**.

Part of [Claude AppStore](https://github.com/fengyiqicoder/claude-appstore).

Unofficial. Not affiliated with, endorsed by or connected to Microsoft Corporation. "Microsoft" and "Word" are trademarks of their owner and are used only to say what this app is an alternative to. No original artwork is used.
