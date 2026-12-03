<script>
"use strict";
/* ============ Word AI Alt layer 4 (g), round 2: ruler markers + vertical ruler, Translator settings gear,
   Most Recently Used fonts, More Columns width/spacing, notes typed in the note area, Spelling & Grammar issue card,
   Lock Aspect Ratio, honest "no changes", offline message ============ */

/* ---------- ruler: First Line, Hanging, Left (box) and Right Indent markers; vertical ruler ---------- */
{const _rr=renderRuler;renderRuler=function(){_rr();const I=$("rulerIn");if(!I||$("ruler").hidden){renderVRuler();return;}
  const f=I.querySelector(".rl-f"),h=I.querySelector(".rl-l"),r=I.querySelector(".rl-r");
  if(f){f.title=trUI("First Line Indent");f.setAttribute("aria-label",f.title);}if(r){r.title=trUI("Right Indent");r.setAttribute("aria-label",r.title);}
  if(h){h.title=trUI("Hanging Indent");h.setAttribute("aria-label",h.title);const b=document.createElement("span");b.className="rl-k rl-lb";b.dataset.k="lb";b.style.left=h.style.left;b.title=trUI("Left Indent");b.setAttribute("aria-label",b.title);I.append(b);}
  renderVRuler();};}
// Left Indent box: moves the whole paragraph (first line keeps its offset)
$("rulerIn").addEventListener("pointerdown",e=>{if(e.target.dataset?.k!=="lb")return;e.preventDefault();e.stopImmediatePropagation();const l=rulerLeaf();if(!l)return;const ls=selLeaves().filter(x=>!x.closest(".toc"));const G=rulerGeo();const m0=leafMetrics(l,G);const ptv=px=>(px*.75).toFixed(1)+"pt";
  const st=ls.map(x=>({x,ml:parseFloat(getComputedStyle(x).marginLeft)||0}));cp();
  const mv=ev=>{const d=rulerX(ev)-m0.L;for(const s of st)s.x.style.marginLeft=ptv(Math.max(0,s.ml+d));layoutTabs(page);renderRuler();};
  const up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);afterChange();renderRuler();};addEventListener("pointermove",mv);addEventListener("pointerup",up);},true);
function renderVRuler(){document.querySelectorAll(".vrl").forEach(x=>x.remove());if($("ruler").hidden||!paged)return;const k=window.__ZH?28.35:72;// 1 cm or 1 inch in pt
  for(const pg of $("pages").querySelectorAll(".pgx")){const H=pg.offsetHeight;const g=pgOf();const s=H/(g.h*PX);const v=document.createElement("div");v.className="vrl";v.setAttribute("aria-label",trUI("Vertical ruler"));v.title=trUI("Vertical ruler");
    v.innerHTML=`<i class="vm" style="top:0;height:${g.t*PX*s}px"></i><i class="vm" style="bottom:0;height:${g.b*PX*s}px"></i>`;
    for(let pt=0,n=0;pt<=g.h;pt+=k/4,n++){const y=pt*PX*s;const t=document.createElement("b");t.style.top=y+"px";t.className=n%4===0?"big":n%2===0?"mid":"";if(n%4===0&&n){t.textContent=String(n/4);}v.append(t);}
    pg.append(v);}}
{const _pl=paginateLive;paginateLive=function(){_pl();try{renderVRuler();}catch{}};}

/* ---------- Translator pane: settings gear (Translator Preferences) ---------- */
{const _tp=W4.transPane;W4.transPane=function(t){_tp(t);const c=$("w4pc");if(!c||c.querySelector(".trgear"))return;const g=document.createElement("button");g.className="ic trgear";g.textContent="⚙";g.title=trUI("Translator Preferences");g.setAttribute("aria-label",g.title);g.onclick=()=>W4.transPrefs();c.querySelector(".trtabs")?.append(g);};}

/* ---------- Font Name list: Theme Fonts · Most Recently Used · All Fonts ---------- */
w4fontList=function(){const s=$("fontSel");const cur0=s.value;const th=window.__ZH?["等线 Light","等线"]:["Aptos Display","Aptos"];
  let recent=(store.get("w4recentFonts",[])||[]).filter(f=>typeof f==="string").slice(0,5);if(!recent.length)recent=[th[1]];s.replaceChildren();
  const og=(lab,arr,fmt)=>{const g=document.createElement("optgroup");g.label=trUI(lab);for(const f of arr){const o=document.createElement("option");o.value=f;o.textContent=fmt?fmt(f):f;g.append(o);}s.append(g);};
  og("Theme Fonts",th,f=>f+(th.indexOf(f)===0?ZZ(" (Headings)"," (标题)"):ZZ(" (Body)"," (正文)")));og("Most Recently Used",recent);og("All Fonts",FONTS.filter(f=>!th.includes(f)));
  if([...s.options].some(o=>o.value===cur0))s.value=cur0;else s.value=th[1];};
w4fontList();

/* ---------- More Columns: presets, number, width and spacing per column, equal width, line between ---------- */
moreColumns=function(){const u=U();const def=window.__ZH?1.27:0.5;const g=curGeo();const cw=(g.w-g.l-g.r)/72*u.k;
  w4dlg(ZZ("Columns","列"),[{id:"mcPre",label:ZZ("Presets","预设"),type:"radio",value:"1",opts:[["1",ZZ("One","一")],["2",ZZ("Two","二")],["3",ZZ("Three","三")],["left",ZZ("Left","左")],["right",ZZ("Right","右")]]},
    {id:"mcN",label:ZZ("Number of columns:","列数:"),type:"num",value:1,min:1,max:3},{hd:ZZ("Width and spacing","宽度和间距")},{type:"html",html:'<div class="mcws" id="mcWs"></div>'},
    {id:"mcEq",label:ZZ("Equal column width","栏宽相等"),type:"chk",value:true},{id:"mcLine",label:ZZ("Line between","分隔线"),type:"chk",value:false}],o=>{
    const n=Math.max(1,Math.min(3,Math.round(o.mcN)));const W=[...$("dlg")?.querySelectorAll?.(".mcw")||[]];const rows=W4.mcRows||[];const pre=o.mcPre;
    const sp=(rows[0]?.s??def);const desc=rows.slice(0,n).map((r,i)=>`col ${i+1}: width ${r.w}${u.u}${i<n-1?`, spacing ${r.s}${u.u}`:""}`).join("; ");
    // QA r2: the per-column widths and spacings typed in the dialog travel to the op (widths_in / spacings_in), not just into the sentence
    const uneq=!o.mcEq&&n>1&&rows.slice(0,n).every(r=>+r.w>0);const wIn=rows.slice(0,n).map(r=>+(+r.w/u.k).toFixed(2));const sIn=rows.slice(0,n-1).map(r=>+((+r.s||0)/u.k).toFixed(2));
    const extra=uneq?`, widths_in [${wIn.join(", ")}], spacings_in [${sIn.join(", ")}]`:"";
    w4ai(ZZ(`Set the text in ${n} column${n>1?"s":""}${pre==="left"||pre==="right"?` with the narrow column on the ${pre}`:""} (${desc}), ${o.mcEq?"equal widths":"unequal widths"}, ${o.mcLine?"with":"without"} a line between. Use edit_document op columns with count ${n}${pre==="left"||pre==="right"?`, side "${pre}"`:""}, spacing_in ${(sp/u.k).toFixed(2)}, line_between ${o.mcLine}${extra}.`,`把文字设为 ${n} 栏${pre==="left"||pre==="right"?`，窄栏在${pre==="left"?"左":"右"}侧`:""}（${desc}），${o.mcEq?"栏宽相等":"栏宽不等"}，${o.mcLine?"加":"不加"}分隔线。使用 edit_document 的 columns，count 为 ${n}${pre==="left"||pre==="right"?`，side 为 "${pre}"`:""}，spacing_in 为 ${(sp/u.k).toFixed(2)}，line_between 为 ${o.mcLine}${extra}。`),"More Columns");});
  const draw=()=>{const n=Math.max(1,Math.min(3,Math.round(+$("mcN").value||1)));const eq=$("mcEq").checked;const box=$("mcWs");const old=W4.mcRows||[];const rows=[];
    for(let i=0;i<n;i++){const s=i<n-1?(old[i]?.s??def):0;rows.push({w:old[i]?.w,s});}
    const totalSp=rows.slice(0,n-1).reduce((a,r)=>a+(+r.s||0),0);const ew=+((cw-totalSp)/n).toFixed(2);rows.forEach(r=>{if(eq||!(r.w>0))r.w=ew;});W4.mcRows=rows;
    box.innerHTML=`<div class="mcwh"><span>${escH(ZZ("Col #","列"))}</span><span>${escH(ZZ("Width:","宽度:"))}</span><span>${escH(ZZ("Spacing:","间距:"))}</span></div>`+rows.map((r,i)=>`<div class="mcwr"><span>${i+1}:</span><input type="number" class="mcw" data-i="${i}" step="0.1" min="0.1" value="${r.w}" aria-label="${escH(ZZ(`Column ${i+1} width`,`第 ${i+1} 栏宽度`))}"${eq&&i>0?" disabled":""}><input type="number" class="mcs" data-i="${i}" step="0.1" min="0" value="${i<n-1?r.s:""}" aria-label="${escH(ZZ(`Column ${i+1} spacing`,`第 ${i+1} 栏间距`))}"${i===n-1||eq&&i>0?" disabled":""}><span class="fu">${escH(u.u)}</span></div>`).join("");
    box.querySelectorAll("input").forEach(x=>x.oninput=()=>{const i=+x.dataset.i;const r=W4.mcRows[i];if(x.classList.contains("mcw"))r.w=+x.value;else r.s=+x.value;if($("mcEq").checked){W4.mcRows.forEach((q,j)=>{if(x.classList.contains("mcs")&&j<n-1)q.s=r.s;});draw();}});};
  W4.mcRows=[];$("dlg").querySelectorAll('input[name="mcPre"]').forEach(r=>r.onchange=()=>{const v=r.value;$("mcN").value=v==="left"||v==="right"?2:v;if(v==="left"||v==="right"){$("mcEq").checked=false;const n=2,sp=def,narrow=+((cw-sp)/3).toFixed(2);W4.mcRows=v==="left"?[{w:narrow,s:sp},{w:+(cw-sp-narrow).toFixed(2),s:0}]:[{w:+(cw-sp-narrow).toFixed(2),s:sp},{w:narrow,s:0}];}draw();});
  $("mcN").oninput=draw;$("mcEq").onchange=draw;draw();};

/* ---------- Insert Footnote / Endnote: the caret goes into the note area, as in Word ---------- */
function noteDiv(el){renderNotes();const all=[...page.querySelectorAll("sup.fn")].filter(e=>!isTcDeleted(e));const fn=all.filter(e=>e.dataset.kind!=="end"),en=all.filter(e=>e.dataset.kind==="end");const order=[...fn,...en];const i=order.indexOf(el);return[...$("notes").querySelectorAll("div.fn,div.en")][i]||null;}
{const _rn=renderNotes;renderNotes=function(){_rn();const all=[...page.querySelectorAll("sup.fn")].filter(e=>!isTcDeleted(e));const order=[...all.filter(e=>e.dataset.kind!=="end"),...all.filter(e=>e.dataset.kind==="end")];
  [...$("notes").querySelectorAll("div.fn,div.en")].forEach((d,i)=>{const f=order[i];if(!f)return;d.onclick=null;d.contentEditable=docMode==="viewing"?"false":"true";d.spellcheck=true;d.dataset.noI18n="";d.textContent=f.dataset.note||"";d.dataset.ph=ZZ("Type the note here","在此输入注释");
    d.oninput=()=>{if(!W4.noteCp){cp();W4.noteCp=true;setTimeout(()=>W4.noteCp=false,1500);}f.dataset.note=d.textContent.slice(0,4000);markDirty();};
    d.onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Escape"||(e.key==="Enter"&&!e.shiftKey)){e.preventDefault();backToMark(f);}};});};}
function backToMark(f){page.focus();let n=f.nextSibling;if(!n||n.nodeName==="BR"){n=document.createTextNode("​");f.after(n);}const r=document.createRange();if(n.nodeType===3)r.setStart(n,n.data[0]==="​"?1:0);else r.setStartBefore(n);r.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r);f.scrollIntoView({block:"center"});}
function noteEdPaged(el){try{paginateLive();}catch{}const fns=[...page.querySelectorAll("sup.fn")].filter(e=>!isTcDeleted(e)&&!e.closest("del.tc,[data-tcb='del']"));const i=fns.indexOf(el);const boxes=[...document.querySelectorAll(".pgfnbox .pgfn")];const tgt=boxes[i];if(!tgt)return false;
  document.querySelectorAll(".noteed").forEach(x=>x.remove());const box=tgt.closest(".pgfnbox");const ed=document.createElement("div");ed.className="noteed pgfn";ed.contentEditable="true";ed.spellcheck=true;ed.dataset.noI18n="";ed.dataset.ph=ZZ("Type the note here","在此输入注释");
  ed.style.cssText=`position:absolute;left:${box.offsetLeft}px;top:${box.offsetTop+tgt.offsetTop}px;width:${box.offsetWidth}px;min-height:${Math.max(16,tgt.offsetHeight)}px;z-index:6;pointer-events:auto`;
  const num=document.createElement("span");num.contentEditable="false";num.className="nnum";num.textContent=(tgt.textContent.match(/^\s*(\S+)/)||[,""])[1]+"  ";const tx=document.createElement("span");tx.className="ntx";tx.textContent=el.dataset.note||"";ed.append(num,tx);box.parentElement.append(ed);
  const done=back=>{if(!ed.isConnected)return;ed.remove();afterChange(true);if(back)backToMark(el);};
  ed.oninput=()=>{if(!W4.noteCp){cp();W4.noteCp=true;setTimeout(()=>W4.noteCp=false,1500);}el.dataset.note=tx.textContent.slice(0,4000);markDirty();};
  ed.onkeydown=e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Escape"||(e.key==="Enter"&&!e.shiftKey)){e.preventDefault();done(true);}};ed.addEventListener("focusout",()=>setTimeout(()=>{if(!ed.contains(document.activeElement))done(false);},0));
  ed.scrollIntoView({block:"center"});ed.focus();const r=document.createRange();r.selectNodeContents(tx);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);return true;}
editNote=function(el){let n=0;const go=()=>{if(paged&&!document.querySelector(".sheet.paged")===false){if(noteEdPaged(el))return;}else{const d=noteDiv(el);if(d&&getComputedStyle($("notes")).display!=="none"){$("notes").hidden=false;d.scrollIntoView({block:"center"});d.focus();const r=document.createRange();r.selectNodeContents(d);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);return;}}if(++n<12)setTimeout(go,50);};setTimeout(go,0);};
EXTRA_CMDS.w4endnote=()=>{if(docMode==="viewing"){viewBlock();return;}ensureFocus();const s=getSelection();if(!s.rangeCount||!page.contains(s.anchorNode)){toast(ZZ("Put the cursor where the endnote mark goes.","请把光标放在尾注标记的位置。"));return;}cp();
  const el=document.createElement("sup");el.className="fn";el.contentEditable="false";el.dataset.note="";el.dataset.kind="end";const r=s.getRangeAt(0);r.collapse(false);r.insertNode(el);r.setStartAfter(el);r.collapse(true);s.removeAllRanges();s.addRange(r);afterChange(true);editNote(el,true);};

/* ---------- Spelling & Grammar: Word's issue card (suggestions, Ignore All, More options, Previous / Next issue) ---------- */
EXTRA_CMDS.w4spell=()=>W4.pane("spell","Spelling & Grammar","abc",c=>{
  c.innerHTML=`<div class="spc" id="spCard"><p class="sub2">${escH(ZZ("Checking the document…","正在检查文档…"))}</p></div>`;
  if(!sample){$("spCard").innerHTML=`<p class="sub2">${escH(ZZ("Spelling and grammar suggestions come from Claude. Open this app in Claude to check the document; the red underlines from the browser still work.","拼写和语法建议由 Claude 提供。请在 Claude 里打开这个 app 来检查文档；浏览器的红色下划线仍然可用。"))}</p>`;return;}
  const text=leaves().map(l=>ownText(l)).join("\n").slice(0,20000);if(!text.trim()){$("spCard").innerHTML=`<p class="sub2">${escH(ZZ("There is no text to check.","没有可检查的文字。"))}</p>`;return;}
  const ctl=beginAi(ZZ("Checking spelling and grammar…","正在检查拼写和语法…"));if(!ctl)return;
  sample.json(`Check spelling and grammar in this document text. Reply with only JSON {"issues":[{"text":"<the exact wrong word or short phrase as it appears>","kind":"spelling|grammar","suggestions":["..."],"why":"<under 8 words${window.__ZH?", in Simplified Chinese":""}>"}]} in reading order, at most 40. Do not report style or names.\n\n${text}`,{signal:ctl.signal,modelTier:"default",cache:false})
   .then(res=>{const ign=new Set(store.get("w4dict",[])||[]);W4.sp={i:0,list:(res&&Array.isArray(res.issues)?res.issues:[]).filter(x=>x&&typeof x.text==="string"&&x.text&&!ign.has(x.text)).slice(0,40).map(x=>({text:x.text.slice(0,120),kind:x.kind==="grammar"?"grammar":"spelling",sug:(Array.isArray(x.suggestions)?x.suggestions:[]).filter(t=>typeof t==="string").slice(0,4),why:(typeof x.why==="string"?x.why:"").slice(0,80)}))};spDraw();})
   .catch(e=>{if($("spCard"))$("spCard").innerHTML=`<p class="sub2"></p>`;$("spCard")?.querySelector("p")&&($("spCard").querySelector("p").textContent=trUI(errText(e)));})
   .finally(()=>endAi());});
function spFind(t){for(const l of leaves()){const s=ownText(l);const i=s.indexOf(t);if(i>=0)return rangeIn(l,i,i+t.length);}return null;}
function spDraw(){const C=$("spCard");if(!C||!W4.sp)return;const{list}=W4.sp;let{i}=W4.sp;C.replaceChildren();
  const live=list.filter(x=>!x.done);if(!live.length){const p=document.createElement("p");p.className="sub2";p.textContent=ZZ("No more spelling or grammar issues.","没有其他拼写或语法问题了。");C.append(p);return;}
  i=Math.max(0,Math.min(i,list.length-1));while(list[i]?.done)i=(i+1)%list.length;W4.sp.i=i;const it=list[i];const r=spFind(it.text);
  if(r){const s=getSelection();s.removeAllRanges();s.addRange(r);r.startContainer.parentElement?.scrollIntoView({block:"center"});}
  C.innerHTML=`<div class="sph"><b></b><span class="sub2"></span></div><div class="spw" data-no-i18n></div><div class="spsug"></div><div class="spacts"><button class="btn" id="spIgn">${escH(ZZ("Ignore All","全部忽略"))}</button><button class="btn" id="spMore">${escH(ZZ("More options","更多选项"))} ▾</button></div><div class="spnav"><button class="btn" id="spPrev">${escH(ZZ("Previous issue","上一个问题"))}</button><span class="sub2">${live.indexOf(it)+1} / ${live.length}</span><button class="btn" id="spNext">${escH(ZZ("Next issue","下一个问题"))}</button></div>`;
  C.querySelector(".sph b").textContent=it.kind==="grammar"?ZZ("Grammar","语法"):ZZ("Spelling","拼写");C.querySelector(".sph .sub2").textContent=it.why;C.querySelector(".spw").textContent=it.text;
  const S=C.querySelector(".spsug");if(!it.sug.length){const p=document.createElement("p");p.className="sub2";p.textContent=ZZ("No suggestions","没有建议");S.append(p);}
  for(const t of it.sug){const b=document.createElement("button");b.className="btn spsg";b.textContent=t;b.dataset.noI18n="";b.onclick=()=>{if(docMode==="viewing"){viewBlock();return;}const rr=spFind(it.text);if(!rr){toast(ZZ("That text is no longer in the document.","文档中已没有这段文字。"));it.done=true;spDraw();return;}page.focus();const s=getSelection();s.removeAllRanges();s.addRange(rr);cp();document.execCommand("insertText",false,t);afterChange();it.done=true;W4.sp.i=i+1;spDraw();};S.append(b);}
  $("spIgn").onclick=()=>{const a=store.get("w4dict",[])||[];if(it.kind==="spelling"){a.push(it.text);store.set("w4dict",a.slice(-500));}list.forEach(x=>{if(x.text===it.text)x.done=true;});spDraw();};
  $("spMore").onclick=e=>w4open(e.currentTarget,[{t:"Ignore Once",fn:()=>{it.done=true;W4.sp.i=i+1;spDraw();}},...(it.kind==="spelling"?[{t:"Add to Dictionary",fn:()=>{const a=store.get("w4dict",[])||[];a.push(it.text);store.set("w4dict",a.slice(-500));list.forEach(x=>{if(x.text===it.text)x.done=true;});spDraw();}}]:[]),{t:"See more in Editor",fn:()=>EXTRA_CMDS.w4editor()}]);
  $("spPrev").onclick=()=>{let j=i;do{j=(j-1+list.length)%list.length;}while(list[j].done&&j!==i);W4.sp.i=j;spDraw();};
  $("spNext").onclick=()=>{let j=i;do{j=(j+1)%list.length;}while(list[j].done&&j!==i);W4.sp.i=j;spDraw();};}

/* ---------- Picture size: Lock Aspect Ratio unticked scales each side on its own ---------- */
for(const id of["picH","picW"])$(id).onchange=e=>{const i=selImgEl();if(!i)return;const k=window.__ZH?2.54:1;const v=parseFloat(e.target.value)/k*96;if(!(v>4))return;cp();const w0=i.offsetWidth,h0=i.offsetHeight,ratio=w0/(h0||1);const lock=$("picLock").checked;
  if(id==="picW"){i.style.width=v+"px";i.style.height=lock?(v/ratio)+"px":h0+"px";}else{i.style.height=v+"px";i.style.width=lock?(v*ratio)+"px":w0+"px";}
  i.style.maxWidth=lock?"":"none";i.style.objectFit=lock?"":"fill";i.removeAttribute("width");i.removeAttribute("height");afterChange();w4picSync();try{placeImgUi();}catch{}};

/* ---------- honest results: an operation that left the document as it was reports "No changes were made" ---------- */
{const docKey=x=>JSON.stringify({h:x.html,p:x.pg,f:x.hf,c:x.comments,t:x.title});const _ro=runOps;runOps=async function(ops,summary){const run=agentRun;const before=run&&run.locked?null:docKey(snapFull());const c0=run?run.changed:0;const r=await _ro(ops,summary);
  try{if(run){const ref=run.before?docKey(run.before):before;const now=docKey(snapFull());if(ref&&now===ref&&run.changed>0){const added=run.changed-c0;run.changed=Math.max(0,run.changed-added);for(const x of run.results)if(x.ok&&x.changed){x.changed=0;x.msg+=T(" — nothing changed in the document"," —— 文档实际没有变化");}if(r&&typeof r==="object"){r.document_changed=false;(r.results||[]).forEach(x=>{if(x.ok)x.changed=0;});}}}}catch{}
  return r;};}

/* ---------- Claude unreachable ---------- */
Object.assign(ERR,{network_error:"Claude can't be reached right now — you seem to be offline. Check the connection and try again.",offline:"Claude can't be reached right now — you seem to be offline. Check the connection and try again.",network:"Claude can't be reached right now — you seem to be offline. Check the connection and try again.",upstream_unreachable:"Claude can't be reached right now. Try again in a moment.",timeout:"Claude took too long to answer. Try again."});

/* ---------- floating New Comment button beside a selection (Word: comment icon in the right margin) ---------- */
{const b=document.createElement("button");b.id="selCmt";b.className="selcmt";b.hidden=true;b.innerHTML='<svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 4h14v10H9l-3.5 3v-3H3z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M10 6.5v5M7.5 9h5" stroke="currentColor" stroke-width="1.4"/></svg>';
  const lab=()=>{b.title=trUI("New Comment")+" (⌘⌥M)";b.setAttribute("aria-label",trUI("New Comment"));};lab();document.body.append(b);
  b.onmousedown=e=>e.preventDefault();b.onclick=()=>{b.hidden=true;runCmd("comment");};
  const place=()=>{try{const s=getSelection();if(docMode==="viewing"||!s.rangeCount||s.isCollapsed||!page.contains(s.anchorNode)||!$("startPage").hidden){b.hidden=true;return;}
    const r=s.getRangeAt(0).getBoundingClientRect();const pr=page.getBoundingClientRect();if(!r.height){b.hidden=true;return;}lab();b.style.top=Math.max(pr.top,r.top-2)+"px";b.style.left=Math.min(innerWidth-34,pr.right+6)+"px";b.hidden=false;}catch{b.hidden=true;}};
  document.addEventListener("selectionchange",()=>requestAnimationFrame(place));addEventListener("scroll",place,true);addEventListener("resize",place);}

/* ---------- Find pane: Clear search (×) inside the search box row; Close pane label ---------- */
{const add=()=>{const fi=$("findIn");if(!fi||$("findClr"))return;const x=document.createElement("button");x.id="findClr";x.className="ic findclr";x.textContent="✕";x.title=trUI("Clear search");x.setAttribute("aria-label",x.title);
  const sync=()=>{x.hidden=!fi.value;};x.onmousedown=e=>e.preventDefault();x.onclick=()=>{fi.value="";fi.dispatchEvent(new Event("input"));sync();fi.focus();};fi.addEventListener("input",sync);fi.after(x);sync();};
  add();const px=$("w4px");if(px){px.title=trUI("Close pane");px.setAttribute("aria-label",px.title);}}

/* ---------- bookmark flags in the left margin (Word for the web) ---------- */
{let t=0;const draw=()=>{t=0;try{const host=page.offsetParent||page.parentElement;let L=$("bmFlags");if(!L){L=document.createElement("div");L.id="bmFlags";L.className="bmflags";L.dataset.noI18n="";}if(L.parentElement!==host)host.append(L);L.replaceChildren();
  const hb=host.getBoundingClientRect(),pb=page.getBoundingClientRect();const seen=new Set();
  for(const b of page.querySelectorAll(".bm")){const r=b.getBoundingClientRect();if(!r.height&&!r.top)continue;const y=Math.round(r.top-hb.top+host.scrollTop);if(seen.has(y))continue;seen.add(y);
    const sheet=page.closest(".sheet")||page;const sb=sheet.getBoundingClientRect();const f=document.createElement("button");f.className="bmflag";f.textContent="⚑";f.title=trUI("Bookmark")+": "+(b.dataset.name||"");f.setAttribute("aria-label",f.title);
    f.style.top=y+"px";f.style.left=Math.max(0,Math.round(sb.left-hb.left+host.scrollLeft+8))+"px";f.onmousedown=e=>e.preventDefault();f.onclick=()=>{const r2=document.createRange();r2.setStartBefore(b);r2.collapse(true);const s=getSelection();s.removeAllRanges();s.addRange(r2);lastRange=r2;page.focus();};L.append(f);}}catch{}};
  const q=()=>{if(!t)t=setTimeout(draw,120);};new MutationObserver(q).observe(page,{childList:true,subtree:true,characterData:true});addEventListener("resize",q);setTimeout(draw,300);W4.bmFlags=draw;}

/* ---------- an operation with none of its own fields fails before touching the document ---------- */
{const need=(name,keys,msg)=>{const f=OPS[name];if(!f)return;OPS[name]=function(o){if(!keys.some(k=>o&&o[k]!=null))throw new Error(msg);return f.apply(this,arguments);};};
  need("header_footer",["header","footer","header_align","footer_align","different_first","page_numbers","page_format","page_start"],"no header or footer property given (header, footer, header_align, footer_align, different_first, page_numbers, page_format, page_start)");
  need("page_border",["sides","weight","style","color","apply_to"],"no page border property given (sides, weight, style, color, apply_to)");}
</script>
