#!/usr/bin/env python3
# Rebuilds apps/document-editor/index.html from index.before.html + build/* (Word for the web layout)
import os, re, sys
H = os.path.dirname(os.path.abspath(__file__))
APP = "$STORE_REPO/apps/document-editor/index.html"
src = open(H + "/index.before.html", encoding="utf-8").read()
B = lambda n: open(H + "/build/" + n, encoding="utf-8").read()

def cut(s, start, end, new, keep_end=True):
    i = s.index(start); j = s.index(end, i)
    return s[:i] + new + (s[j:] if keep_end else s[j + len(end):])

def rep(s, a, b, count=1):
    if s.count(a) < 1: sys.exit("missing: " + a[:80])
    return s.replace(a, b) if count == 0 else s.replace(a, b, count)

s = src
s = cut(s, '  <header class="top">', '  <div class="ribbon" id="ribbon">', B("top.html"))
s = cut(s, '  <div class="ribbon" id="ribbon">', '  <div id="findbar" hidden>', B("ribbon.html"))
s = rep(s, '    <aside id="side" hidden>', '    <button class="ic" id="sideBtn" title="Navigation pane" aria-label="Navigation pane">▤</button>\n    <aside id="side" hidden>')
s = cut(s, '  <footer class="status">', '</footer>\n', B("status.html"), keep_end=False)
s = rep(s, '.grp:has(#dictBtn[hidden]),.grp:has(#readBtn[hidden]){display:none}\n', '')
i = s.index('</style>'); s = s[:i] + B("web.css") + s[i:]
s = rep(s, '<script>\n/*INSTALL_PROMPT*/', B("web.js") + '\n<script>\n/*INSTALL_PROMPT*/')
# right-to-left paragraphs round-trip as w:bidi
s = rep(s, 'function tabsXml(el){const t=el.dataset?.tabs;if(!t)return"";', 'function tabsXml(el){const bd=el.style&&el.style.direction==="rtl"?"<w:bidi/>":"";const t=el.dataset?.tabs;if(!t)return bd;')
s = rep(s, 'return a?`<w:tabs>${a}</w:tabs>`:"";}', 'return(a?`<w:tabs>${a}</w:tabs>`:"")+bd;}')
s = rep(s, 'const tb=kid(pPr,"tabs");if(tb){', 'const bd=kid(pPr,"bidi");if(bd&&!/^(0|false|off)$/.test(wa(bd,"val")||""))o.bidi=true;const tb=kid(pPr,"tabs");if(tb){')
s = rep(s, '    if(!list&&dp.first)css.push(`text-indent:${dp.first}pt`);', '    if(dp.bidi)css.push("direction:rtl");if(!list&&dp.first)css.push(`text-indent:${dp.first}pt`);')
# menu paths that moved
s = rep(s, '(Insert → Contents)', '(References → Table of Contents)', 0)
s = rep(s, 'from File → Bring your Word documents.', 'from File → Open → Bring your Word documents.', 0)
# Word for the web opens with no side panes; they open from View → Navigation, Comments and Ask Claude
s = rep(s, 'store.get("side",innerWidth>1300)', 'store.get("side",false)')
s = rep(s, 'store.get("panel",innerWidth>1200)', 'store.get("panel",false)')
# Word for the web starts with the ruler off (View → Ruler)
s = rep(s, 'store.get("ruler",true)', 'store.get("ruler",false)', 0)
exec(open(H + "/rg1_patch.py", encoding="utf-8").read())
exec(open(H + "/w4_patch.py", encoding="utf-8").read())
exec(open(H + "/qa_r1_patch.py", encoding="utf-8").read())
exec(open(H + "/qa_r2_patch.py", encoding="utf-8").read())
exec(open(H + "/fx1_patch.py", encoding="utf-8").read())
exec(open(H + "/r3_patch.py", encoding="utf-8").read())
exec(open(H + "/ex1_patch.py", encoding="utf-8").read())
exec(open(H + "/qa_r4_patch.py", encoding="utf-8").read())
exec(open(H + "/tier_patch.py", encoding="utf-8").read())
exec(open(H + "/ask_attach_patch.py", encoding="utf-8").read())  # attach files to Ask Claude, one Ask Claude entry, 2026-12-03
exec(open(H + "/copy_prompt_patch.py", encoding="utf-8").read())  # shared copy: "Make your own copy" when Claude is off, 2026-12-03
open(APP, "w", encoding="utf-8").write(s)
print("ok", len(s))
