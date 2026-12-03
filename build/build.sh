#!/bin/bash
# Word AI Alt: rebuild apps/document-editor/index.html from sources, then the three maintainer steps.
set -e
cd "$(dirname "$0")"
R=$STORE_REPO
APP=$R/apps/document-editor/index.html
(cd build && python3 ribgen.py)
python3 patch.py
python3 merge_i18n.py
python3 ask_attach_i18n.py
(cd $R && python3 data/i18n/apply.py document-editor && python3 data/icons/apply_dock_icons.py document-editor && python3 data/apply_install_prompt.py document-editor)
for k in 'DOCK_ART' 'INSTALL_PROMPT' 'st!=="installed"'; do grep -q -- "$k" "$APP" || { echo "BUILD REFUSED: $k missing"; exit 1; }; done
python3 syntax.py "$APP"
python3 mk.py
