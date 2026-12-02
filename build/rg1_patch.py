# QA regression 2026-11-28 (rg1): agreed changes + fixes, applied after patch.py's own edits (exec'd from patch.py)
# 1) default fonts follow the UI language like Word for the web: zh-CN 等线 / 等线 Light, en Aptos / Aptos Display
s = rep(s, '  --docfont:Aptos,Calibri,"Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif;',
 '  --docfont:Aptos,Calibri,"Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif;\n  --hfont:"Aptos Display",Aptos,Calibri,"Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif;')
s = rep(s, '.doc h1{font-size:20pt}', '.doc h1,.doc h2,.doc h3,.doc h4,.doc h5,.doc h6{font-family:var(--hfont)}.doc h1{font-size:20pt}')
s = rep(s, 'const FONTS=["Aptos",', 'if(window.__ZH){document.documentElement.style.setProperty("--docfont",\'"等线","DengXian",Aptos,Calibri,"PingFang SC","Microsoft YaHei",sans-serif\');document.documentElement.style.setProperty("--hfont",\'"等线 Light","DengXian Light","等线","DengXian","PingFang SC","Microsoft YaHei",sans-serif\');}\nconst FONTS=[...(window.__ZH?["等线","等线 Light"]:[]),"Aptos","Aptos Display",')
s = rep(s, 'const DOC_FONTS=["Aptos",', 'const DOC_FONTS=[...(window.__ZH?["等线"]:[]),"Aptos",')
# style gallery shows the default font and size of each style
s = rep(s, '<span class="sf" data-no-i18n>Aptos, 11</span>', '<span class="sf" data-no-i18n data-zhf="等线, 11">Aptos, 11</span>', 0)
s = rep(s, '<span class="sf" data-no-i18n>Aptos Display, 20</span>', '<span class="sf" data-no-i18n data-zhf="等线 Light, 20">Aptos Display, 20</span>')
s = rep(s, '<span class="sf" data-no-i18n>Aptos Display, 16</span>', '<span class="sf" data-no-i18n data-zhf="等线 Light, 16">Aptos Display, 16</span>')
s = rep(s, '<script>\n/*INSTALL_PROMPT*/', '<script>if(window.__ZH)document.querySelectorAll(".sf[data-zhf]").forEach(e=>e.textContent=e.dataset.zhf);</script>\n<script>\n/*INSTALL_PROMPT*/')
# .docx: body and heading fonts as Word writes them for the language
s = rep(s, 'w:rFonts w:ascii="Aptos" w:hAnsi="Aptos" w:eastAsia="Microsoft YaHei" w:cs="Arial"/>', 'w:rFonts ${window.__ZH?\'w:ascii="等线" w:hAnsi="等线" w:eastAsia="等线"\':\'w:ascii="Aptos" w:hAnsi="Aptos" w:eastAsia="Microsoft YaHei"\'} w:cs="Arial"/>')
s = rep(s, '''  TOC3:["toc 3",0,'<w:spacing w:after="100"/><w:ind w:left="440"/>',""],\n};''', '''  TOC3:["toc 3",0,'<w:spacing w:after="100"/><w:ind w:left="440"/>',""],\n};\nfor(const k of["Heading1","Heading2","Heading3","Heading4","Heading5","Heading6","Title","TOCHeading"])STYLE_DEFS[k][3]=(window.__ZH?'<w:rFonts w:ascii="等线 Light" w:hAnsi="等线 Light" w:eastAsia="等线 Light"/>':'<w:rFonts w:ascii="Aptos Display" w:hAnsi="Aptos Display"/>')+STYLE_DEFS[k][3];''')
# web page export: same fonts as on screen
s = rep(s, '<style>body{font:11pt/1.5 Aptos,Calibri,Arial,sans-serif;max-width:7in;margin:1in auto;color:#1b1c1f}h1,h2,h3,h4{color:#0f4761}', '<style>body{font:11pt/1.5 ${getComputedStyle(document.documentElement).getPropertyValue("--docfont").replace(/[<>]/g,"")};max-width:7in;margin:1in auto;color:#1b1c1f}h1,h2,h3,h4{color:#0f4761;font-family:${getComputedStyle(document.documentElement).getPropertyValue("--hfont").replace(/[<>]/g,"")}}')
# Viewing: "Insert into document" on a Claude answer inserted text into a read-only document; the file name could be edited
s = rep(s, '{const _ld=loadDoc;loadDoc=function(d){', '{const _im=insertMd;insertMd=function(...a){if(docMode==="viewing"){viewBlock();return}return _im.apply(this,a)};}\n{const _ld=loadDoc;loadDoc=function(d){')
s = rep(s, 'page.contentEditable=m==="viewing"?"false":"true";document.body.classList.toggle("viewing",m==="viewing");', 'page.contentEditable=m==="viewing"?"false":"true";document.body.classList.toggle("viewing",m==="viewing");$("title").readOnly=m==="viewing";')
# Ask Claude: a reply that claims a change without calling any tool gets an honest note (nothing was changed)
s = rep(s, '''if(!run.attempted&&!err){const bot={role:"assistant",content:(text||zh("(No answer.)","（没有回答。）"))+(note?"\\n\\n*"+note+"*":"")};''',
 '''if(!run.attempted&&!err){if(/\\b(done|added|changed|updated|created|inserted|formatted|deleted|removed|replaced|rewrote|rewritten|fixed|applied|renamed|moved|bolded|centered|made)\\b|已(经)?(完成|添加|修改|更新|创建|插入|删除|替换|设置|改写|加粗|居中)|完成了|搞定/i.test(text))note+=(note?" ":"")+zh("No changes were made to the document.","文档没有被改动。");const bot={role:"assistant",content:(text||zh("Claude sent back an empty answer. No changes were made.","Claude 返回了空回答，文档没有被改动。"))+(note?"\\n\\n*"+note+"*":"")};''')
# long documents: pagination looked up each block's position with indexOf over all siblings (quadratic);
# a 20,000-paragraph text file froze the page for ~40 s. Positions are cached per parent and re-checked.
s = rep(s, 'const nth=el=>[...el.parentElement.children].indexOf(el)+1;', 'const nthC=new WeakMap();const nth=el=>{const p=el.parentElement;let m=nthC.get(p);const i=m&&m.get(el);if(i&&p.children[i-1]===el)return i;m=new Map();const ch=p.children;for(let k=0;k<ch.length;k++)m.set(ch[k],k+1);nthC.set(p,m);return m.get(el)||0;};')
