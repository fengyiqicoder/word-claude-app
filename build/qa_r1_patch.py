# QA r1 (independent QA, 2026-12-01): fixes found by the QA pass. exec'd at the end of patch.py with `s` = the page.
QA_CSS = r"""
/* QA r1 */
.dlg .qax{position:absolute;top:10px;right:12px;border:0;background:transparent;font-size:20px;line-height:1;color:var(--muted);cursor:pointer;padding:2px 7px;border-radius:4px}
.dlg .qax:hover{background:rgba(127,127,127,.15)}
.dlg h2{padding-right:30px}
.qalk label{display:flex;flex-direction:column;gap:4px;font-size:13px;margin-bottom:10px}
.qatabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin:4px 0 10px}
.qatabs button{border:0;background:none;padding:6px 10px;font:inherit;font-size:13px;color:var(--muted);border-bottom:2px solid transparent;cursor:pointer}
.qatabs button.on{color:inherit;border-bottom-color:#2f5bd3;font-weight:600}
.qahb{max-height:220px;overflow:auto;display:flex;flex-direction:column;gap:2px}
.qahb .hd{font-size:11px;color:var(--muted);margin:6px 0 2px}
.qahbi{text-align:left;border:1px solid transparent;background:none;padding:5px 8px;border-radius:4px;font:inherit;font-size:13px;cursor:pointer;color:inherit}
.qahbi:hover{background:rgba(127,127,127,.12)}.qahbi.on{border-color:#2f5bd3}
.qast h3{font-size:13px;margin:10px 0 0}.qast .sub2{margin:0 0 6px;font-size:12px}
.qack{display:flex;gap:6px;align-items:center;font-size:13px}.qapg{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}.qats{display:flex;flex-wrap:wrap;gap:4px}
.qapd h4{grid-column:1/-1}
.doc [data-kn]{break-after:avoid}.doc [data-kl]{break-inside:avoid}.doc [data-pbb]{break-before:page}
"""
i = s.index('</style>'); s = s[:i] + QA_CSS + s[i:]
# B3: Font Color with only a caret colours the text typed next
s = rep(s, 'function w4fontColor(hex){if(docMode==="viewing"){viewBlock();return;}ensureFocus();const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast(ZZ("Select the text first.","请先选择文字。"));return;}',
           'function w4fontColor(hex){if(docMode==="viewing"){viewBlock();return;}ensureFocus();const s=getSelection();if(!s.rangeCount)return;if(s.isCollapsed){document.execCommand("styleWithCSS",false,true);document.execCommand("foreColor",false,hex||"#1b1c1f");document.execCommand("styleWithCSS",false,false);return;}')
# B7: ⌘Z / Ctrl+Y also work while a pane button has focus (e.g. right after Replace All)
s = rep(s, 'const inPage=page.contains(document.activeElement)||document.activeElement===page||document.activeElement===document.body;\n  if(k==="z"&&!e.altKey&&inPage)',
           'const inPage=page.contains(document.activeElement)||document.activeElement===page||document.activeElement===document.body||(document.activeElement&&/^(BUTTON|A)$/.test(document.activeElement.tagName)&&!document.activeElement.closest("#dlg,#tellWrap"));\n  if(k==="z"&&!e.altKey&&inPage)')
# B9: ⌘] / ⌘[ (Ctrl+] / Ctrl+[) grow / shrink the font, as in Word
s = rep(s, 'else if(k==="]"||k==="["){e.preventDefault();exec(k==="]"?"indent":"outdent");}', 'else if(k==="]"||k==="["){e.preventDefault();growFont(k==="]"?1:-1);}')
# Word Count from the status bar opens the current Document stats dialog
s = rep(s, '$("wc").onclick=wordCountDialog;', '$("wc").onclick=()=>wordCountDialog();')
# Paragraph dialog pagination options and "Don't add space…" round-trip through .docx
s = rep(s, 'let pPr="";if(o.style)pPr+=`<w:pStyle w:val="${xe(o.style)}"/>`;', 'let pPr="";if(o.style)pPr+=`<w:pStyle w:val="${xe(o.style)}"/>`;if(o.keep)pPr+=o.keep;')
s = rep(s, 'if(o.jc)pPr+=`<w:jc w:val="${o.jc}"/>`;', 'if(o.cs)pPr+=o.cs;if(o.jc)pPr+=`<w:jc w:val="${o.jc}"/>`;')
s = rep(s, 'x+=await para([...c.childNodes],{style:st,jc:jcOf(c),', 'x+=await para([...c.childNodes],{keep:qaKeep(c),cs:qaCs(c),style:st,jc:jcOf(c),')
s = rep(s, 'x+=await para([...c.childNodes],{style:ds==="Subtitle"', 'x+=await para([...c.childNodes],{keep:qaKeep(c),cs:qaCs(c),style:ds==="Subtitle"')
s = rep(s, 'const bd=kid(pPr,"bidi");if(bd&&', '{const qf=n=>{const e=kid(pPr,n);return e?!/^(0|false|off)$/.test(wa(e,"val")||""):null;};if(qf("keepNext"))o.kn=true;if(qf("keepLines"))o.kl=true;if(qf("widowControl")===false)o.nowc=true;if(qf("contextualSpacing"))o.cs=true;}const bd=kid(pPr,"bidi");if(bd&&')
s = rep(s, 'if(dp.tabs)attrs.push(`data-tabs="${esc(dp.tabs)}"`);', 'if(dp.tabs)attrs.push(`data-tabs="${esc(dp.tabs)}"`);if(dp.kn)attrs.push(\'data-kn="1"\');if(dp.kl)attrs.push(\'data-kl="1"\');if(dp.nowc)attrs.push(\'data-nowc="1"\');if(dp.cs)attrs.push(\'data-cs="1"\');')
# right-click with no selection puts the caret where you clicked (Word), not at the start of the word, so context-menu Paste lands there
s = rep(s, 'if(!hasSel&&!img){w=wordAt(e.clientX,e.clientY);if(w){const s2=getSelection();const rr=w.range.cloneRange();rr.collapse(true);s2.removeAllRanges();s2.addRange(rr);}}',
           'if(!hasSel&&!img){w=wordAt(e.clientX,e.clientY);if(w){const s2=getSelection();const cr=document.caretRangeFromPoint?document.caretRangeFromPoint(e.clientX,e.clientY):null;const rr=cr&&page.contains(cr.startContainer)?cr:w.range.cloneRange();rr.collapse(true);s2.removeAllRanges();s2.addRange(rr);}}')
# installed window: keep every control below the 8 px drag strip
QA_CSS2 = "body.app .top{padding-top:10px}"
i = s.index('</style>'); s = s[:i] + QA_CSS2 + s[i:]
# .docx import keeps custom bullet glyphs (Bullet Library: ★ ➢ ◆ ✓ …) — export already writes them as w:lvlText
s = rep(s, 'absFmt[id][wa(l,"ilvl")]={fmt:wa(kid(l,"numFmt"),"val")||"decimal",start:+(wa(kid(l,"start"),"val")||1)};', 'absFmt[id][wa(l,"ilvl")]={fmt:wa(kid(l,"numFmt"),"val")||"decimal",start:+(wa(kid(l,"start"),"val")||1),txt:wa(kid(l,"lvlText"),"val")||""};')
s = rep(s, 'list={numId,ilvl,ordered:!/^(bullet|none)$/.test(f.fmt),fmt:f.fmt,start:f.start};', 'list={numId,ilvl,ordered:!/^(bullet|none)$/.test(f.fmt),fmt:f.fmt,start:f.start,txt:f.txt||""};')
s = rep(s, ':L.ordered&&/letter/i.test(L.fmt)?` style="list-style-type:${L.fmt==="upperLetter"?"upper-alpha":"lower-alpha"}"`:"";html+=`<${tag}${start}${st}>',
           ':L.ordered&&/letter/i.test(L.fmt)?` style="list-style-type:${L.fmt==="upperLetter"?"upper-alpha":"lower-alpha"}"`:(!L.ordered&&L.txt&&[...L.txt].length===1&&!/[\\u2022\\uF000-\\uF0FFo§▪◦·•☐☒"\'<>&\\\\]/.test(L.txt))?` data-bul="${esc(L.txt)}" style="list-style-type:&quot;${esc(L.txt)}  &quot;"`:"";html+=`<${tag}${start}${st}>')
# a poisoned / non-array document index in localStorage must not break the start
s = rep(s, 'let index=store.get("index",[]);', 'let index=(v=>Array.isArray(v)?v.filter(d=>d&&typeof d==="object"&&d.id):[])(store.get("index",[]));')
# B21: Checklist put the caret at the start of the first item whenever the caret sat in text (the "selection lost" test was always true)
s = rep(s, 'if(u&&!page.contains(getSelection().anchorNode&&getSelection().anchorNode.nodeType===1&&getSelection().anchorNode!==page?getSelection().anchorNode:null)){const li=u.querySelector("li");if(li)try{placeCaret(li,false);}catch{}}',
           'if(u&&!(getSelection().anchorNode&&page.contains(getSelection().anchorNode)&&getSelection().anchorNode!==page)){const li=u.querySelector("li");if(li)try{placeCaret(li,false);}catch{}}')
# the QA r1 script runs last
QA_JS = open(H + "/build/qa_r1.js", encoding="utf-8").read()
s = rep(s, '<script>\n/*INSTALL_PROMPT*/', QA_JS + '\n<script>\n/*INSTALL_PROMPT*/')
