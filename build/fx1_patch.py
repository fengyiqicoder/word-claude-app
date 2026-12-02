# File exchange r1 (real Word for the web, 2026-12-01). exec'd at the end of patch.py with `s` = the page.
# 1. Right-to-left paragraphs: in OOXML, w:jc inside a w:bidi paragraph is relative to the reading direction
#    (left/start = the leading edge, which is the RIGHT side for RTL). The app keeps text-align physical (left/right),
#    so export and import swap left/right for RTL paragraphs; no text-align (start) stays "no jc".
s = rep(s, 'const jcOf=el=>{const a=(el.style?.textAlign||el.getAttribute?.("align")||"").toLowerCase();return{center:"center",right:"right",justify:"both",end:"right"}[a]||null;};',
           'const jcOf=el=>{const a=(el.style?.textAlign||el.getAttribute?.("align")||"").toLowerCase();if(el.style&&el.style.direction==="rtl")return{center:"center",justify:"both",right:"left",start:null,left:"right",end:"right"}[a]||null;return{center:"center",right:"right",justify:"both",end:"right"}[a]||null;};')
s = rep(s, 'const css=[];if(dp.jc&&dp.jc!==(st.p.jc||"")){const j={center:"center",right:"right",end:"right",both:"justify",distribute:"justify",left:"left",start:"left"}[dp.jc];if(j)css.push("text-align:"+j);}',
           'const css=[];if(dp.jc&&dp.jc!==(st.p.jc||"")){const j=(dp.bidi?{center:"center",right:"left",end:"left",both:"justify",distribute:"justify",left:"right",start:"right"}:{center:"center",right:"right",end:"right",both:"justify",distribute:"justify",left:"left",start:"left"})[dp.jc];if(j)css.push("text-align:"+j);}')
# 2. Line numbers: one number per visual line (build/fx1.js). A paragraph that ends with a line break shows the empty line
#    after it, as Word does; the placeholder <br> of an empty paragraph is not exported as a w:br.
s = rep(s, '    return{tag,html,attrs:attrs.join(" "),list,pb,sid,toc:isToc,tocHead:isTocHead,box};',
           '    return{tag,html:/<br>(?:<\\/[a-z]+>)*$/.test(html)?html+"<br>":html,attrs:attrs.join(" "),list,pb,sid,toc:isToc,tocHead:isTocHead,box};')
s = rep(s, 'if(t==="BR"){items.push({xml:`<w:r>${rPr(f)}<w:br/></w:r>`,link:f.link,tc:f.tc});continue;}',
           'if(t==="BR"){if(fxTrailingBr(c))continue;items.push({xml:`<w:r>${rPr(f)}<w:br/></w:r>`,link:f.link,tc:f.tc});continue;}')
FX1_JS = open(H + "/build/fx1.js", encoding="utf-8").read()
s = rep(s, '<script>\n/*INSTALL_PROMPT*/', FX1_JS + '\n<script>\n/*INSTALL_PROMPT*/')
# 3. Page fill like Word for the web (sample from Word: 1 page; measured against Word's own screenshots, scale 0.784):
#    list paragraphs in a row have no space between lists (List Paragraph, contextual spacing); sub/superscript do not
#    push the line apart; a bordered paragraph has Word's 1 pt border space, not a 6 px padding; table cells use Word's
#    default cell margins (0 top/bottom); a display equation has no extra 4 pt above and below; checklist items have
#    the 3 pt after that the app itself writes to .docx (w:after="60"), not 8 pt.
FX1_CSS = r"""
/* File exchange r1: vertical metrics as in Word for the web */
.doc :is(ul,ol):has(+ :is(ul,ol)){margin-bottom:0}
.doc sub,.doc sup{line-height:0}
.doc .textbox{padding:1.33px 4px;margin:0 0 10.67px}
.doc td,.doc th{padding:1.5px 7px}
.doc .eq.disp,.doc .eq[data-display]{margin:0}
/* Word for the web shows no number on its Comments button */
#panelCount{display:none!important}
.doc ul.checklist{margin-bottom:0}.doc ul.checklist>li{margin-bottom:3pt}
"""
i = s.index('</style>'); s = s[:i] + FX1_CSS + s[i:]
