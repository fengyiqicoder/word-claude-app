# Layer 4 (2026-11-30 rebuild to the owner's policy): Word for the web's full inventory. exec'd from patch.py after rg1.
W4 = "".join(B(n) for n in ["w4a.js", "w4b.js", "w4c.js", "w4d.js", "w4e.js", "w4f.js", "w4g.js", "w4h.js", "w4i.js"])
s = rep(s, '<script>\n/*INSTALL_PROMPT*/', W4 + '\n<script>\n/*INSTALL_PROMPT*/')
i = s.index('</style>'); s = s[:i] + B("w4.css") + B("w4h.css") + s[i:]

# ---- .docx export: endnotes, bookmarks, paragraph borders, cell borders / vertical alignment / text alignment,
#      pinned header rows, table alt text, page borders, line numbers, page number format, bullet glyphs, number punctuation
s = rep(s, 'const fnEls=[...root.querySelectorAll("sup.fn")];', 'const fnEls=[...root.querySelectorAll("sup.fn:not([data-kind=\'end\'])")];const enEls=[...root.querySelectorAll("sup.fn[data-kind=\'end\']")];const enMap=new Map(enEls.map((e,i)=>[e,i+1]));')
s = rep(s, 'if(c.classList?.contains("fn")){const k=fnMap.get(c);', 'if(c.classList?.contains("bm")){const bid=++revN+20000;items.push({xml:`<w:bookmarkStart w:id="${bid}" w:name="${xe(String(c.dataset.name||"Bookmark").replace(/[^A-Za-z0-9_]/g,"_").slice(0,40))}"/><w:bookmarkEnd w:id="${bid}"/>`,link:f.link});continue;}\n      if(c.classList?.contains("fn")&&c.dataset.kind==="end"){const k=enMap.get(c);if(k)items.push({xml:`<w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:endnoteReference w:id="${k}"/></w:r>`,link:f.link,tc:f.tc});continue;}\n      if(c.classList?.contains("fn")){const k=fnMap.get(c);')
s = rep(s, '  zip.file("[Content_Types].xml",ct0);\n', '''  if(enEls.length){const esep=`<w:endnote w:type="separator" w:id="-1"><w:p><w:r><w:separator/></w:r></w:p></w:endnote><w:endnote w:type="continuationSeparator" w:id="0"><w:p><w:r><w:continuationSeparator/></w:r></w:p></w:endnote>`;
    zip.file("word/endnotes.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\\n<w:endnotes xmlns:w="${NS.w}" xmlns:r="${NS.r}">${esep}${enEls.map((e,i)=>`<w:endnote w:id="${i+1}"><w:p><w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:endnoteRef/></w:r><w:r><w:t xml:space="preserve"> ${xe(e.dataset.note||"")}</w:t></w:r></w:p></w:endnote>`).join("")}</w:endnotes>`);
    if(!/Target="(?:\\/word\\/)?endnotes\\.xml"/.test(relsXml))addRel("endnotes","endnotes.xml");
    if(!/PartName="\\/word\\/endnotes\\.xml"/.test(ct0))ct0=ct0.replace(/<\\/Types>\\s*$/,'<Override PartName="/word/endnotes.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml"/></Types>');}
  zip.file("[Content_Types].xml",ct0);
''')
s = rep(s, 'border:!ctx.box&&!!c.style.borderBottomStyle&&c.style.borderBottomStyle!=="none"', 'border:!ctx.box&&w4pBdr(c)')
s = rep(s, "else if(o.border)pPr+='<w:pBdr><w:bottom w:val=\"single\" w:sz=\"6\" w:space=\"1\" w:color=\"auto\"/></w:pBdr>';", "else if(o.border)pPr+=(typeof o.border===\"string\"?o.border:'<w:pBdr><w:bottom w:val=\"single\" w:sz=\"6\" w:space=\"1\" w:color=\"auto\"/></w:pBdr>');")
s = rep(s, '{x+=await para(inl,{style:ctx.style,blockTc:ctx.blockTc,f:ctx.f,shade:ctx.shade,box:ctx.box});}', '{x+=await para(inl,{style:ctx.style,blockTc:ctx.blockTc,f:ctx.f,shade:ctx.shade,box:ctx.box,jc:ctx.jc});}')
s = rep(s, 'let inner=await blocks(c.td,{f:{...(c.td.tagName==="TH"?{b:true}:{}),...(tcol?{color:tcol}:{})},blockTc:rtc});', 'let inner=await blocks(c.td,{f:{...(c.td.tagName==="TH"?{b:true}:{}),...(tcol?{color:tcol}:{})},blockTc:rtc,jc:({center:"center",right:"right",justify:"both"})[c.td.style.textAlign]});')
s = rep(s, '${bg?`<w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>`:""}</w:tcPr>${inner}</w:tc>`;col+=c.cs;emitted++;}', '${w4tcB(c.td)}${bg?`<w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>`:""}${w4tcV(c.td)}</w:tcPr>${inner}</w:tc>`;col+=c.cs;emitted++;}')
s = rep(s, 'const head=[...tr.cells].length&&[...tr.cells].every(c=>c.tagName==="TH")&&ri===0;', 'const head=([...tr.cells].length&&[...tr.cells].every(c=>c.tagName==="TH")&&ri===0)||tr.dataset.pin==="1";')
s = rep(s, 'w:noHBand="0" w:noVBand="1"/></w:tblPr>', 'w:noHBand="0" w:noVBand="1"/>${w4tblCap(tbl)}</w:tblPr>')
s = rep(s, "    p.cols=[cols>1?`<w:cols w:num=\"${cols}\" w:space=\"720\"/>`:'<w:cols w:space=\"720\"/>'];", "    p.cols=[cols>1?`<w:cols w:num=\"${cols}\" w:space=\"720\"/>`:'<w:cols w:space=\"720\"/>'];\n    p.pgBorders=w4pgB();p.lnNumType=w4lnN();{const pn=w4pgN();if(pn)p.pgNumType=pn;}")
s = rep(s, '"bullet"+({circle:":◦",square:":▪"}[lst]||"")', '"bullet"+(el.dataset?.bul?":"+el.dataset.bul:({circle:":◦",square:":▪"}[lst]||""))')
s = rep(s, '({"upper-roman":"upperRoman","lower-roman":"lowerRoman","upper-alpha":"upperLetter","lower-alpha":"lowerLetter"}[lst]||"decimal")', '(({"upper-roman":"upperRoman","lower-roman":"lowerRoman","upper-alpha":"upperLetter","lower-alpha":"lowerLetter"}[el.dataset?.fmt||lst]||"decimal")+(el.dataset?.np&&el.dataset.np!=="."?"|"+el.dataset.np:""))')
s = rep(s, 'else{const fmt=k;lv+=`<w:lvl w:ilvl="${i}"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="%${i+1}."/>', 'else{const[fmt,np]=k.split("|");lv+=`<w:lvl w:ilvl="${i}"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${np==="()"?"(":""}%${i+1}${np==="()"||np===")"?")":"."}"/>')
# import: endnotes keep their kind
import re as _re
m = _re.search(r'const k=\(n\[0\]==="f"\?"foot":"end"\)\+wa\(c,"id"\);html\+=`<sup class="fn" contenteditable="false"', s)
if not m: sys.exit("missing: endnote import")
s = s[:m.end()] + '${k.startsWith("end")?\' data-kind="end"\':""}' + s[m.end():]
# the old "Ask Claude" shortcut ⌘K conflicts with Word's Insert Link; Word's ⌘K stays Insert Link and Claude moves to ⌘J
s = rep(s, 'if(k==="k"&&!e.shiftKey&&!e.altKey){const s=getSelection();const hasSel=s.rangeCount&&!s.isCollapsed&&page.contains(s.anchorNode);if(sample&&!hasSel){stop();openAsk();}return;}', 'if(false){}')
# import: paragraph borders on every side (not only the bottom rule)
s = rep(s, 'if(tag==="p"&&bd0&&kid(bd0,"bottom")&&!kid(bd0,"top")&&!/^(none|nil)$/.test(wa(kid(bd0,"bottom"),"val")||""))css.push("border-bottom:1px solid #000");', 'if(tag==="p"&&bd0&&!(kid(bd0,"top")&&kid(bd0,"left")&&kid(bd0,"right")&&kid(bd0,"bottom")))for(const sd of["top","left","bottom","right"]){const e=kid(bd0,sd);if(!e)continue;const v=wa(e,"val")||"";if(/^(none|nil)$/.test(v))continue;const sz=(+(wa(e,"sz")||4))/8;const c=wa(e,"color");css.push(`border-${sd}:${Math.max(1,(v==="double"?sz*3:sz)*96/72).toFixed(2)}px ${v==="double"?"double":/dash/i.test(v)?"dashed":/dot/i.test(v)?"dotted":"solid"} ${c&&/^[0-9A-Fa-f]{6}$/.test(c)?"#"+c:"#000"}`);}')
# after bringing in several documents they are listed under My documents on the start page (Word has no Recent tab in its Navigation pane)
s = rep(s, 'zh(". They\'re under Recent in the navigation pane.","。可在导航窗格的“最近”里找到。")', 'zh(". They\'re under My documents on the start page.","。可在开始页的“我的文档”里找到。")')
s = rep(s, 'renderRecent();if(ok){showRecentPane();const first=index[0];if(first)await openRecent(first.id);}', 'renderRecent();if(ok){const first=index[0];if(first)await openRecent(first.id);showRecentPane();}')
# Keyboard Shortcuts dialog: ⌘J / Ctrl+J is the Claude chat (owner rule), ⌘K Insert Link, ⌘⇧J Justify, Word's list and bullet keys
s = rep(s, '["Ask Claude",KMOD+"K"],', '["Ask Claude (chat beside the page)",KMOD+KSH+"Y"],')
s = rep(s, '["Align left / center / right / justify",`${KMOD}L / E / R / J`]', '["Align left / center / right / justify",`${KMOD}L / E / R / J`]')
s = rep(s, '["Bullets",KMOD+KSH+"L"]', '["Bullets / Numbering",`${KMOD}. / ${KMOD}/`]')
s = rep(s, '["Link (text selected)",KMOD+"K"]', '["Insert link",KMOD+"K"],["Draft with Claude (empty line)",KALT+"I"]')
s = rep(s, '["Comment",isMac?"⌘⌥A":"Ctrl+Alt+M"]', '["New comment",KMOD+KALT+"M"],["Endnote",KMOD+KALT+"E"]')
