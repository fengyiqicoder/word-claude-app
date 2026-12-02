<script>
"use strict";
/* ============ Word AI Alt layer 4 (a): menu engine, colour picker, ribbon wiring to Word for the web's live inventory.
   Every ribbon drop-down here has the entries Word for the web shows, in its order (bench/word/WORD_INVENTORY.md). ============ */
const W4={};
const ZZ=(en,c)=>window.__ZH?c:en;
const W4K=s=>isMac?s:String(s).replace(/\(⌃⇧M\)/g,"(Ctrl+M)").replace(/\(⌘8\)/g,"(Ctrl+Shift+8)").replace(/⌘⌥/g,"Ctrl+Alt+").replace(/⌘⇧/g,"Ctrl+Shift+").replace(/⌃⇧/g,"Ctrl+Shift+").replace(/⌘/g,"Ctrl+").replace(/⌥/g,"Alt+").replace(/⇧/g,"Shift+").replace(/⌃/g,"Ctrl+");
// Windows: rewrite Mac key glyphs in every ribbon tooltip
if(!isMac)document.querySelectorAll("#ribbon [title],#bubble [title],.rtabs [title],footer.status [title]").forEach(b=>{const t=b.getAttribute("title");const n=W4K(t);if(n!==t){b.setAttribute("title",n);}});
const escH=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ----- menu engine: items {t, k, ic, on, fn, sub, hd, sep, el, keep, cls, tip} ----- */
const W4M={stack:[]};
function w4menuEl(){const m=document.createElement("div");m.className="w4m float";m.setAttribute("role","menu");document.body.append(m);return m;}
function w4close(level=0){while(W4M.stack.length>level){const s=W4M.stack.pop();s.el.remove();s.anchor?.classList.remove("open");s.anchor?.setAttribute?.("aria-expanded","false");}}
function w4open(anchor,items,opt={}){
  const level=opt.level||0;w4close(level);if(level===0){closeFloats();try{closeFilePanel();}catch{}}
  const m=w4menuEl();if(opt.cls)m.classList.add(...opt.cls.split(" "));
  const list=typeof items==="function"?items():items;
  for(const it of list){
    if(!it)continue;
    if(it.sep){const s=document.createElement("div");s.className="sep";m.append(s);continue;}
    if(it.hd){const h=document.createElement("div");h.className="hd";h.textContent=it.hd;m.append(h);continue;}
    if(it.el){const x=typeof it.el==="function"?it.el(m):it.el;m.append(x);continue;}
    const b=document.createElement("button");b.className="mi"+(it.cls?" "+it.cls:"");b.setAttribute("role",it.on!=null?"menuitemcheckbox":"menuitem");if(it.on!=null)b.setAttribute("aria-checked",it.on?"true":"false");
    if(it.tip)b.title=it.tip;
    const ck=document.createElement("span");ck.className="ck";ck.textContent=it.on?"✓":"";
    const ic=document.createElement("span");ic.className="mic";if(it.ic)ic.innerHTML=it.ic;
    const tx=document.createElement("span");tx.className="tx";tx.textContent=it.t;if(it.d){const d=document.createElement("span");d.className="d";d.textContent=it.d;tx.append(d);}if(it.noI18n)tx.dataset.noI18n="";
    const k=document.createElement("span");k.className="k";k.textContent=it.k?W4K(it.k):"";
    b.append(ck,ic,tx,k);
    if(it.sub){const a=document.createElement("span");a.className="ar";a.textContent="›";b.append(a);b.setAttribute("aria-haspopup","menu");
      const openSub=()=>{if(W4M.stack[level+1]&&W4M.stack[level+1].anchor===b)return;const r=b.getBoundingClientRect();w4open(b,it.sub,{level:level+1,x:r.right-2,y:r.top-4,side:true,cls:it.subCls});};
      b.onmouseenter=()=>{clearTimeout(W4M.t);W4M.t=setTimeout(openSub,it.fn?400:140);};
      b.onclick=e=>{e.stopPropagation();if(it.fn&&!e.target.closest(".ar")){clearTimeout(W4M.t);w4close(0);try{it.fn();}catch(err){console.error(err);toast(String(err&&err.message||err));}return;}openSub();W4M.stack[level+1]?.el.querySelector("button,input")?.focus();};
      if(it.fn)a.classList.add("split");}
    else{b.onmouseenter=()=>{clearTimeout(W4M.t);W4M.t=setTimeout(()=>w4close(level+1),140);};b.onclick=e=>{e.stopPropagation();if(!it.keep)w4close(0);try{it.fn&&it.fn();}catch(err){console.error(err);toast(String(err&&err.message||err));}};}
    b.onmousedown=e=>e.preventDefault();m.append(b);}
  // place
  m.hidden=false;let x=opt.x,y=opt.y;if(x==null&&anchor){const r=anchor.getBoundingClientRect();x=opt.alignRight?r.right-m.offsetWidth:r.left;y=r.bottom+2;}
  const w=m.offsetWidth,h=m.offsetHeight;if(opt.side&&x+w>innerWidth-6&&anchor){x=anchor.getBoundingClientRect().left-w+2;}
  x=Math.max(6,Math.min(x,innerWidth-w-6));if(y+h>innerHeight-6)y=Math.max(6,opt.side?innerHeight-h-6:(anchor?anchor.getBoundingClientRect().top-h-2:innerHeight-h-6));
  m.style.left=x+"px";m.style.top=y+"px";
  if(anchor&&level===0){anchor.classList.add("open");anchor.setAttribute?.("aria-expanded","true");}
  W4M.stack.push({el:m,anchor,level});
  if(opt.focus!==false&&level===0&&opt.kbd)m.querySelector("button")?.focus();
  return m;}
W4.open=w4open;W4.close=w4close;
document.addEventListener("mousedown",e=>{if(!W4M.stack.length)return;if(e.target.closest(".w4m"))return;const a=W4M.stack[0].anchor;if(a&&a.contains(e.target))return;w4close(0);},true);
document.addEventListener("keydown",e=>{if(!W4M.stack.length||e.isComposing||e.keyCode===229)return;const top=W4M.stack[W4M.stack.length-1];
  if(e.target.closest&&e.target.closest(".w4m input,.w4m textarea")&&e.key!=="Escape")return;
  const bs=[...top.el.querySelectorAll("button.mi,button.sw,.w4grid button")].filter(b=>b.offsetParent);let i=bs.indexOf(document.activeElement);
  if(e.key==="Escape"){e.preventDefault();e.stopPropagation();const a=top.anchor;w4close(W4M.stack.length-1);if(W4M.stack.length)a?.focus();else{try{a?.focus();}catch{}}return;}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();e.stopPropagation();i=(i+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length;bs[i]?.focus();return;}
  if(e.key==="ArrowRight"&&document.activeElement?.getAttribute("aria-haspopup")){e.preventDefault();document.activeElement.click();return;}
  if(e.key==="ArrowLeft"&&W4M.stack.length>1){e.preventDefault();const a=top.anchor;w4close(W4M.stack.length-1);a?.focus();return;}
},true);
addEventListener("resize",()=>w4close(0));
// a ribbon drop-down opened from the keyboard lands focus inside the menu
function w4kbd(e){return e&&e.detail===0;}

/* ----- colours (Word's palette names) ----- */
const W4THEME=[["White, Background 1","白色、背景 1","#FFFFFF"],["Black, Text 1","黑色、文本 1","#000000"],["Gray-25%, Background 2","灰色-25%、背景 2","#E8E8E8"],["Dark Blue, Text 2","深蓝、文本 2","#0E2841"],["Dark Blue, Accent 1","深蓝、着色 1","#156082"],["Orange, Accent 2","橙色、着色 2","#E97132"],["Dark Green, Accent 3","深绿、着色 3","#196B24"],["Turquoise, Accent 4","青绿、着色 4","#0F9ED5"],["Pink, Accent 5","粉色、着色 5","#A02B93"],["Green, Accent 6","绿色、着色 6","#4EA72E"]];
const W4STD=[["Dark Red","深红","#C00000"],["Red","红色","#FF0000"],["Orange","橙色","#FFC000"],["Yellow","黄色","#FFFF00"],["Light Green","浅绿","#92D050"],["Green","绿色","#00B050"],["Light Blue","浅蓝","#00B0F0"],["Blue","蓝色","#0070C0"],["Dark Blue","深蓝","#002060"],["Purple","紫色","#7030A0"]];
const W4HL=[["Yellow","黄色","#FFFF00"],["Bright Green","鲜绿","#00FF00"],["Turquoise","青绿","#00FFFF"],["Pink","粉红","#FF00FF"],["Blue","蓝色","#0000FF"],["Red","红色","#FF0000"],["Dark Blue","深蓝","#000080"],["Teal","青色","#008080"],["Green","绿色","#008000"],["Violet","紫罗兰","#800080"],["Dark Red","深红","#800000"],["Dark Yellow","深黄","#808000"],["Gray-50%","灰色-50%","#808080"],["Gray-25%","灰色-25%","#C0C0C0"],["Black","黑色","#000000"]];
const mix=(hex,t,dark)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.round(dark?v*(1-t):v+(255-v)*t);return"#"+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();};
function w4shades(hex,i){// Word's rows: Lighter 80/60/40%, Darker 25/50% (white/black rows: darker 5/15/25/35/50 or lighter 50/35/25/15/5)
  if(i===0)return[[.05,1,"Darker 5%"],[.15,1,"Darker 15%"],[.25,1,"Darker 25%"],[.35,1,"Darker 35%"],[.5,1,"Darker 50%"]];
  if(i===1)return[[.5,0,"Lighter 50%"],[.35,0,"Lighter 35%"],[.25,0,"Lighter 25%"],[.15,0,"Lighter 15%"],[.05,0,"Lighter 5%"]];
  return[[.8,0,"Lighter 80%"],[.6,0,"Lighter 60%"],[.4,0,"Lighter 40%"],[.25,1,"Darker 25%"],[.5,1,"Darker 50%"]];}
function w4colorGrid({onPick,auto,autoLabel,noColor,highlight,hc=true}){
  const wrap=document.createElement("div");wrap.className="w4color";
  const pick=(hex,name)=>{w4close(0);onPick(hex,name);};
  const sw=(hex,name)=>{const b=document.createElement("button");b.className="sw";b.style.background=hex;b.title=name;b.setAttribute("aria-label",name);b.onmousedown=e=>e.preventDefault();b.onclick=()=>pick(hex,name);return b;};
  const row=(cls)=>{const d=document.createElement("div");d.className="w4grid "+(cls||"");return d;};
  if(hc){const l=document.createElement("label");l.className="hc";l.innerHTML='<input type="checkbox"><span></span>';l.lastChild.textContent=trUI("High-contrast only");wrap.append(l);
    l.firstChild.onchange=()=>wrap.classList.toggle("hconly",l.firstChild.checked);}
  if(auto){const b=document.createElement("button");b.className="mi auto";b.innerHTML='<span class="aw"></span><span></span>';b.lastChild.textContent=trUI(autoLabel||"Automatic");b.onmousedown=e=>e.preventDefault();b.onclick=()=>pick(null,"Automatic");wrap.append(b);}
  if(highlight){const g=row("hl");for(const[n,z,h]of W4HL)g.append(sw(h,ZZ(n,z)));wrap.append(g);}
  else{const h=document.createElement("div");h.className="hd";h.textContent=trUI("Theme Colors");wrap.append(h);
    const g=row("theme");W4THEME.forEach(([n,z,hex])=>g.append(sw(hex,ZZ(n,z))));wrap.append(g);
    const g2=row("theme shades");for(let r=0;r<5;r++)W4THEME.forEach(([n,z,hex],i)=>{const[t,d,lab]=w4shades(hex,i)[r];const c=mix(hex,t,d);const b=sw(c,ZZ(`${n}, ${lab}`,`${z}、${lab.replace("Lighter","淡色").replace("Darker","深色")}`));if(Math.abs(relLum(hexRGB(c))-.5)<.28)b.classList.add("lowc");g2.append(b);});wrap.append(g2);
    const h2=document.createElement("div");h2.className="hd";h2.textContent=trUI("Standard Colors");wrap.append(h2);
    const g3=row("std");W4STD.forEach(([n,z,hex])=>g3.append(sw(hex,ZZ(n,z))));wrap.append(g3);}
  if(noColor){const b=document.createElement("button");b.className="mi";b.innerHTML='<span class="nc"></span><span></span>';b.lastChild.textContent=trUI("No Color");b.onmousedown=e=>e.preventDefault();b.onclick=()=>pick("","No Color");wrap.append(b);}
  if(!highlight){const b=document.createElement("button");b.className="mi";b.innerHTML='<span class="mc"></span><span></span>';b.lastChild.textContent=trUI("More Colors");b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);w4moreColors(onPick);};wrap.append(b);}
  return wrap;}
function hexRGB(h){const n=parseInt(String(h).replace("#",""),16);return[n>>16,n>>8&255,n&255];}
if(typeof relLum!=="function")window.relLum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);};return .2126*f(r)+.7152*f(g)+.0722*f(b);};
function w4moreColors(onPick,start){
  let hex=(start||"#156082").toUpperCase();
  openDlg(`<h2>Custom Colors</h2><div class="mcol"><div class="mcfield" id="mcF"><i id="mcDot"></i></div><input type="range" id="mcHue" min="0" max="360" class="mchue" aria-label="Hue"><div class="mcrow"><label>Hex<input id="mcHex" maxlength="7" spellcheck="false"></label><label>Red<input id="mcR" type="number" min="0" max="255"></label><label>Green<input id="mcG" type="number" min="0" max="255"></label><label>Blue<input id="mcB" type="number" min="0" max="255"></label><span class="mcprev" id="mcPrev"></span></div></div><div class="foot"><button class="btn" data-close>Cancel</button><button class="btn pri" id="mcOk">OK</button></div>`);
  const toHsv=([r,g,b])=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;}return[h,mx?d/mx:0,mx];};
  const fromHsv=(h,s,v)=>{const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;let[r,g,b]=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return[r,g,b].map(t=>Math.round((t+m)*255));};
  const toHex=rgb=>"#"+rgb.map(v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,"0")).join("").toUpperCase();
  let[h,s,v]=toHsv(hexRGB(hex));
  const sync=(from)=>{const rgb=hexRGB(hex);if(from!=="hex")$("mcHex").value=hex;if(from!=="rgb"){$("mcR").value=rgb[0];$("mcG").value=rgb[1];$("mcB").value=rgb[2];}$("mcPrev").style.background=hex;$("mcF").style.background=`linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${h},100%,50%))`;$("mcHue").value=h;$("mcDot").style.left=(s*100)+"%";$("mcDot").style.top=((1-v)*100)+"%";};
  sync();
  const F=$("mcF");const drag=e=>{const r=F.getBoundingClientRect();s=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));v=Math.max(0,Math.min(1,1-(e.clientY-r.top)/r.height));hex=toHex(fromHsv(h,s,v));sync();};
  F.onpointerdown=e=>{drag(e);const mv=ev=>drag(ev),up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);};addEventListener("pointermove",mv);addEventListener("pointerup",up);};
  $("mcHue").oninput=e=>{h=+e.target.value;hex=toHex(fromHsv(h,s,v));sync("hue");};
  $("mcHex").oninput=e=>{const t=e.target.value.trim().replace(/^#?/,"#");if(/^#[0-9a-f]{6}$/i.test(t)){hex=t.toUpperCase();[h,s,v]=toHsv(hexRGB(hex));sync("hex");}};
  for(const id of["mcR","mcG","mcB"])$(id).oninput=()=>{hex=toHex([+$("mcR").value,+$("mcG").value,+$("mcB").value]);[h,s,v]=toHsv(hexRGB(hex));sync("rgb");};
  $("mcOk").onclick=()=>{closeDlg();onPick(hex,hex);};}

/* ----- small dialog builder: fields [{id,label,type:'num'|'sel'|'chk'|'text'|'radio',value,opts,min,max,step}] ----- */
function w4dlg(title,fields,onOk,{okLabel="OK",note=""}={}){
  let h=`<h2>${escH(title)}</h2>${note?`<p class="sub2">${escH(note)}</p>`:""}<div class="w4f">`;
  for(const f of fields){if(f.hd){h+=`<div class="fhd">${escH(f.hd)}</div>`;continue;}
    if(f.type==="chk")h+=`<label class="fchk"><input type="checkbox" id="${f.id}"${f.value?" checked":""}${f.dis?" data-dis":""}><span>${escH(f.label)}</span></label>`;
    else if(f.type==="radio")h+=`<div class="frad" role="radiogroup" aria-label="${escH(f.label||"")}">${f.label?`<span class="fl">${escH(f.label)}</span>`:""}${f.opts.map(([v,t])=>`<label><input type="radio" name="${f.id}" value="${escH(v)}"${String(f.value)===String(v)?" checked":""}><span>${escH(t)}</span></label>`).join("")}</div>`;
    else if(f.type==="sel")h+=`<label class="frow"><span class="fl">${escH(f.label)}</span><select id="${f.id}">${f.opts.map(([v,t])=>`<option value="${escH(v)}"${String(f.value)===String(v)?" selected":""}>${escH(t)}</option>`).join("")}</select></label>`;
    else if(f.type==="num")h+=`<label class="frow"><span class="fl">${escH(f.label)}</span><input type="number" id="${f.id}" value="${escH(f.value)}"${f.min!=null?` min="${f.min}"`:""}${f.max!=null?` max="${f.max}"`:""} step="${f.step||1}">${f.unit?`<span class="fu">${escH(f.unit)}</span>`:""}</label>`;
    else if(f.type==="html")h+=f.html;
    else h+=`<label class="frow"><span class="fl">${escH(f.label)}</span><input type="text" id="${f.id}" value="${escH(f.value||"")}" spellcheck="false"></label>`;}
  h+=`</div><div class="foot"><button class="btn" data-close>Cancel</button><button class="btn pri" id="w4ok">${escH(okLabel)}</button></div>`;
  openDlg(h);
  const read=()=>{const o={};for(const f of fields){if(!f.id)continue;if(f.type==="chk")o[f.id]=$(f.id).checked;else if(f.type==="radio")o[f.id]=($("dlg").querySelector(`input[name="${f.id}"]:checked`)||{}).value;else if(f.type==="num"){const v=parseFloat($(f.id).value);o[f.id]=isFinite(v)?Math.max(f.min??-1e9,Math.min(f.max??1e9,v)):f.value;}else o[f.id]=$(f.id).value;}return o;};
  const ok=()=>{const o=read();closeDlg();onOk(o);};
  $("w4ok").onclick=ok;$("dlg").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229&&e.target.tagName==="INPUT"&&e.target.type!=="checkbox"&&e.target.type!=="radio"){e.preventDefault();ok();}});
  return read;}
W4.dlg=w4dlg;

/* ----- run a prepared Claude request (AI rows) ----- */
function w4ai(prompt,label){
  if(docMode==="viewing"&&!/^\?/.test(prompt)){viewBlock();return;}
  if(!sample){toast(ZZ(`${label||"This command"} is done by Claude. Open this app in Claude to use it.`,`“${trUI(label||"这个命令")}”由 Claude 完成。请在 Claude 里打开这个 app 再用。`),null,null,6500);return;}
  if(aiCtl){toast(ZZ("Claude is still working on the last request. Stop it first.","Claude 还在处理上一个请求，请先停止。"));return;}
  askClaude(prompt);}
W4.ai=w4ai;

/* ----- ribbon: delegated handling of data-wm (menus) ----- */
const W4MENUS={};
document.addEventListener("click",e=>{const b=e.target.closest("[data-wm]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  if(docMode==="viewing"&&!["select","markup","zoom","wcMenu","editorMenu","spellMenu","translate"].includes(b.dataset.wm)&&!b.closest('[data-rg="view"],[data-rg="help"]')){viewBlock();return;}
  const f=W4MENUS[b.dataset.wm];if(!f)return;if(W4M.stack[0]&&W4M.stack[0].anchor===b){w4close(0);return;}
  const anchor=b.closest(".split")||b;const r=f(b);if(r&&r.then)return;if(Array.isArray(r))w4open(b,r,{kbd:w4kbd(e),x:anchor.getBoundingClientRect().left,y:anchor.getBoundingClientRect().bottom+2});},true);
document.addEventListener("mousedown",e=>{if(e.target.closest("[data-wm]"))e.preventDefault();},true);
</script>
