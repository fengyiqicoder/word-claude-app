<script>
"use strict";
/* ============ QA r1 fixes (independent QA, 2026-12-01) ============ */
/* B3: size / colour / grow / shrink with only a caret apply to the text typed next, as in Word */
let qaPendPt=null;
{const _as=applySize;applySize=function(pt){const s=getSelection();
  if(s.rangeCount&&s.isCollapsed&&(page.contains(s.anchorNode)||(!page.contains(document.activeElement)&&lastRange&&lastRange.collapsed))){
    if(docMode==="viewing"){viewBlock();return;}ensureFocus();document.execCommand("styleWithCSS",false,true);document.execCommand("fontSize",false,"7");document.execCommand("styleWithCSS",false,false);qaPendPt=pt;
    try{const ss=$("sizeSel");if(ss&&[...ss.options].some(o=>+o.value===+pt))ss.value=String(pt);document.querySelectorAll('select[aria-label="Font Size"],select[aria-label="字号"]').forEach(x=>{if([...x.options].some(o=>+o.value===+pt))x.value=String(pt);});}catch{}
    return;}
  return _as(pt);};}
page.addEventListener("input",()=>{if(qaPendPt==null)return;const pt=qaPendPt;qaPendPt=null;const s=getSelection();const an=s.anchorNode,ao=s.anchorOffset;
  page.querySelectorAll('span[style*="xxx-large"],font[size="7"]').forEach(e=>{let el=e;if(e.tagName==="FONT"){el=document.createElement("span");el.append(...e.childNodes);e.replaceWith(el);}el.style.fontSize=pt+"pt";});
  try{if(an&&page.contains(an)){const r=document.createRange();r.setStart(an,Math.min(ao,an.nodeType===3?an.length:an.childNodes.length));r.collapse(true);s.removeAllRanges();s.addRange(r);}}catch{}});
/* B4: Increase / Decrease Indent on paragraphs moves the left indent by 0.5" (Word), lists keep nesting */
{const _ex=exec;exec=function(cmd,val){
  if(cmd==="indent"||cmd==="outdent"){const all=selLeaves();const ls=all.filter(l=>!/^(LI|TD|TH)$/.test(l.tagName));
    if(ls.length&&ls.length===all.length){if(docMode==="viewing"){viewBlock();return;}cp();let n=0;
      for(const l of ls){const q=l.closest("blockquote");const cur=ptOf(l.style.marginLeft);const v=Math.max(0,cur+(cmd==="indent"?36:-36));if(v!==cur){l.style.marginLeft=v?+v.toFixed(1)+"pt":"";n++;}}
      if(n)afterChange();try{syncParaFields();}catch{}return;}}
  return _ex(cmd,val);};}
/* B5: clicking a ribbon label (Table Style Options, Header & Footer options, Picture Lock Aspect Ratio…) keeps the document selection */
document.getElementById("ribbon")?.addEventListener("mousedown",e=>{if(e.button!==0)return;const l=e.target.closest("label");if(l&&!e.target.closest("input:not([type=checkbox]):not([type=radio]),select,textarea"))e.preventDefault();});
/* B6: Esc while renaming puts the old name back */
{const t=$("title");let orig=null;t.addEventListener("focus",()=>{orig=t.value;});t.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.isComposing&&e.keyCode!==229&&orig!=null){e.preventDefault();e.stopPropagation();if(t.value!==orig){t.value=orig;t.dispatchEvent(new Event("input"));}page.focus();}});}
/* B8: a checklist written to .docx as "☐ / ☒ text" paragraphs comes back as a checklist */
{const _di=docxImport;docxImport=async function(buf){const d=await _di(buf);try{if(d&&typeof d.html==="string"&&/[☐☒☑]/.test(d.html))d.html=qaChecklistBack(d.html);}catch(e){console.warn(e);}
  /* values from a file never reach the page as CSS that loads URLs or escapes its rule; sizes are clamped to Word's range (1–1638 pt) */
  try{if(d&&typeof d.html==="string")d.html=qaSafeHtml(d.html);if(d&&d.css)d.css=qaSafeCss(d.css);}catch(e){console.warn(e);if(d){d.css="";}}return d;};}
const QA_BAD_CSS=/url\s*\(|expression\s*\(|javascript:|@import|image-set\s*\(|-moz-binding/i;
function qaSafeDecl(st){for(let i=st.length-1;i>=0;i--){const pn=st[i];const v=st.getPropertyValue(pn);if(QA_BAD_CSS.test(v))st.removeProperty(pn);else if(pn==="font-size"){const m=/^([\d.]+)(px|pt)$/.exec(v.trim());if(m){const pt=m[2]==="px"?+m[1]*.75:+m[1];if(pt>1638)st.setProperty(pn,"1638pt");}}}}
function qaSafeHtml(html){if(!/style=/i.test(html))return html;const t=document.createElement("template");t.innerHTML=html;t.content.querySelectorAll("[style]").forEach(e=>{qaSafeDecl(e.style);if(!(e.getAttribute("style")||"").trim())e.removeAttribute("style");});return t.innerHTML;}
function qaSafeCss(css){css=String(css||"");if(!css.trim())return"";const sh=new CSSStyleSheet();sh.replaceSync(css);let out="";for(const r of sh.cssRules){if(!(r instanceof CSSStyleRule))continue;const sels=r.selectorText.split(",").map(x=>x.trim());if(!sels.every(x=>/^(\.doc|#page)(?![\w-])/.test(x)))continue;qaSafeDecl(r.style);out+=r.cssText+"\n";}return out;}
try{if(window.DOMPurify&&DOMPurify.addHook)DOMPurify.addHook("uponSanitizeAttribute",(node,data)=>{if(data.attrName==="style"&&QA_BAD_CSS.test(data.attrValue||"")){const d=document.createElement("span");d.setAttribute("style",data.attrValue);qaSafeDecl(d.style);data.attrValue=d.getAttribute("style")||"";}});}catch{}
function qaChecklistBack(html){const t=document.createElement("template");t.innerHTML=html;const kids=[...t.content.childNodes];let ul=null;
  const isCk=n=>n.nodeType===1&&n.tagName==="P"&&/^[☐☒☑]\u00a0?\s/.test(n.textContent)&&/margin-left/.test(n.getAttribute("style")||"");
  for(const n of kids){if(isCk(n)){if(!ul){ul=document.createElement("ul");ul.className="checklist";n.before(ul);}const li=document.createElement("li");const checked=/^[☒☑]/.test(n.textContent);if(checked)li.setAttribute("data-checked","");
      const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);const f=w.nextNode();if(f)f.data=f.data.replace(/^[☐☒☑]\u00a0?\s?/,"");li.append(...n.childNodes);ul.append(li);n.remove();}
    else if(!(n.nodeType===3&&!n.data.trim()))ul=null;}
  return t.innerHTML;}

/* B17: every document that is loaded (library, .docx, .md/.html open, Bring, templates) is scrubbed: no scripts, no on* handlers, no javascript:/data: links, no CSS that loads URLs */
function qaScrub(html){html=String(html??"");if(!/[<]/.test(html))return html;const t=document.createElement("template");t.innerHTML=html;
  t.content.querySelectorAll("script,iframe,object,embed,style,link,meta,base,form,frame,frameset,applet,noscript,portal").forEach(e=>e.remove());
  for(const e of t.content.querySelectorAll("*")){for(const a of [...e.attributes]){const n=a.name.toLowerCase();const v=String(a.value||"").replace(/[\x00-\x20]/g,"");
      if(n.startsWith("on")||n==="srcdoc"||n==="formaction"){e.removeAttribute(a.name);continue;}
      if(/^(href|src|xlink:href|action|data|background|poster|cite)$/.test(n)&&/^(javascript|vbscript|data:(?!image\/))/i.test(v))e.removeAttribute(a.name);}
    if(e.hasAttribute("style"))qaSafeDecl(e.style);}
  return t.innerHTML;}
{const _ld=loadDoc;loadDoc=function(d){try{if(d&&typeof d.html==="string")d={...d,html:qaScrub(d.html)};if(d&&d.css)d={...d,css:qaSafeCss(d.css)};}catch(e){console.warn(e);}return _ld(d);};}

/* Comments pane has Word's "New comment" button at the top */
{const h=document.querySelector("#pReview .rv-head");if(h&&!document.getElementById("qaNewCm")){const b=document.createElement("button");b.className="btn";b.id="qaNewCm";b.textContent=ZZ("New comment","新建批注");b.title=ZZ("New comment","新建批注");b.onmousedown=e=>e.preventDefault();b.onclick=()=>{if(docMode==="viewing"){viewBlock();return;}ensureFocus();try{runCmd("comment");}catch(e){document.querySelector('[data-cmd="comment"]')?.click();}};h.querySelector("#rejAll")?.before(b);}}

/* Enter in a ribbon box (Indent, Spacing, Height, Width, Font Size…) hands the keyboard back to the document, so ⌘Z / typing continue there (Word) */
document.getElementById("ribbon")?.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229&&e.target.matches("input:not([type=checkbox]):not([type=radio])"))setTimeout(()=>{try{if(document.activeElement===e.target){e.target.blur();ensureFocus();}}catch{}},0);});
/* every dialog gets Word's × in the title row */
{const _od=openDlg;openDlg=function(html){/* a fresh #dlg each time: keydown handlers of earlier dialogs must not run (Enter used to fire every dialog opened before) */const o0=$("dlg");if(o0){const n0=o0.cloneNode(false);o0.replaceWith(n0);}_od(html);const d=$("dlg");if(d&&!d.querySelector(".qax")){const b=document.createElement("button");b.className="qax";b.type="button";b.textContent="×";b.title=ZZ("Close","关闭");b.setAttribute("aria-label",ZZ("Close","关闭"));b.onclick=()=>{closeDlg();ensureFocus();};d.prepend(b);}};}
/* Insert Link dialog as in Word: Display text, Enter Link | Headings and Bookmarks, Insert */
linkDialog=function(){
  if(docMode==="viewing"){viewBlock();return;}
  ensureFocus();const sel=getSelection();const saved=sel.rangeCount?sel.getRangeAt(0).cloneRange():null;
  const a=(sel.anchorNode?.nodeType===1?sel.anchorNode:sel.anchorNode?.parentElement)?.closest("a");
  const selText=a?a.textContent:(saved&&!saved.collapsed?saved.toString():"");
  const heads=[...page.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(h=>h.textContent.trim()&&!h.closest(".toc"));const bms=[...page.querySelectorAll(".bm[data-name]")].filter(b=>!/^_/.test(b.dataset.name));
  const T2=ZZ;
  openDlg(`<h2>${T2("Link","链接")}</h2><div class="qalk"><label>${T2("Display text:","显示文字:")}<input type="text" id="lnkT" value="${esc(selText)}"></label>
   <div class="qatabs" role="tablist"><button type="button" class="on" data-t="url" role="tab" aria-selected="true">${T2("Enter Link","输入链接")}</button><button type="button" data-t="hb" role="tab" aria-selected="false">${T2("Headings and Bookmarks","标题和书签")}</button></div>
   <div id="lnkUrlP"><input type="url" id="lnk" placeholder="https://example.com" aria-label="${T2("Address","地址")}" value="${esc(a?.getAttribute("href")&&!a.getAttribute("href").startsWith("#")?a.getAttribute("href"):"")}"></div>
   <div id="lnkHbP" hidden>${heads.length||bms.length?`<div class="qahb">${heads.length?`<div class="hd">${T2("Headings","标题")}</div>`:""}${heads.map((h,i)=>`<button type="button" class="qahbi" data-k="h" data-i="${i}">${esc(h.textContent.trim().slice(0,90))}</button>`).join("")}${bms.length?`<div class="hd">${T2("Bookmarks","书签")}</div>`:""}${bms.map((b,i)=>`<button type="button" class="qahbi" data-k="b" data-i="${i}">⚑ ${esc(b.dataset.name)}</button>`).join("")}</div>`:`<p class="sub2">${T2("This document doesn't have any headings or bookmarks.","此文档没有任何标题或书签。")}</p>`}</div></div>
   <div class="foot">${a?`<button class="btn" id="lnkRm">${T2("Remove Link","删除链接")}</button>`:""}<button class="btn" data-close>${T2("Cancel","取消")}</button><button class="btn pri" id="lnkOk">${T2("Insert","插入")}</button></div>`);
  let target=null;
  const tabs=$("dlg").querySelectorAll(".qatabs button");tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b?"true":"false");});$("lnkUrlP").hidden=b.dataset.t!=="url";$("lnkHbP").hidden=b.dataset.t!=="hb";upd();});
  $("dlg").querySelectorAll(".qahbi").forEach(b=>b.onclick=()=>{$("dlg").querySelectorAll(".qahbi").forEach(x=>x.classList.toggle("on",x===b));target={k:b.dataset.k,i:+b.dataset.i};if(!$("lnkT").value.trim())$("lnkT").value=b.dataset.k==="h"?heads[target.i].textContent.trim():bms[target.i].dataset.name;upd();});
  const mode=()=>$("lnkHbP").hidden?"url":"hb";
  const upd=()=>{$("lnkOk").disabled=mode()==="url"?!$("lnk").value.trim():!target;};
  $("lnk").oninput=upd;upd();
  (selText?$("lnk"):$("lnkT")).focus();
  const restoreSel=()=>{page.focus();if(saved){sel.removeAllRanges();sel.addRange(saved);}};
  const hrefOf=()=>{if(mode()==="url"){let u=$("lnk").value.trim();if(!u)return null;if(/^javascript:/i.test(u))return null;if(!/^(https?:|mailto:|tel:|#)/i.test(u))u=(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u)?"mailto:":"https://")+u;return u;}
    if(!target)return null;if(target.k==="b")return"#"+bms[target.i].dataset.name;const h=heads[target.i];let bm=h.querySelector(".bm[data-name^='_Heading']");if(!bm){cp();bm=document.createElement("span");bm.className="bm";bm.contentEditable="false";const nm="_Heading"+Math.random().toString(36).slice(2,8);bm.dataset.name=nm;bm.title=nm;h.prepend(bm);}return"#"+bm.dataset.name;};
  const ok=()=>{const u=hrefOf();if(!u){upd();return;}const txt=$("lnkT").value;closeDlg();restoreSel();cp();
    if(a){a.setAttribute("href",u);if(txt.trim()&&txt!==a.textContent)a.textContent=txt;afterChange();return;}
    if(!saved||saved.collapsed||(txt.trim()&&txt!==selText)){const r=(getSelection().rangeCount?getSelection().getRangeAt(0):saved);if(!r||!page.contains(r.startContainer)){return;}r.deleteContents();const el=document.createElement("a");el.href=u;el.textContent=txt.trim()?txt:u;r.insertNode(el);const r2=document.createRange();r2.setStartAfter(el);r2.collapse(true);const s2=getSelection();s2.removeAllRanges();s2.addRange(r2);}
    else document.execCommand("createLink",false,u);
    afterChange();};
  $("lnkOk").onclick=ok;
  $("dlg").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229&&e.target.tagName==="INPUT"){e.preventDefault();ok();}});
  if(a)$("lnkRm").onclick=()=>{closeDlg();restoreSel();cp();a.replaceWith(...a.childNodes);afterChange();};
};
/* Word Count opens Word's "Document stats" (Counts, Time, Readability) */
wordCountDialog=function(){const t=textOf(page,true);const c=countWords(t);const withSp=t.replace(/\n/g,"").length;const paras=leaves().filter(l=>ownText(l).trim()).length;
  const s=getSelection();const sel=s.rangeCount&&!s.isCollapsed&&page.contains(s.anchorNode)?s.toString():"";const sc=sel?countWords(sel):null;
  const pages=typeof paged!=="undefined"&&paged?pageInfo.n:Math.max(1,Math.ceil((page.scrollHeight+168)/1056));
  const sentences=Math.max(1,(t.match(/[.!?。！？]+(\s|$)/g)||[]).length);const syl=w=>{w=w.toLowerCase().replace(/[^a-z]/g,"");if(!w)return 0;if(w.length<=3)return 1;w=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,"").replace(/^y/,"");const m=w.match(/[aeiouy]{1,2}/g);return m?m.length:1;};
  const words=(t.match(/[A-Za-z]+/g)||[]);const sy=words.reduce((n,w)=>n+syl(w),0);const fre=words.length>=10?Math.max(0,Math.min(100,206.835-1.015*(words.length/sentences)-84.6*(sy/Math.max(1,words.length)))):null;
  const N=x=>x.toLocaleString(),min=x=>x<1?ZZ("Less than a minute","不到 1 分钟"):ZZ(`${Math.round(x)} min`,`${Math.round(x)} 分钟`);
  openDlg(`<h2>${ZZ("Document stats","文档统计")}</h2>${sc?`<p class="sub2">${ZZ(`Selection: ${N(sc.words)} of ${N(c.words)} words`,`所选内容：${N(sc.words)} 个字，共 ${N(c.words)} 个`)}</p>`:""}
   <div class="qast"><h3>${ZZ("Counts","计数")}</h3><p class="sub2">${ZZ("Word, character, and paragraph count.","字数、字符数和段落数。")}</p><div class="wcgrid"><span>${ZZ("Words","字数")}</span><b>${N(c.words)}</b><span>${ZZ("Characters (no spaces)","字符数(不计空格)")}</span><b>${N(c.chars)}</b><span>${ZZ("Characters (with spaces)","字符数(计空格)")}</span><b>${N(withSp)}</b><span>${ZZ("Paragraphs","段落数")}</span><b>${N(paras)}</b><span>${ZZ("Pages","页数")}</span><b>${N(pages)}</b></div>
   <h3>${ZZ("Time","时间")}</h3><p class="sub2">${ZZ("Document length in time.","文档的时间长度。")}</p><div class="wcgrid"><span>${ZZ("Reading time","阅读时间")}</span><b>${min(c.words/238)}</b><span>${ZZ("Speaking time","演讲时间")}</span><b>${min(c.words/150)}</b></div>
   <h3>${ZZ("Readability","可读性")}</h3><p class="sub2">${ZZ("Ease of reading.","阅读难易程度。")}</p><div class="wcgrid"><span>${ZZ("Reading ease (Flesch, 0–100)","阅读难易度（0–100）")}</span><b>${fre==null?"—":Math.round(fre)}</b><span>${ZZ("Average words per sentence","平均每句字数")}</span><b>${(c.words/sentences).toFixed(1)}</b></div>${sample?`<button class="btn" id="qaSeeSug">✦ ${ZZ("See suggestions from Claude (Editor)","查看 Claude 的建议(编辑器)")}</button>`:""}</div>
   <div class="foot"><button class="btn pri" data-close>${ZZ("OK","确定")}</button></div>`);
  const b=$("qaSeeSug");if(b)b.onclick=()=>{closeDlg();try{document.querySelector('[data-rg="home"] [aria-label="Editor"],[data-rg="home"] [aria-label="编辑器"]')?.click();}catch{}};};
/* Paragraph dialog as in Word: General / Indentation / Spacing / Pagination, Tab Stop Options */
function qaParaDialog(){const ls=selLeaves().filter(l=>l.tagName!=="TD"&&l.tagName!=="TH");if(!ls.length){toast(ZZ("Put the cursor in a paragraph first.","请先把光标放在段落中。"));return;}
  if(docMode==="viewing"){viewBlock();return;}
  const l=ls[0],cs=l.style;const saved=lastRange?lastRange.cloneRange():null;const ti=ptOf(cs.textIndent),ml=ptOf(cs.marginLeft),mr=ptOf(cs.marginRight);
  const lhRaw=cs.lineHeight&&/^[\d.]+$/.test(cs.lineHeight)?+(parseFloat(cs.lineHeight)/1.15).toFixed(2):1.08;
  const inch=ZZ("in","英寸");
  openDlg(`<h2>${ZZ("Paragraph","段落")}</h2><div class="pdlg qapd">
   <h4>${ZZ("General","常规")}</h4><span>${ZZ("Alignment:","对齐:")}</span><select id="pdA"><option value="">${ZZ("Left","左对齐")}</option><option value="center">${ZZ("Centered","居中")}</option><option value="right">${ZZ("Right","右对齐")}</option><option value="justify">${ZZ("Justified","两端对齐")}</option></select>
   <h4>${ZZ("Indentation","缩进")}</h4><span>${ZZ("Before text:","文本之前:")}</span><span class="qaun"><input type="number" id="pdL" step="0.1" min="0" max="6"><i>${inch}</i></span><span>${ZZ("After text:","文本之后:")}</span><span class="qaun"><input type="number" id="pdR" step="0.1" min="0" max="6"><i>${inch}</i></span><span>${ZZ("Special:","特殊:")}</span><select id="pdSp"><option value="none">${ZZ("(none)","(无)")}</option><option value="first">${ZZ("First line","首行")}</option><option value="hang">${ZZ("Hanging","悬挂")}</option></select><span>${ZZ("By:","缩进值:")}</span><span class="qaun"><input type="number" id="pdBy" step="0.1" min="0" max="3"><i>${inch}</i></span>
   <h4>${ZZ("Spacing","间距")}</h4><span>${ZZ("Before:","段前:")}</span><span class="qaun"><input type="number" id="pdB" step="6" min="0" max="144"><i>${ZZ("pt","磅")}</i></span><span>${ZZ("After:","段后:")}</span><span class="qaun"><input type="number" id="pdAf" step="6" min="0" max="144"><i>${ZZ("pt","磅")}</i></span><span>${ZZ("Line spacing:","行距:")}</span><select id="pdLs"><option value="single">${ZZ("Single","单倍行距")}</option><option value="1.5">${ZZ("1.5 lines","1.5 倍行距")}</option><option value="double">${ZZ("Double","2 倍行距")}</option><option value="multiple">${ZZ("Multiple","多倍行距")}</option></select><span>${ZZ("At:","设置值:")}</span><input type="number" id="pdAt" step="0.01" min="0.5" max="5">
   <span></span><label class="qack"><input type="checkbox" id="pdCs">${ZZ("Don't add space between paragraphs of the same style","不要在相同样式的段落间增加间距")}</label>
   <h4>${ZZ("Pagination","分页")}</h4><span></span><div class="qapg"><label class="qack"><input type="checkbox" id="pdKn">${ZZ("Keep with next","与下段同页")}</label><label class="qack"><input type="checkbox" id="pdWc">${ZZ("Widow/Orphan control","孤行控制")}</label><label class="qack"><input type="checkbox" id="pdKl">${ZZ("Keep lines together","段中不分页")}</label><label class="qack"><input type="checkbox" id="pdPb">${ZZ("Page break before","段前分页")}</label></div>
   </div><div class="foot"><button class="btn" id="pdTabs" style="margin-right:auto">${ZZ("Tab Stop Options","制表位选项")}</button><button class="btn" data-close>${ZZ("Cancel","取消")}</button><button class="btn pri" id="pdOk">${ZZ("OK","确定")}</button></div>`);
  $("pdA").value=["center","right","justify"].includes(cs.textAlign)?cs.textAlign:"";const hang=ti<0;$("pdL").value=+(((hang?ml+ti:ml))/72).toFixed(2);$("pdR").value=+(mr/72).toFixed(2);$("pdSp").value=ti>0?"first":hang?"hang":"none";$("pdBy").value=+(Math.abs(ti)/72).toFixed(2)||0.5;
  $("pdB").value=Math.round(ptOf(cs.marginTop));$("pdAf").value=cs.marginBottom?Math.round(ptOf(cs.marginBottom)):8;
  const ls0=Math.abs(lhRaw-1)<0.02?"single":Math.abs(lhRaw-1.5)<0.02?"1.5":Math.abs(lhRaw-2)<0.02?"double":"multiple";$("pdLs").value=ls0;$("pdAt").value=lhRaw;$("pdAt").disabled=ls0!=="multiple";
  $("pdLs").onchange=()=>{const v=$("pdLs").value;$("pdAt").disabled=v!=="multiple";if(v==="single")$("pdAt").value=1;else if(v==="1.5")$("pdAt").value=1.5;else if(v==="double")$("pdAt").value=2;};
  $("pdCs").checked=l.hasAttribute("data-cs");$("pdKn").checked=l.hasAttribute("data-kn");$("pdKl").checked=l.hasAttribute("data-kl");$("pdPb").checked=l.hasAttribute("data-pbb");$("pdWc").checked=!l.hasAttribute("data-nowc");
  $("pdTabs").onclick=()=>{$("pdOk").onclick();qaTabsDialog(ls,lastRange?lastRange.cloneRange():saved);};
  $("pdOk").onclick=()=>{const n=(id,lo,hi)=>{const v=parseFloat($(id).value);return isFinite(v)?Math.max(lo,Math.min(hi,v)):0;};const A=$("pdA").value,L=n("pdL",0,6)*72,R=n("pdR",0,6)*72,sp=$("pdSp").value,by=n("pdBy",0,3)*72,B=n("pdB",0,144),Af=n("pdAf",0,144),LH=n("pdAt",0.5,5)||1.08;
    const fl={cs:$("pdCs").checked,kn:$("pdKn").checked,kl:$("pdKl").checked,pbb:$("pdPb").checked,nowc:!$("pdWc").checked};closeDlg();
    page.focus();if(saved){const s=getSelection();s.removeAllRanges();s.addRange(saved);}cp();
    for(const x of ls){x.style.textAlign=A;const ti2=sp==="first"?by:sp==="hang"?-by:0;x.style.textIndent=ti2?ti2+"pt":"";const ml2=L+(ti2<0?by:0);x.style.marginLeft=ml2?+ml2.toFixed(1)+"pt":"";x.style.marginRight=R?+R.toFixed(1)+"pt":"";x.style.marginTop=B+"pt";x.style.marginBottom=Af+"pt";x.style.lineHeight=String(+(LH*1.15).toFixed(3));
      for(const[k,v]of Object.entries(fl)){if(v)x.setAttribute("data-"+k,"1");else x.removeAttribute("data-"+k);}}
    afterChange();};}
function qaTabsDialog(ls,saved){const l=ls[0];const parse=t=>String(t||"").split(",").filter(Boolean).map(x=>({pt:parseFloat(x),k:/r$/.test(x)?"r":/c$/.test(x)?"c":""})).filter(x=>isFinite(x.pt));let stops=parse(l.dataset.tabs);
  const name={"":ZZ("Left","左对齐"),c:ZZ("Center","居中"),r:ZZ("Right","右对齐")};
  openDlg(`<h2>${ZZ("Tabs","制表位")}</h2><div class="pdlg"><span>${ZZ("Tab stop position (in):","制表位位置(英寸):")}</span><input type="number" id="tsPos" step="0.25" min="0" max="20" value="1"><span>${ZZ("Alignment:","对齐:")}</span><select id="tsK"><option value="">${name[""]}</option><option value="c">${name.c}</option><option value="r">${name.r}</option></select><span></span><div><button class="btn" id="tsSet">${ZZ("Set","设置")}</button> <button class="btn" id="tsClr">${ZZ("Clear","清除")}</button> <button class="btn" id="tsAll">${ZZ("Clear All","全部清除")}</button></div><span>${ZZ("Tab stops:","制表位:")}</span><div id="tsList" class="qats"></div></div><div class="foot"><button class="btn" data-close>${ZZ("Cancel","取消")}</button><button class="btn pri" id="tsOk">${ZZ("OK","确定")}</button></div>`);
  const draw=()=>{$("tsList").replaceChildren(...(stops.length?stops.sort((a,b)=>a.pt-b.pt).map(s=>{const b=document.createElement("button");b.className="btn";b.textContent=`${+(s.pt/72).toFixed(2)}" ${name[s.k]}`;b.onclick=()=>{$("tsPos").value=+(s.pt/72).toFixed(2);$("tsK").value=s.k;};return b;}):[Object.assign(document.createElement("span"),{textContent:ZZ("(none)","(无)")})]));};draw();
  $("tsSet").onclick=()=>{const v=parseFloat($("tsPos").value);if(!isFinite(v)||v<=0)return;const pt=+(v*72).toFixed(1);stops=stops.filter(s=>Math.abs(s.pt-pt)>0.5);stops.push({pt,k:$("tsK").value});draw();};
  $("tsClr").onclick=()=>{const pt=parseFloat($("tsPos").value)*72;stops=stops.filter(s=>Math.abs(s.pt-pt)>0.5);draw();};$("tsAll").onclick=()=>{stops=[];draw();};
  $("tsOk").onclick=()=>{closeDlg();page.focus();if(saved){const s=getSelection();s.removeAllRanges();s.addRange(saved);}cp();const v=stops.map(s=>s.pt.toFixed(1)+s.k).join(",");for(const x of ls){if(v)x.dataset.tabs=v;else delete x.dataset.tabs;}afterChange();};}
paraDialog=qaParaDialog;
window.qaKeep=el=>{if(!el||!el.hasAttribute)return"";return(el.hasAttribute("data-kn")?"<w:keepNext/>":"")+(el.hasAttribute("data-kl")?"<w:keepLines/>":"")+(el.hasAttribute("data-pbb")?"<w:pageBreakBefore/>":"")+(el.hasAttribute("data-nowc")?'<w:widowControl w:val="0"/>':"");};
try{EXTRA_CMDS.paraDlg=qaParaDialog;}catch{}
/* Mac: Clear Formatting is ⌘\\ (⌘Space is Spotlight) */
if(isMac)document.querySelectorAll('[data-cmd="removeFormat"]').forEach(b=>{if(/⌘Space/.test(b.title))b.title=b.title.replace("⌘Space","⌘\\");});
window.qaCs=el=>el&&el.hasAttribute&&el.hasAttribute("data-cs")?"<w:contextualSpacing/>":"";
</script>
