#!/usr/bin/env python3
# data/i18n/document-editor.json += Ask Claude attach / entry strings; labels that lose their leading ✦ (drawn as the shared icon) get stripped keys.
import json, pathlib, re
H = pathlib.Path(__file__).parent
OUT = pathlib.Path("$STORE_REPO/data/i18n/document-editor.json")
d = json.loads(OUT.read_text())
js = (H / "build/ask_attach.js").read_text()
add = {en: zh for en, zh in re.findall(r'\w+:\["((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)"\]', js[js.index("const STR={"):js.index("/* ---------- kinds")]) if "{" not in en}
add.update({"Claude can't see images here. Remove the images and ask again.": "这里 Claude 看不到图片。去掉图片后再问一次。",
            "Claude couldn't use one of the images. Remove it or try a different file.": "Claude 用不了其中一张图片。去掉它或换一个文件。", "Ask Claude": "问 Claude"})
D = d["dict"]; D.update(add)
for k, v in list(D.items()):
    if k.startswith("✦") and k[1:].strip():
        D.setdefault(k[1:].strip(), v[1:].strip() if v.startswith("✦") else v)
    if k.startswith("Ask Claude") and v.startswith("询问 Claude"): D[k] = "问 Claude" + v[len("询问 Claude"):]
P = d.get("patterns", [])
for a, b in list(P):
    if a.startswith("✦ ") and [a[2:], b[2:] if b.startswith("✦ ") else b] not in P: P.append([a[2:], b[2:] if b.startswith("✦ ") else b])
d["patterns"] = P
skip = d.get("skip", "")
for sel in [".aa-name", ".aa-sent"]:
    if sel not in skip.split(","): skip = (skip + "," + sel).strip(",")
d["skip"] = skip
OUT.write_text(json.dumps(d, ensure_ascii=False, indent=1))
print("ask-attach i18n +", len(add))
