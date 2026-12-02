# QA r2 (independent QA, round 2, 2026-12-01): fixes found by the QA pass. exec'd at the end of patch.py with `s` = the page.
# Picture size: an unlocked picture (Height and Width set separately) keeps both sides in .docx out and in
s = rep(s, 'const CW=contentWidthPx();const sw=img.style.width;if(sw.endsWith("px")){const nw=parseFloat(sw);h=Math.round(h*nw/w);w=nw;}',
           'const CW=contentWidthPx();const sw=img.style.width;if(sw.endsWith("px")){const nw=parseFloat(sw);const sh=img.style.height;const ar=String(img.style.aspectRatio||"").split("/").map(parseFloat);if(sh.endsWith("px")&&parseFloat(sh)>0)h=parseFloat(sh);else if(ar.length===2&&ar[0]>0&&ar[1]>0)h=Math.round(nw*ar[1]/ar[0]);else h=Math.round(h*nw/w);w=nw;}')
s = rep(s, 'const w=ext?Math.round(+ext.getAttribute("cx")/9525):0;const src=rid&&media[rid];',
           'const w=ext?Math.round(+ext.getAttribute("cx")/9525):0;const qh=ext?Math.round(+ext.getAttribute("cy")/9525):0;const src=rid&&media[rid];')
s = rep(s, '${w?` style="width:${Math.min(w,816)}px"`:""} alt=', '${w?` style="width:${Math.min(w,816)}px${qh>0&&qh<20000?`;aspect-ratio:${w}/${qh}`:""}"`:""} alt=')
# Claude unreachable: a raw network failure (TypeError "Failed to fetch", navigator offline) gets the offline message, not "Something went wrong"
s = rep(s, 'const errText=e=>ERR[e?.code]||"Something went wrong. Try again.";',
           'const errText=e=>ERR[e?.code]||((typeof navigator!=="undefined"&&navigator.onLine===false)||/failed to fetch|networkerror|network error|load failed/i.test(String(e&&e.message||e||""))?(ERR.network_error||"Something went wrong. Try again."):"Something went wrong. Try again.");')
# More Columns: widths / spacing / line between go to .docx and come back
s = rep(s, 'x+=await blocks(c,{...ctx,top:false});x=attachSect(x,sectFor(n,secState.start));', 'x+=await blocks(c,{...ctx,top:false});qaColsEl=c;x=attachSect(x,sectFor(n,secState.start));qaColsEl=null;')
s = rep(s, '    p.cols=[cols>1?`<w:cols w:num="${cols}" w:space="720"/>`:\'<w:cols w:space="720"/>\'];', '    p.cols=[cols>1?qaColsXml(cols):\'<w:cols w:space="720"/>\'];')
s = rep(s, 'html+=c>1&&s2.html.trim()?`<div class="cols" data-cols="${c}">${s2.html}</div>`:s2.html;', 'html+=c>1&&s2.html.trim()?`<div class="cols" data-cols="${c}"${qaColsAttrs(s2.sp)}>${s2.html}</div>`:s2.html;')
QA2_CSS = r"""
/* QA r2 */
.qaun{display:flex;align-items:center;gap:6px}.qaun input{flex:1;min-width:0}.qaun i{font-style:normal;color:var(--muted);font-size:12px}
"""
i = s.index('</style>'); s = s[:i] + QA2_CSS + s[i:]
QA2_JS = open(H + "/build/qa_r2.js", encoding="utf-8").read()
s = rep(s, '<script>\n/*INSTALL_PROMPT*/', QA2_JS + '\n<script>\n/*INSTALL_PROMPT*/')
