#!/usr/bin/env python3
# data/i18n/document-editor.json = the shipped dictionary (2026-11-30) + the layer-4 strings (ribbon generator + i18n_w4.json)
import json, os
H = os.path.dirname(os.path.abspath(__file__))
base = json.load(open(H + "/i18n.shipped.20261130.json"))
add = {}
for f in ["build/i18n_ribbon.json", "i18n_w4.json", "i18n_qa.json", "i18n_r4.json"]:
    p = H + "/" + f
    if os.path.exists(p): add.update(json.load(open(p)))
d = dict(base["dict"]); d.update(add)
base["dict"] = d
json.dump(base, open("$STORE_REPO/data/i18n/document-editor.json", "w"), ensure_ascii=False, indent=1)
print("i18n", len(d), "(+", len(add), ")")
