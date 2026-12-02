<script>
"use strict";
/* ============ Word AI Alt layer 4 (b): the drop-downs of Home, Insert, Layout, References, Review and View ============ */
const ic=n=>W4IC[n]||"";
const W4IC={check:'<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 8.5l3 3 7-7"/></svg>'};
const selL=()=>selLeaves().filter(l=>page.contains(l));
const needPara=()=>{const ls=selL();if(!ls.length){toast(ZZ("Put the cursor in a paragraph first.","请先把光标放在段落中。"));return null;}return ls;};

/* ---------- Clipboard ---------- */
W4.pasteMode=null;
async function w4paste(mode){
  if(docMode==="viewing"){viewBlock();return;}
  ensureFocus();
  try{if(navigator.clipboard&&navigator.clipboard.readText){const t=await navigator.clipboard.readText();if(typeof t==="string"){if(mode==="md"){cp();insertMd(t);afterChange();return;}if(mode==="text"||mode==="merge"){cp();document.execCommand("insertText",false,t);afterChange();return;}
    try{const items=await navigator.clipboard.read();for(const it of items){if(it.types.includes("text/html")){const h=await(await it.getType("text/html")).text();cp();document.execCommand("insertHTML",false,sanitize(h));fixStructure();afterChange();return;}}}catch{}
    cp();document.execCommand("insertText",false,t);afterChange();return;}}}catch{}
  W4.pasteMode=mode||null;clearTimeout(W4.pmT);W4.pmT=setTimeout(()=>W4.pasteMode=null,15000);
  const key=W4K("⌘V");
  toast(ZZ(`The browser keeps the clipboard private: press ${key} now to paste${mode==="md"?" Markdown as formatted text":mode==="text"?" text only":mode==="merge"?" with the surrounding formatting":""}.`,`浏览器不允许按钮直接读取剪贴板：现在按 ${key} 即可粘贴${mode==="md"?"（Markdown 转为格式文本）":mode==="text"?"（仅文本）":mode==="merge"?"（合并格式）":""}。`),null,null,6000);}
page.addEventListener("paste",e=>{const m=W4.pasteMode;if(!m)return;W4.pasteMode=null;const t=e.clipboardData?.getData("text/plain")||"";if(!t)return;e.preventDefault();e.stopImmediatePropagation();cp();if(m==="md")insertMd(t);else document.execCommand("insertText",false,t);afterChange();},true);
// Option+V / Alt+V: Paste With Merge Formatting
addEventListener("keydown",e=>{if(e.altKey&&!e.metaKey&&!e.ctrlKey&&e.code==="KeyV"&&(document.activeElement===page||page.contains(document.activeElement))){e.preventDefault();e.stopPropagation();w4paste("merge");}},true);
W4MENUS.paste=()=>[{t:"Paste",k:"⌘V",ic:ic("paste"),fn:()=>w4paste()},{t:"Paste Text Only",k:"⌘⇧V",fn:()=>w4paste("text")},{t:"Paste With Merge Formatting",k:"⌥V",fn:()=>w4paste("merge")},{t:"Paste from Markdown",fn:()=>w4paste("md")}];
function copyAsMarkdown(){const s=getSelection();if(!s.rangeCount||s.isCollapsed||!page.contains(s.anchorNode)){toast(ZZ("Select the text to copy first.","请先选择要复制的文字。"));return;}
  const div=document.createElement("div");div.append(s.getRangeAt(0).cloneContents());div.querySelectorAll("del.tc,.pgsp").forEach(x=>x.remove());let md="";try{md=toMarkdown(div);}catch{md=div.textContent;}
  const done=()=>toast(ZZ("Copied as Markdown.","已复制为 Markdown。"));
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(md).then(done,()=>{fallbackCopy(md);done();});else{fallbackCopy(md);done();}}
function fallbackCopy(t){const h=e=>{e.preventDefault();e.clipboardData.setData("text/plain",t);};document.addEventListener("copy",h,{once:true});try{document.execCommand("copy");}catch{}}
EXTRA_CMDS.paste=()=>w4paste();
EXTRA_CMDS.cut=()=>{if(docMode==="viewing"){viewBlock();return;}ensureFocus();const s=getSelection();if(!s.rangeCount||s.isCollapsed)return;cp();try{document.execCommand("cut");}catch{}afterChange();};
EXTRA_CMDS.copy=()=>{ensureFocus();try{document.execCommand("copy");}catch{}};

/* ---------- Font ---------- */
W4MENUS.case=()=>[["Sentence case.","sentence"],["lower case","lower"],["UPPER CASE","upper"],["Capitalize Each Word","title"],["tOGGLE cASE","toggle"]].map(([t,m])=>({t,fn:()=>changeCase(m)}));
function setSwatch(btnId,hex){const b=$(btnId);if(!b)return;b.querySelectorAll(".sw").forEach(s=>{s.style.fill=hex||"transparent";s.style.stroke=hex||"currentColor";});b.dataset.c=hex||"";}
W4.fc="#C00000";W4.hl="#FFFF00";W4.sh="#D9E2F3";
function w4fontColor(hex){if(docMode==="viewing"){viewBlock();return;}ensureFocus();const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast(ZZ("Select the text first.","请先选择文字。"));return;}if(hex==null){exec("foreColor","#000000");const l=leafOf(s.anchorNode);/* Automatic = remove explicit colour */cp();page.querySelectorAll("[style*='color']").forEach(e=>{if(s.containsNode&&s.containsNode(e,true)&&e.style.color&&e.tagName!=="TD"){e.style.color="";}});afterChange();return;}exec("foreColor",hex);}
function w4highlight(hex){if(docMode==="viewing"){viewBlock();return;}ensureFocus();const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast(ZZ("Select the text first.","请先选择文字。"));return;}exec("hiliteColor",hex||"transparent");if(!hex){cp();page.querySelectorAll("[style*='background']").forEach(e=>{if(s.containsNode(e,true)&&!/^(TD|TH|P|LI|H\d)$/.test(e.tagName))e.style.backgroundColor="";});afterChange();}}
$("fcApply").onclick=()=>w4fontColor(W4.fc);$("hlApply").onclick=()=>w4highlight(W4.hl);
W4MENUS.fc=()=>[{el:()=>w4colorGrid({auto:true,onPick:h=>{if(h){W4.fc=h;setSwatch("fcApply",h);}w4fontColor(h);}})}];
W4MENUS.hl=()=>[{el:()=>w4colorGrid({highlight:true,noColor:true,hc:false,onPick:h=>{if(h){W4.hl=h;setSwatch("hlApply",h);}w4highlight(h);}})}];
// Font Name list: theme fonts, recently used, all fonts (sections as in Word)
function w4fontList(){const s=$("fontSel");const cur0=s.value;const recent=(store.get("w4recentFonts",[])||[]).filter(f=>typeof f==="string").slice(0,5);s.replaceChildren();
  const og=(lab,arr,fmt)=>{const g=document.createElement("optgroup");g.label=trUI(lab);for(const f of arr){const o=document.createElement("option");o.value=f;o.textContent=fmt?fmt(f):f;g.append(o);}s.append(g);};
  const th=window.__ZH?["等线 Light","等线"]:["Aptos Display","Aptos"];
  og("Theme Fonts",th,f=>f+(th.indexOf(f)===0?ZZ(" (Headings)"," (标题)"):ZZ(" (Body)"," (正文)")));
  if(recent.length)og("Recently Used Fonts",recent);
  og("All Fonts",FONTS.filter(f=>!th.includes(f)));
  s.value=cur0||th[1];}
w4fontList();
$("fontSel").addEventListener("change",e=>{const v=e.target.value;let r=store.get("w4recentFonts",[]);if(!Array.isArray(r))r=[];r=[v,...r.filter(x=>x!==v)].slice(0,8);store.set("w4recentFonts",r);setTimeout(w4fontList,0);});

/* ---------- Paragraph: lists ---------- */
const BULLETS=[["Bullet","项目符号","•"],["Hollow Bullet","空心项目符号","◦"],["Small Black Square","小号黑色方块","▪"],["Small White Square","小号白色方块","▫"],["Star","星星","★"],["Right Arrow","向右键","➢"],["Plus Sign","加号","+"],["Hyphen","连字符","-"],["Black Diamond","实心菱形","◆"],["White Diamond","空心菱形","◇"],["Black Diamond Minus White X","实心菱形负号空心 X","❖"],["3-D Top-Lighted Rightwards Equilateral Arrowhead","三维上光向右等边箭头尖","➤"],["Smiling Face","笑脸","☺"],["Frowning Face","皱眉脸","☹"],["Check Mark","复选标记","✓"],["Ballot Script X","投票脚本 X","✗"],["Lower-Right Shadowed White Square","带右下阴影空心方块","❑"]];
function curList(tag){const n0=getSelection().anchorNode||lastRange?.startContainer;if(!n0)return null;const l=leafOf(n0);const li=l?.closest("ul,ol");return li&&page.contains(li)&&(!tag||li.tagName===tag)?li:null;}
function w4bullet(g){if(docMode==="viewing"){viewBlock();return;}ensureFocus();let ul=curList("UL");if(!ul){exec("insertUnorderedList");ul=curList("UL");}if(!ul)return;cp();ul.classList.remove("checklist");ul.dataset.bul=g;ul.style.listStyleType=g==="•"?"":`"${g}  "`;if(g==="•")delete ul.dataset.bul;afterChange();}
W4MENUS.bullets=()=>{const ul=curList("UL");const curG=ul?(ul.dataset.bul||"•"):null;const grid=document.createElement("div");grid.className="w4lib";
  const h=document.createElement("div");h.className="hd";h.textContent=trUI("Bullet Library");grid.append(h);const g=document.createElement("div");g.className="libg";
  const none=document.createElement("button");none.className="lib";none.textContent=trUI("None");none.title=trUI("None");none.onmousedown=e=>e.preventDefault();none.onclick=()=>{w4close(0);if(curList("UL"))exec("insertUnorderedList");};g.append(none);
  for(const[n,z,c]of BULLETS){const b=document.createElement("button");b.className="lib"+(curG===c?" on":"");b.title=ZZ(n,z);b.setAttribute("aria-label",ZZ(n,z));b.innerHTML=`<span class="bg">${escH(c)}</span><i></i><i></i><i></i>`;b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);w4bullet(c);};g.append(b);}
  grid.append(g);return[{el:grid},{sep:1},{t:"Define New Bullet",fn:defineBullet},{t:"None",fn:()=>{if(curList("UL"))exec("insertUnorderedList");}}];};
function defineBullet(){const f0=store.get("w4bulFont","Segoe UI Symbol");let pick=null;
  const chars=[];for(let c=0x2190;c<0x2800&&chars.length<480;c++){if(c>=0x2300&&c<0x2460)continue;chars.push(String.fromCodePoint(c));}
  openDlg(`<h2>Symbol</h2><label class="frow"><span class="fl">Font:</span><select id="dbFont">${["Segoe UI Symbol","Arial","Times New Roman","Wingdings","Symbol"].map(f=>`<option${f===f0?" selected":""}>${f}</option>`).join("")}</select></label><div class="dbgrid" id="dbGrid"></div><div class="foot"><button class="btn" data-close>Cancel</button><button class="btn pri" id="dbOk">OK</button></div>`);
  const G=$("dbGrid");const upd=()=>{G.style.fontFamily=$("dbFont").value;};upd();$("dbFont").onchange=upd;
  for(const c of chars){const b=document.createElement("button");b.textContent=c;b.title="U+"+c.codePointAt(0).toString(16).toUpperCase().padStart(4,"0");b.onclick=()=>{G.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));b.classList.add("on");pick=c;};b.ondblclick=()=>{pick=c;$("dbOk").click();};G.append(b);}
  $("dbOk").onclick=()=>{closeDlg();store.set("w4bulFont",$("dbFont")?.value||f0);if(pick)w4bullet(pick);};}
const NUMFMT=[["Roman numerals with a period","带句点的罗马数字","upper-roman","."],["Capital letters with a period","带句点的大写字母","upper-alpha","."],["Numbers with a period","带句点的数字","decimal","."],["Lowercase letters with a period","带句点的小写字母","lower-alpha","."],["Lowercase roman numerals with a period","带句点的小写罗马数字","lower-roman","."],
  ["Roman numerals with a closing parenthesis","带右括号的罗马数字","upper-roman",")"],["Capital letters with a closing parenthesis","带右括号的大写字母","upper-alpha",")"],["Numbers with a closing parenthesis","带右括号的数字","decimal",")"],["Lowercase letters with a closing parenthesis","带右括号的小写字母","lower-alpha",")"],["Lowercase roman numerals with a closing parenthesis","带右括号的小写罗马数字","lower-roman",")"],
  ["Roman numerals within parentheses","括号内的罗马数字","upper-roman","()"],["Capital letters within parentheses","括号内的大写字母","upper-alpha","()"],["Numbers within parentheses","括号内的数字","decimal","()"],["Lowercase letters within parentheses","括号内的小写字母","lower-alpha","()"],["Lowercase roman numerals within parentheses","括号内的小写罗马数字","lower-roman","()"]];
const sampleNum=(t,p,n)=>{const v={"upper-roman":["I","II","III"],"upper-alpha":["A","B","C"],decimal:["1","2","3"],"lower-alpha":["a","b","c"],"lower-roman":["i","ii","iii"]}[t][n];return p==="()"?`(${v})`:v+p;};
function w4number(t,p){if(docMode==="viewing"){viewBlock();return;}ensureFocus();let ol=curList("OL");if(!ol){exec("insertOrderedList");ol=curList("OL");}if(!ol)return;cp();delete ol.dataset.ml;ol.dataset.fmt=t;ol.dataset.np=p;ol.style.listStyleType=p==="."?(t==="decimal"?"":t):`w4-${t}-${p===")"?"p":"pp"}`;if(p==="."&&t==="decimal"){delete ol.dataset.fmt;delete ol.dataset.np;}afterChange();}
W4MENUS.numbering=()=>{const ol=curList("OL");const cf=ol?(ol.dataset.fmt||(ol.style.listStyleType&&!/^w4-/.test(ol.style.listStyleType)?ol.style.listStyleType:"decimal")):null,cp2=ol?(ol.dataset.np||"."):null;const grid=document.createElement("div");grid.className="w4lib";
  const h=document.createElement("div");h.className="hd";h.textContent=trUI("Numbering Library");grid.append(h);const g=document.createElement("div");g.className="libg num";
  const none=document.createElement("button");none.className="lib";none.textContent=trUI("None");none.onmousedown=e=>e.preventDefault();none.onclick=()=>{w4close(0);if(curList("OL"))exec("insertOrderedList");};g.append(none);
  for(const[n,z,t,p]of NUMFMT){const b=document.createElement("button");b.className="lib"+(cf===t&&cp2===p?" on":"");b.title=ZZ(n,z);b.setAttribute("aria-label",ZZ(n,z));b.innerHTML=[0,1,2].map(i=>`<span class="nl"><b>${sampleNum(t,p,i)}</b><i></i></span>`).join("");b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);w4number(t,p);};g.append(b);}
  grid.append(g);return[{el:grid},{sep:1},{t:"None",fn:()=>{if(curList("OL"))exec("insertOrderedList");}}];};
W4MENUS.multilevel=()=>{const mk=(n,z,lines,fn)=>{const b=document.createElement("button");b.className="lib ml";b.title=ZZ(n,z);b.setAttribute("aria-label",ZZ(n,z));b.innerHTML=lines.map((t,i)=>`<span class="nl" style="padding-left:${i*9}px"><b>${t}</b><i></i></span>`).join("");b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);fn();};return b;};
  const g=document.createElement("div");g.className="libg";
  g.append(mk("Level 1, 1; Level 2, 1.1; Level 3, 1.1.1","级别 1, 1; 级别 2, 1.1; 级别 3, 1.1.1",["1.","1.1.","1.1.1."],()=>w4multi("legal")),
    mk("Level 1, 1; Level 2, a; Level 3, i","级别 1, 1; 级别 2, a; 级别 3, i",["1.","a.","i."],()=>w4multi("ml")),
    mk("Level 1 bulleted four small diamonds; Level 2 bulleted hollow arrow; Level 3 bulleted filled square.","级别 1 带项目符号的四个小菱形; 级别 2 带项目符号的空心箭头; 级别 3 带项目符号的实心正方形。",["❖","➢","▪"],()=>w4multi("bul")));
  const w=document.createElement("div");w.className="w4lib";const h=document.createElement("div");h.className="hd";h.textContent=trUI("List Library");w.append(h,g);return[{el:w}];};
function w4multi(kind){if(docMode==="viewing"){viewBlock();return;}ensureFocus();if(kind==="bul"){let ul=curList("UL");if(!ul){exec("insertUnorderedList");ul=curList("UL");}if(!ul)return;cp();let top=ul;while(top.parentElement?.closest("ul")&&page.contains(top.parentElement.closest("ul")))top=top.parentElement.closest("ul");top.dataset.mlb="1";top.dataset.bul="❖";top.style.listStyleType='"❖  "';top.querySelectorAll("ul").forEach((u,i)=>{const d=u.parentElement.closest("ul")===top?1:2;const g=d===1?"➢":"▪";u.dataset.bul=g;u.style.listStyleType=`"${g}  "`;});afterChange();return;}
  setListStyle("ol","ml");const ol=curList("OL");if(!ol)return;let top=ol;while(top.parentElement?.closest("ol")&&page.contains(top.parentElement.closest("ol")))top=top.parentElement.closest("ol");if(kind==="legal"){top.dataset.ml="legal";}afterChange();}

/* ---------- Paragraph: spacing, indent, borders, shading ---------- */
W4MENUS.spacing=()=>{const l=selL()[0];const cur2=l&&l.style.lineHeight?+(parseFloat(l.style.lineHeight)/1.15).toFixed(2):null;const before=l&&parseFloat(l.style.marginTop)>0;const after=!l||l.style.marginBottom===""||parseFloat(l.style.marginBottom)>0;
  return[...[1,1.15,1.5,2,2.5,3].map(v=>({t:(v===1||v===2||v===3?v.toFixed(1):String(v)),on:cur2===v,tip:ZZ("Line Spacing ","行距 ")+v,fn:()=>setSpacing("line",v)})),{sep:1},{t:"Line Spacing Options",fn:paraDialog},
    {t:before?"Remove Space Before Paragraph":"Add Space Before Paragraph",fn:()=>{const ls=needPara();if(!ls)return;cp();for(const x of ls)x.style.marginTop=before?"0pt":"12pt";afterChange();}},
    {t:after?"Remove Space After Paragraph":"Add Space After Paragraph",fn:()=>{const ls=needPara();if(!ls)return;cp();for(const x of ls)x.style.marginBottom=after?"0pt":"8pt";afterChange();}}];};
W4MENUS.special=()=>{const l=selL()[0];const ti=l?parseFloat(l.style.textIndent)||0:0;return[{t:"None",on:!ti,fn:()=>setSpecial(0)},{t:"First Line",on:ti>0,fn:()=>setSpecial(36)},{t:"Hanging",on:ti<0,fn:()=>setSpecial(-36)}];};
W4.bord={w:0.5,style:"solid",color:"#000000",pad:1,last:"bottom"};
const BSTYLE={solid:"solid",dashed:"dashed",dotted:"dotted",double:"double"};
function w4paraBorder(kind,o){const ls=needPara();if(!ls)return;if(docMode==="viewing"){viewBlock();return;}const B={...W4.bord,...(o||{})};cp();
  const px=Math.max(1,B.w*96/72);const line=`${B.style==="double"?Math.max(3,px*3):px}px ${BSTYLE[B.style]||"solid"} ${B.color}`;const pad=B.pad+"pt";
  const set=(l,side,on)=>{const k="border"+side[0].toUpperCase()+side.slice(1);l.style[k]=on?line:"";l.style["padding"+side[0].toUpperCase()+side.slice(1)]=on?pad:"";};
  const first=ls[0],last=ls[ls.length-1];
  for(const l of ls){const has=s=>!!l.style["border"+s];
    if(kind==="none")["top","bottom","left","right"].forEach(s=>set(l,s,false));
    else if(kind==="outside"||kind==="all"){set(l,"left",true);set(l,"right",true);set(l,"top",l===first||kind==="all");set(l,"bottom",l===last||kind==="all");}
    else if(kind==="inside"||kind==="insideH"){if(l!==last)set(l,"bottom",true);}
    else if(kind==="insideV"){/* paragraphs have no inside vertical border: Word applies it only to tables */}
    else if(kind==="top"){if(l===first)set(l,"top",true);}
    else if(kind==="bottom"){if(l===last)set(l,"bottom",true);}
    else if(kind==="left"||kind==="right")set(l,kind,true);
    else if(kind==="restyle")["Top","Bottom","Left","Right"].forEach(s=>{if(has(s))set(l,s.toLowerCase(),true);});}
  if(kind!=="restyle"&&kind!=="none")W4.bord.last=kind;afterChange();}
EXTRA_CMDS.w4border=()=>w4paraBorder(W4.bord.last||"bottom");
const BSIDES=[["outside","Outside Borders","外侧框线"],["bottom","Bottom Border","下框线"],["top","Top Border","上框线"],["left","Left Border","左框线"],["right","Right Border","右框线"],["none","No Border","无框线"],["all","All Borders","所有框线"],["inside","Inside Borders","内部框线"],["insideH","Inside Horizontal Border","内部横框线"],["insideV","Inside Vertical Border","内部竖框线"]];
const WEIGHTS=[0.25,0.5,0.75,1,1.5,2.25,3,4.5,6];
const bsub=(apply,cur0)=>({
  weight:()=>WEIGHTS.map(w=>({t:w+" pt",on:cur0.w===w,ic:`<i class="wln" style="border-top-width:${Math.max(1,w*1.33)}px"></i>`,fn:()=>{cur0.w=w;apply("restyle");}})),
  style:()=>[["solid","Solid","实线"],["dashed","Dashed","虚线"],["dotted","Dotted","点线"],["double","Double","双线"]].map(([k,n,z])=>({t:ZZ(n,z),on:cur0.style===k,ic:`<i class="wln" style="border-top-style:${k};border-top-width:${k==="double"?3:1.5}px"></i>`,fn:()=>{cur0.style=k;apply("restyle");}})),
  color:()=>[{el:()=>w4colorGrid({auto:true,onPick:h=>{cur0.color=h||"#000000";apply("restyle");}})}]});
W4MENUS.borders=()=>{const s=bsub(w4paraBorder,W4.bord);return[...BSIDES.map(([k,n,z])=>({t:ZZ(n,z),on:false,fn:()=>w4paraBorder(k)})),{sep:1},
  {t:"Weight",d:" "+W4.bord.w+" pt",sub:s.weight},{t:"Style",sub:s.style},{t:"Color",sub:s.color},{t:"Padding",sub:()=>[0,1,2,3,4,5,6,7,8,9,10].map(p=>({t:p+" pt",on:W4.bord.pad===p,fn:()=>{W4.bord.pad=p;w4paraBorder("restyle");}}))}];};
function w4shade(hex){const ls=needPara();if(!ls)return;if(docMode==="viewing"){viewBlock();return;}setShading(hex||"");}
$("shApply").onclick=()=>w4shade(W4.sh);
W4MENUS.shade=()=>[{el:()=>w4colorGrid({noColor:true,onPick:h=>{if(h){W4.sh=h;setSwatch("shApply",h);}w4shade(h);}})}];
EXTRA_CMDS.dirLtr=()=>setDir(false);EXTRA_CMDS.dirRtl=()=>setDir(true);

/* ---------- Styles ---------- */
const W4STYLES=[["p","Normal","普通"],["nospace","No Spacing","无间隔"],["h1","Heading 1","标题 1"],["h2","Heading 2","标题 2"],["title","Title","标题"],["subtitle","Subtitle","副标题"],["c:emphasis","Emphasis","强调"],["c:strong","Strong","强"],["blockquote","Quote","引文"],["c:subtleref","Subtle Reference","不明显参考"],["c:intenseref","Intense Reference","明显参考"],["c:booktitle","Book Title","书籍标题"],["listpara","List Paragraph","列表段落"]];
function w4applyStyle(k){if(docMode==="viewing"){viewBlock();return;}ensureFocus();
  if(k==="nospace")return applyNoSpacing();
  if(k==="listpara"){const ls=needPara();if(!ls)return;cp();for(const l of ls){if(l.tagName!=="LI"){l.style.marginLeft="0.5in";l.dataset.style="ListParagraph";}}afterChange();return;}
  if(k.startsWith("c:")){const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast(ZZ("Select the text first.","请先选择文字。"));return;}cp();const kind=k.slice(2);
    const r=s.getRangeAt(0);const spans=wrapRangeIn(r,()=>{const e=document.createElement(kind==="strong"?"b":kind==="emphasis"?"i":"span");if(kind==="subtleref"){e.style.fontVariant="small-caps";e.style.color="#5A5A5A";}if(kind==="intenseref"){e.style.fontVariant="small-caps";e.style.fontWeight="bold";e.style.color="#0F4761";}if(kind==="booktitle"){e.style.fontWeight="bold";e.style.fontStyle="italic";e.style.letterSpacing="0.3pt";}return e;});afterChange();return;}
  for(const cs of W4.custom())if(k==="u:"+cs.name)return w4applyCustom(cs);
  applyStyle(k);}
W4.custom=()=>{const a=cur.pg&&Array.isArray(cur.pg.cstyles)?cur.pg.cstyles:[];return a.filter(x=>x&&typeof x.name==="string").slice(0,50);};
function w4applyCustom(cs){const ls=needPara();if(!ls)return;cp();for(const l of ls){const css=cs.css||{};for(const p of["color","fontFamily","fontSize","fontWeight","fontStyle","textAlign","lineHeight","marginTop","marginBottom","backgroundColor"])l.style[p]=typeof css[p]==="string"?css[p].slice(0,80):"";l.dataset.cstyle=cs.name.slice(0,60);}afterChange();}
function w4styleSub(k){return()=>[{t:"Update to Match Selection",fn:()=>w4ai(ZZ(`Update the style "${k}" to match the formatting of the selected paragraph: apply that paragraph's formatting (font, size, colour, spacing, alignment) to every paragraph that uses this style. Use edit_document with format_paragraph / format_text on the matching blocks.`,`把样式“${k}”更新为与所选段落一致：将所选段落的格式（字体、字号、颜色、间距、对齐）应用到所有使用该样式的段落。使用 edit_document 的 format_paragraph / format_text。`),"Update to Match Selection")},
  {t:"Modify",fn:()=>w4modifyStyle(k)}];}
function w4modifyStyle(k){const r=w4dlg(ZZ("Modify Style","修改样式"),[{id:"msFont",label:ZZ("Font","字体"),type:"sel",value:"",opts:[["",ZZ("(keep)","（不变）")],...FONTS.map(f=>[f,f])]},{id:"msSize",label:ZZ("Size","字号"),type:"num",value:"",min:1,max:400},{id:"msBold",label:ZZ("Bold","加粗"),type:"chk"},{id:"msItal",label:ZZ("Italic","倾斜"),type:"chk"},{id:"msColor",label:ZZ("Color (hex)","颜色（十六进制）"),value:""}],o=>{
  w4ai(ZZ(`Modify the "${k}" style: for every paragraph using this style set ${o.msFont?`font ${o.msFont}, `:""}${o.msSize?`size ${o.msSize} pt, `:""}bold ${o.msBold}, italic ${o.msItal}${/^#?[0-9a-f]{6}$/i.test(o.msColor)?`, colour #${o.msColor.replace("#","")}`:""}. Use edit_document format_text on the target that selects those blocks.`,`修改“${k}”样式：所有使用该样式的段落设置为${o.msFont?`字体 ${o.msFont}，`:""}${o.msSize?`字号 ${o.msSize} 磅，`:""}加粗 ${o.msBold}，倾斜 ${o.msItal}${/^#?[0-9a-f]{6}$/i.test(o.msColor)?`，颜色 #${o.msColor.replace("#","")}`:""}。使用 edit_document 的 format_text。`),"Modify");});}
W4MENUS.styles=()=>{const curK=$("styleSel").value;return[...W4STYLES.map(([k,n,z])=>({t:ZZ(n,z),on:k===curK,cls:"sty sty-"+k.replace(":","-"),fn:()=>w4applyStyle(k),sub:w4styleSub(ZZ(n,z)),subCls:"subtle"})),
  ...W4.custom().map(cs=>({t:cs.name,noI18n:true,fn:()=>w4applyStyle("u:"+cs.name)})),{sep:1},
  {t:"See More Styles",fn:()=>EXTRA_CMDS.w4stylesPane()},{t:"Create New Style from Selection",fn:createStyleDlg},{t:"Clear Formatting of Selection",fn:()=>runCmd("removeFormat")},
  {t:"Manage Default Styles",sub:()=>[{t:"Reset Document to Word Default Styles",fn:()=>w4ai(ZZ("Reset the document to Word's default styles: remove direct paragraph and character formatting (fonts, sizes, colours, spacing, alignment) from every block while keeping the text, headings, lists and tables. Use edit_document op reset_styles with target all.","将文档重置为 Word 默认样式：去掉所有段落和字符的直接格式（字体、字号、颜色、间距、对齐），保留文字、标题、列表和表格。使用 edit_document 的 reset_styles，target 为 all。"),"Reset Document to Word Default Styles")}]}];};
// re-wire the gallery tiles to Word's three (Normal, No Spacing, Heading 1)
document.querySelectorAll("#styleGal [data-sty]").forEach(b=>{b.onclick=e=>{e.stopImmediatePropagation();w4applyStyle(b.dataset.sty);};b.onmousedown=e=>e.preventDefault();});
function createStyleDlg(){const l=selL()[0];if(!l){toast(ZZ("Put the cursor in the paragraph whose formatting you want to save.","请把光标放在要保存格式的段落中。"));return;}
  const cs=getComputedStyle(l);const prev=`<div class="cspv" style="font-family:${escH(cs.fontFamily)};font-size:${escH(cs.fontSize)};font-weight:${escH(cs.fontWeight)};font-style:${escH(cs.fontStyle)};color:${escH(cs.color)}">${escH(ownText(l).slice(0,80)||"AaBbCc")}</div>`;
  w4dlg(ZZ("Create New Style from Selection","从所选内容创建新样式"),[{id:"csName",label:ZZ("Name","名称"),value:ZZ("Style1","样式1")},{type:"html",html:`<div class="fl">${ZZ("Preview","预览")}</div>`+prev}],o=>{const name=String(o.csName||"").trim().slice(0,60);if(!name){toast(ZZ("Type a name for the style.","请输入样式名称。"));return;}
    w4ai(ZZ(`Create a new paragraph style named "${name}" from the formatting of the selected paragraph (edit_document op create_style with name "${name}" and from_id = the selected block), then apply it to that paragraph.`,`用所选段落的格式新建名为“${name}”的段落样式（edit_document 的 create_style，name 为“${name}”，from_id 为所选块），并把它应用到该段落。`),"Create New Style from Selection");});}

/* ---------- Editing ---------- */
W4MENUS.select=()=>[{t:"Select All",k:"⌘A",fn:()=>{page.focus();document.execCommand("selectAll");}}];

/* ---------- Insert ---------- */
W4MENUS.table=b=>{const wrap=document.createElement("div");wrap.className="w4tgrid";const lab=document.createElement("div");lab.className="hd";lab.textContent=trUI("Insert Table");wrap.append(lab);
  const g=document.createElement("div");g.className="tg";const R=8,C=10;for(let r=0;r<R;r++)for(let c=0;c<C;c++){const x=document.createElement("button");x.dataset.r=r+1;x.dataset.c=c+1;x.setAttribute("aria-label",`${c+1} × ${r+1}`);g.append(x);}
  g.onmouseover=e=>{const x=e.target.closest("button");if(!x)return;const rr=+x.dataset.r,cc=+x.dataset.c;g.querySelectorAll("button").forEach(y=>y.classList.toggle("on",+y.dataset.r<=rr&&+y.dataset.c<=cc));lab.textContent=ZZ(`${cc}x${rr} Table`,`${cc}x${rr} 表格`);};
  g.onclick=e=>{const x=e.target.closest("button");if(!x)return;w4close(0);w4insTable(+x.dataset.r,+x.dataset.c);};g.onmousedown=e=>e.preventDefault();wrap.append(g);
  return[{el:wrap},{sep:1},{t:"Choose row and column",fn:chooseTableDlg}];};
function w4insTable(r,c){if(docMode==="viewing"){viewBlock();return;}ensureFocus();cp();insertTableHTML(tableHTML(r,c));afterChange();}
function chooseTableDlg(){w4dlg(ZZ("Insert Table","插入表格"),[{id:"itC",label:ZZ("Number of columns:","列数:"),type:"num",value:5,min:1,max:63},{id:"itR",label:ZZ("Number of rows:","行数:"),type:"num",value:2,min:1,max:500}],o=>w4insTable(Math.round(o.itR),Math.round(o.itC)));}
W4MENUS.picture=()=>[{t:"This Device",ic:ic("picture"),fn:()=>$("imgIn").click()}];
EXTRA_CMDS.w4drawing=()=>{if(docMode==="viewing"){viewBlock();return;}drawDialog("pen");};
W4MENUS.link=()=>{const links=[...new Set([...page.querySelectorAll("a[href]")].map(a=>a.getAttribute("href")).filter(h=>/^(https?:|mailto:)/i.test(h||"")))].slice(0,8);const rec=(store.get("w4recentLinks",[])||[]).filter(x=>typeof x==="string");const all=[...new Set([...links,...rec])].slice(0,10);
  return[{t:"Insert Link",k:"⌘K",fn:()=>runCmd("link")},{t:"Recent Links",sub:()=>all.length?all.map(h=>({t:h,noI18n:true,fn:()=>w4insertLink(h)})):[{t:ZZ("No recent links","没有最近使用的链接"),fn:()=>{}}]}];};
function w4insertLink(h){ensureFocus();const s=getSelection();cp();if(s.rangeCount&&!s.isCollapsed)document.execCommand("createLink",false,h);else document.execCommand("insertHTML",false,`<a href="${escH(h)}">${escH(h)}</a>`);afterChange();}
EXTRA_CMDS.w4toc=()=>{if(docMode==="viewing"){viewBlock();return;}ensureFocus();insertToc();};
EXTRA_CMDS.tocRemove=()=>{const t=page.querySelector(".toc");if(!t){toast(ZZ("There's no table of contents in this document.","文档中没有目录。"));return;}cp();t.remove();afterChange();};
W4MENUS.bookmarks=()=>[{t:"New Bookmark",fn:newBookmark},{t:"All Bookmarks",fn:()=>{W4.navTab("headings");}},{t:"Show on Document",on:document.body.classList.contains("bmshow"),fn:()=>{const v=!document.body.classList.contains("bmshow");document.body.classList.toggle("bmshow",v);store.set("bmshow",v);}}];
document.body.classList.toggle("bmshow",store.get("bmshow",true)!==false);
function newBookmark(){if(docMode==="viewing"){viewBlock();return;}ensureFocus();const used=new Set([...page.querySelectorAll(".bm")].map(b=>b.dataset.name));let n=1;while(used.has("Bookmark"+n))n++;const s=getSelection();if(!s.rangeCount||!page.contains(s.anchorNode))return;cp();
  const b=document.createElement("span");b.className="bm";b.contentEditable="false";b.dataset.name="Bookmark"+n;b.title="Bookmark"+n;const r=s.getRangeAt(0).cloneRange();r.collapse(true);r.insertNode(b);afterChange();toast(ZZ(`Inserted Bookmark${n}.`,`已插入 Bookmark${n}。`));try{renderOutline();}catch{}}
W4MENUS.pagenum=()=>{const h=hfNorm();const cnt=/\{pages\}/.test(h.header+h.footer);const pos=(kind,al,n,z)=>({t:ZZ(n,z),ic:`<i class="pnpos ${kind[0]}${al[0]}"></i>`,fn:()=>setPageNumbers(kind,al,cnt?"x of y":undefined)});
  const g=document.createElement("div");g.className="pngrid";
  for(const[k,a,n,z]of[["header","left","Header Left","页眉左侧"],["header","center","Header Center","页眉居中"],["header","right","Header Right","页眉右侧"],["footer","left","Footer Left","页脚左侧"],["footer","center","Footer Center","页脚居中"],["footer","right","Footer Right","页脚右侧"]]){const b=document.createElement("button");b.className="pnb";b.title=ZZ(n,z);b.setAttribute("aria-label",ZZ(n,z));b.innerHTML=`<i class="pnpos ${k[0]}${a[0]}"></i>`;b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);if(docMode==="viewing"){viewBlock();return;}setPageNumbers(k,a,store.get("w4pgCount",false)?"x of y":undefined);};g.append(b);}
  return[{el:g},{sep:1},{t:"Include Page Count",on:store.get("w4pgCount",false),fn:()=>{const v=!store.get("w4pgCount",false);store.set("w4pgCount",v);const hh=hfNorm();const where=/\{page\}/.test(hh.header)?"header":"footer";const al=where==="header"?hh.hAlign:hh.fAlign;if(/\{page\}/.test(hh.header+hh.footer))setPageNumbers(where,al||"center",v?"x of y":undefined);}},
    {t:"Manage Page Number",fn:managePgNum},{t:"Remove Page Numbers",fn:()=>{if(docMode==="viewing"){viewBlock();return;}removePageNumbers();}}];};
function managePgNum(){const h=cur.hf||{};w4dlg(ZZ("Page Number Settings","页码设置"),[{id:"pnFmt",label:ZZ("Number format:","编号格式:"),type:"sel",value:h.pgFmt||"decimal",opts:[["decimal","1, 2, 3, 4..."],["lower-roman","i, ii, iii, iv..."],["upper-roman","I, II, III, IV..."],["lower-alpha","a, b, c, d..."],["upper-alpha","A, B, C, D..."]]},
  {hd:ZZ("Page numbering","页码编号")},{id:"pnMode",type:"radio",value:h.pgStart>0?"start":"continue",opts:[["continue",ZZ("Continue from previous section","续前节")],["start",ZZ("Start at:","起始页码:")]]},{id:"pnStart",label:ZZ("Start at:","起始页码:"),type:"num",value:h.pgStart||1,min:0,max:9999}],o=>{
  w4ai(ZZ(`Set the page number format to ${o.pnFmt}${o.pnMode==="start"?` and start numbering at ${Math.round(o.pnStart)}`:" and continue numbering from the previous section"}. Use edit_document op header_footer with page_format "${o.pnFmt}"${o.pnMode==="start"?` and page_start ${Math.round(o.pnStart)}`:" and page_start 0"}. If the document has no page numbers yet, also add them at the bottom center.`,`将页码格式设为 ${o.pnFmt}${o.pnMode==="start"?`，起始页码 ${Math.round(o.pnStart)}`:"，续前节编号"}。使用 edit_document 的 header_footer，page_format 为 "${o.pnFmt}"${o.pnMode==="start"?`，page_start 为 ${Math.round(o.pnStart)}`:"，page_start 为 0"}。如果文档还没有页码，也在页面底部居中加上页码。`),"Manage Page Number");});}
W4MENUS.symbol=()=>{const S=[["•","Bullet","项目符号"],["€","Euro Sign","欧元符号"],["£","Pound Sign","英镑符号"],["¥","Yen Sign","日元符号"],["©","Copyright Sign","版权符号"],["®","Registered Sign","注册符号"],["™","Trade Mark Sign","商标符号"],["±","Plus-Minus Sign","正负号"],["≠","Not Equal To","不等于"],["≤","Less-Than Or Equal To","小于或等于"],["≥","Greater-Than Or Equal To","大于或等于"],["÷","Division Sign","除号"],["×","Multiplication Sign","乘号"],["∞","Infinity","无穷大"],["µ","Micro Sign","微符号"],["α","Greek Small Letter Alpha","希腊文小写字母 Alpha"],["β","Greek Small Letter Beta","希腊文小写字母 Beta"],["π","Greek Small Letter Pi","希腊文小写字母 Pi"],["Ω","Ohm Sign","欧姆符号"],["∑","N-Ary Summation","N 元求和"],["°","Degree Sign","度数符号"],["Δ","Capital Letter Delta","大写字母 Delta"],["☺","White Smiling Face","白色笑脸"],["♥","Black Heart Suit","黑桃心"],["₹","Indian Rupee Sign","印度卢比符号"]];
  const g=document.createElement("div");g.className="w4sym";for(const[c,n,z]of S){const b=document.createElement("button");b.textContent=c;b.title=ZZ(n,z);b.setAttribute("aria-label",ZZ(n,z));b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);insertSym(c);};g.append(b);}
  return[{el:g},{sep:1},{t:"More Symbols",fn:symbolDialog}];};
W4MENUS.emoji=()=>{const E=["😀","😁","😂","🤣","😃","😄","😅","😆","😉","😊","😋","😎","😍","😘","😗","😙","😚","🙂","🤗","🤔","😐","😑","😶","🙄","😏"];const N=["grinning face","grinning face with smiling eyes","face with tears of joy","rolling on the floor laughing","smiling face with open mouth","smiling face with open mouth & smiling eyes","smiling face with open mouth & cold sweat","smiling face with open mouth & closed eyes","winking face","smiling face with smiling eyes","face savouring delicious food","smiling face with sunglasses","smiling face with heart-eyes","face blowing a kiss","kissing face","kissing face with smiling eyes","kissing face with closed eyes","slightly smiling face","hugging face","thinking face","neutral face","expressionless face","face without mouth","face with rolling eyes","smirking face"];
  const g=document.createElement("div");g.className="w4sym emo";E.forEach((c,i)=>{const b=document.createElement("button");b.textContent=c;b.title=N[i];b.setAttribute("aria-label",N[i]);b.dataset.noI18n="";b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);insertSym(c);};g.append(b);});
  return[{el:g},{sep:1},{t:"More Emojis",fn:()=>{try{emoGrid($("ribbon").querySelector('[data-wm="emoji"]'));}catch{symbolDialog();}}}];};

/* ---------- Layout ---------- */
const inchOr=(v)=>window.__ZH?(v*2.54).toFixed(v*2.54%1?2:0).replace(/\.?0+$/,"")+" 厘米":v+'"';
W4MENUS.margins=()=>{const g=curGeo();const P=[["Normal","常规",72,72,72,72],["Narrow","窄",36,36,36,36],["Moderate","中等",72,72,54,54],["Wide","宽",72,72,144,144],["Office 2003 Default","Office 2003 默认值",72,72,90,90]];
  return[...P.map(([n,z,t,b,l,r])=>({t:ZZ(n,z),on:Math.abs(g.t-t)<1&&Math.abs(g.b-b)<1&&Math.abs(g.l-l)<1&&Math.abs(g.r-r)<1,d:"  "+ZZ("Top: ","上: ")+inchOr(t/72)+"  "+ZZ("Bottom: ","下: ")+inchOr(b/72)+"  "+ZZ("Left: ","左: ")+inchOr(l/72)+"  "+ZZ("Right: ","右: ")+inchOr(r/72),ic:'<i class="mgic"></i>',fn:()=>setPg({t,b,l,r})})),
    {sep:1},{t:"Custom Margins",d:"  "+ZZ("Define custom margins","定义自定义页边距"),fn:customMargins}];};
const U=()=>window.__ZH?{k:2.54,u:"厘米"}:{k:1,u:'"'};
function customMargins(){const g=curGeo(),u=U();const f=v=>+(v/72*u.k).toFixed(2);w4dlg(ZZ("Margins","页边距"),[{id:"mT",label:ZZ("Top:","上:"),type:"num",value:f(g.t),min:0,max:22*u.k,step:.1,unit:u.u},{id:"mB",label:ZZ("Bottom:","下:"),type:"num",value:f(g.b),min:0,max:22*u.k,step:.1,unit:u.u},{id:"mL",label:ZZ("Left:","左:"),type:"num",value:f(g.l),min:0,max:22*u.k,step:.1,unit:u.u},{id:"mR",label:ZZ("Right:","右:"),type:"num",value:f(g.r),min:0,max:22*u.k,step:.1,unit:u.u}],o=>{const p=v=>Math.max(0,v/u.k*72);if(p(o.mL)+p(o.mR)>g.w-72||p(o.mT)+p(o.mB)>g.h-72){toast(ZZ("Those margins leave no room for text.","页边距太大，没有空间放文字了。"));return;}setPg({t:p(o.mT),b:p(o.mB),l:p(o.mL),r:p(o.mR)});});}
W4MENUS.orient=()=>{const g=curGeo();const land=g.w>g.h;return[{t:"Portrait",on:!land,ic:'<i class="orp"></i>',fn:()=>{if(land)setPg({w:g.h,h:g.w});}},{t:"Landscape",on:land,ic:'<i class="orl"></i>',fn:()=>{if(!land)setPg({w:g.h,h:g.w});}}];};
W4MENUS.size=()=>{const g=curGeo();const land=g.w>g.h;const S=[["Letter","信纸",612,792],["Legal","法定尺寸",612,1008],["Executive","行政公文纸",522,756],["A4","A4",595.3,841.9],["A5","A5",419.5,595.3]];
  return[...S.map(([n,z,w,h])=>({t:ZZ(n,z),d:"  "+inchOr(+(w/72).toFixed(3))+" x "+inchOr(+(h/72).toFixed(3)),on:Math.abs(Math.min(g.w,g.h)-w)<2&&Math.abs(Math.max(g.w,g.h)-h)<2,fn:()=>setPg(land?{w:h,h:w}:{w,h})})),{sep:1},{t:"Custom Page Size",d:"  "+ZZ("Define custom page size","定义自定义页面大小"),fn:customSize}];};
function customSize(){const g=curGeo(),u=U();const f=v=>+(v/72*u.k).toFixed(2);w4dlg(ZZ("Paper Size","纸张大小"),[{id:"psW",label:ZZ("Width:","宽度:"),type:"num",value:f(g.w),min:u.k,max:22*u.k,step:.1,unit:u.u},{id:"psH",label:ZZ("Height:","高度:"),type:"num",value:f(g.h),min:u.k,max:22*u.k,step:.1,unit:u.u}],o=>{const w=o.psW/u.k*72,h=o.psH/u.k*72;if(w<g.l+g.r+36||h<g.t+g.b+36){toast(ZZ("That page is smaller than its margins.","纸张比页边距还小。"));return;}setPg({w,h});});}
W4MENUS.columns=()=>{const n=page.querySelector(".cols")?+(page.querySelector(".cols").dataset.cols||2):1;return[["One","一",1],["Two","二",2],["Three","三",3]].map(([t,z,k])=>({t:ZZ(t,z),on:n===k&&!page.querySelector(".cols[data-side]"),ic:`<i class="colic c${k}"></i>`,fn:()=>{if(docMode==="viewing"){viewBlock();return;}setColumns(k);page.querySelectorAll(".cols").forEach(c=>delete c.dataset.side);}})).concat(
  [["Left","左","left"],["Right","右","right"]].map(([t,z,s])=>({t:ZZ(t,z),ic:`<i class="colic c${s}"></i>`,on:!!page.querySelector(`.cols[data-side="${s}"]`),fn:()=>{if(docMode==="viewing"){viewBlock();return;}setColumns(2);const c=[...page.querySelectorAll(".cols")].pop();if(c){c.dataset.side=s;afterChange();}}})),[{sep:1},{t:"More Columns",fn:moreColumns}]);};
function moreColumns(){w4dlg(ZZ("Columns","栏"),[{id:"mcPre",label:ZZ("Presets","预设"),type:"radio",value:"1",opts:[["1",ZZ("One","一")],["2",ZZ("Two","二")],["3",ZZ("Three","三")],["left",ZZ("Left","左")],["right",ZZ("Right","右")]]},{id:"mcN",label:ZZ("Number of columns:","栏数:"),type:"num",value:1,min:1,max:12},
  {hd:ZZ("Width and spacing","宽度和间距")},{id:"mcSp",label:ZZ("Spacing:","间距:"),type:"num",value:window.__ZH?1.27:0.5,min:0,max:5,step:.05,unit:U().u},{id:"mcEq",label:ZZ("Equal column width","栏宽相等"),type:"chk",value:true},{id:"mcLine",label:ZZ("Line between","分隔线"),type:"chk",value:false}],o=>{
  const pre=o.mcPre;const n=pre==="left"||pre==="right"?2:Math.max(+pre||1,Math.round(o.mcN));
  w4ai(ZZ(`Set the text in ${n} column${n>1?"s":""}${pre==="left"||pre==="right"?` with the narrow column on the ${pre}`:""}, spacing ${o.mcSp}${U().u} between columns, ${o.mcEq?"equal widths":"unequal widths"}, ${o.mcLine?"with":"without"} a line between. Use edit_document op columns with count ${n}${pre==="left"||pre==="right"?`, side "${pre}"`:""}, spacing_in ${(o.mcSp/U().k).toFixed(2)}, line_between ${o.mcLine}.`,`把文字设为 ${n} 栏${pre==="left"||pre==="right"?`，窄栏在${pre==="left"?"左":"右"}侧`:""}，栏间距 ${o.mcSp}${U().u}，${o.mcEq?"栏宽相等":"栏宽不等"}，${o.mcLine?"加":"不加"}分隔线。使用 edit_document 的 columns，count 为 ${n}${pre==="left"||pre==="right"?`，side 为 "${pre}"`:""}，spacing_in 为 ${(o.mcSp/U().k).toFixed(2)}，line_between 为 ${o.mcLine}。`),"More Columns");});
  $("dlg").querySelectorAll('input[name="mcPre"]').forEach(r=>r.onchange=()=>{const v=r.value;$("mcN").value=v==="left"||v==="right"?2:v;});}
W4MENUS.breaks=()=>[{t:"Page",d:"  "+ZZ("Mark the point at which one page ends and the next page begins.","标记一页结束与下一页开始的位置。"),ic:ic("pb"),fn:()=>runCmd("pagebreak")},{t:"Column",d:"  "+ZZ("Indicate that the text following the column break will begin in the next column.","指示分栏符后面的文字将从下一栏开始。"),fn:()=>{if(docMode==="viewing"){viewBlock();return;}ensureFocus();cp();document.execCommand("insertHTML",false,'<span class="colbreak" contenteditable="false"></span>');afterChange();}}];
const LN=(m,label)=>()=>w4ai(ZZ(`${label}: use edit_document op line_numbers with mode "${m}".`,`${trUI(label)}：使用 edit_document 的 line_numbers，mode 为 "${m}"。`),label);
W4MENUS.linenum=()=>{const ln=cur.pg&&cur.pg.ln||{};const m=ln.mode||"none";return[{t:"None",on:m==="none",fn:LN("none","Line Numbers: None")},{t:"Continuous",on:m==="continuous",fn:LN("continuous","Line Numbers: Continuous")},{t:"Restart Each Page",on:m==="restart_page",fn:LN("restart_page","Line Numbers: Restart Each Page")},{t:"Restart Each Section",on:m==="restart_section",fn:LN("restart_section","Line Numbers: Restart Each Section")},
  {t:"Suppress for Current Paragraph",on:!!selL()[0]?.dataset.noln,fn:()=>w4ai(ZZ(`Suppress line numbers for the selected paragraph${selL()[0]?.dataset.noln?" (turn the suppression off again)":""}: edit_document op line_numbers with suppress ${!selL()[0]?.dataset.noln} and target "selection".`,`${selL()[0]?.dataset.noln?"取消":""}禁止所选段落的行号：edit_document 的 line_numbers，suppress 为 ${!selL()[0]?.dataset.noln}，target 为 "selection"。`),"Suppress for Current Paragraph")},{sep:1},{t:"Line Numbering Options...",fn:lineNumDlg}];};
function lineNumDlg(){const ln=cur.pg&&cur.pg.ln||{};w4dlg(ZZ("Line Numbers","行号"),[{id:"lnOn",label:ZZ("Add line numbering","添加行号"),type:"chk",value:ln.mode&&ln.mode!=="none"},{id:"lnStart",label:ZZ("Start at:","起始编号:"),type:"num",value:ln.start||1,min:1,max:32767},{id:"lnFrom",label:ZZ("From text:","距正文:"),type:"text",value:ln.from||"Auto"},{id:"lnBy",label:ZZ("Count by:","行号间隔:"),type:"num",value:ln.by||1,min:1,max:100},
  {id:"lnMode",label:ZZ("Numbering:","编号:"),type:"radio",value:ln.mode&&ln.mode!=="none"?ln.mode:"restart_page",opts:[["restart_page",ZZ("Restart each page","每页重新编号")],["restart_section",ZZ("Restart each section","每节重新编号")],["continuous",ZZ("Continuous","连续")]]}],o=>{
  const mode=o.lnOn?o.lnMode:"none";w4ai(ZZ(`Set line numbering: edit_document op line_numbers with mode "${mode}", start ${Math.round(o.lnStart)}, count_by ${Math.round(o.lnBy)}, from_text "${String(o.lnFrom).slice(0,10)}".`,`设置行号：edit_document 的 line_numbers，mode 为 "${mode}"，start 为 ${Math.round(o.lnStart)}，count_by 为 ${Math.round(o.lnBy)}，from_text 为 "${String(o.lnFrom).slice(0,10)}"。`),"Line Numbering Options");});}
const PB=(o,label)=>w4ai(ZZ(`${label}: use edit_document op page_border with ${JSON.stringify(o)}.`,`${trUI(label)}：使用 edit_document 的 page_border，参数 ${JSON.stringify(o)}。`),label);
W4.pgb={weight:1,style:"solid",color:"#000000",apply_to:"whole"};
W4MENUS.pgborders=()=>{const P=W4.pgb;const side=(k,n,z)=>({t:ZZ(n,z),fn:()=>PB({sides:k,weight:P.weight,style:P.style,color:P.color,apply_to:P.apply_to},ZZ("Page Borders: ","页面边框: ")+ZZ(n,z))});
  return[side("all","All Borders","所有框线"),side("bottom","Bottom Border","下框线"),side("top","Top Border","上框线"),side("left","Left Border","左框线"),side("right","Right Border","右框线"),{sep:1},
    {t:"Weight",sub:()=>WEIGHTS.map(w=>({t:w+" pt",on:P.weight===w,ic:`<i class="wln" style="border-top-width:${Math.max(1,w*1.33)}px"></i>`,fn:()=>{P.weight=w;PB({restyle:true,weight:w},ZZ("Page Borders: Weight","页面边框: 粗细"));}}))},
    {t:"Style",sub:()=>[["solid","Solid","实线"],["dashed","Dashed","虚线"],["dotted","Dotted","点线"],["double","Double","双线"]].map(([k,n,z])=>({t:ZZ(n,z),on:P.style===k,ic:`<i class="wln" style="border-top-style:${k};border-top-width:${k==="double"?3:1.5}px"></i>`,fn:()=>{P.style=k;PB({restyle:true,style:k},ZZ("Page Borders: Style","页面边框: 样式"));}}))},
    {t:"Color",sub:()=>[{el:()=>w4colorGrid({auto:true,onPick:h=>{P.color=h||"#000000";PB({restyle:true,color:P.color},ZZ("Page Borders: Color","页面边框: 颜色"));}})}]},
    {t:"Apply to",sub:()=>[["whole","Whole document","整篇文档"],["first","Only first page","仅首页"],["not_first","All except first page","除首页外所有页"]].map(([k,n,z])=>({t:ZZ(n,z),on:P.apply_to===k,fn:()=>{P.apply_to=k;PB({restyle:true,apply_to:k},ZZ("Page Borders: Apply to","页面边框: 应用于"));}}))},
    {sep:1},{t:"Remove Page Border",fn:()=>PB({sides:"none"},ZZ("Remove Page Border","移除页面边框"))}];};
W4MENUS.pagecolor=()=>[{el:()=>w4colorGrid({noColor:true,onPick:h=>{if(docMode==="viewing"){viewBlock();return;}setPageColor(h||"");}})}];

/* ---------- References ---------- */
W4MENUS.citations=()=>[{t:"Insert Citation",fn:()=>w4dlg(ZZ("Insert Citation","插入引文"),[{id:"ciSrc",label:ZZ("Source (author, title, year, URL…)","来源（作者、标题、年份、网址……）"),value:""},{id:"ciStyle",label:ZZ("Style","样式"),type:"sel",value:"APA",opts:[["APA","APA"],["MLA","MLA"],["Chicago","Chicago"],["IEEE","IEEE"],["GB/T 7714","GB/T 7714"]]}],o=>{if(!o.ciSrc.trim()){toast(ZZ("Type the source to cite.","请输入要引用的来源。"));return;}w4ai(ZZ(`Insert an in-text citation in ${o.ciStyle} style at the cursor for this source: ${o.ciSrc}. Keep it in a "Bibliography" list at the end of the document (add the heading if missing). Use edit_document insert; only use details given here, never invent missing ones.`,`在光标处按 ${o.ciStyle} 格式插入这条来源的文中引文：${o.ciSrc}。并把它加入文末“参考文献”列表（没有就新建标题）。使用 edit_document 的 insert；只用这里给出的信息，不要编造缺失项。`),"Insert Citation");})},
  {t:"Bibliography",fn:()=>w4ai(ZZ("Build a Bibliography section at the end of the document from the sources cited or linked in it, formatted consistently (APA unless the document already uses another style). Use edit_document insert. Do not invent sources.","根据文档中引用或链接的来源，在文末生成格式统一的“参考文献”（文档已有其他格式则沿用，否则用 APA）。使用 edit_document 的 insert，不要编造来源。"),"Bibliography")}];
EXTRA_CMDS.w4endnote=()=>{if(docMode==="viewing"){viewBlock();return;}const l=selL()[0];if(!l){toast(ZZ("Put the cursor where the endnote mark goes.","请把光标放在尾注标记的位置。"));return;}
  w4dlg(ZZ("Insert Endnote","插入尾注"),[{id:"enTx",label:ZZ("Endnote text (leave empty and Claude writes it from the context)","尾注文字（留空则由 Claude 根据上下文撰写）"),value:""}],o=>{const t=String(o.enTx||"").trim();
    w4ai(ZZ(`Insert an endnote at the cursor in block ${bid(l)}${t?` with exactly this text: "${t.slice(0,800)}"`:" whose text explains or sources the sentence at the cursor (short, factual; say so if a source is unknown)"}. Use edit_document op footnote with kind "endnote" and id "${bid(l)}".`,`在块 ${bid(l)} 的光标处插入尾注${t?`，内容为：“${t.slice(0,800)}”`:"，内容简短说明或注明光标处句子的出处（不确定出处就直说）"}。使用 edit_document 的 footnote，kind 为 "endnote"，id 为 "${bid(l)}"。`),"Insert Endnote");});};
EXTRA_CMDS.w4showFn=()=>{const v=!document.body.classList.contains("fnshow");document.body.classList.toggle("fnshow",v);try{renderNotes();}catch{}const n=$("notes");if(v&&n&&!n.hidden)n.scrollIntoView({block:"start",behavior:"smooth"});else if(v)toast(ZZ("This document has no footnotes yet.","文档还没有脚注。"));W4.sync();};
EXTRA_CMDS.w4showEn=()=>{const v=!document.body.classList.contains("enshow");document.body.classList.toggle("enshow",v);try{renderNotes();}catch{}const e=document.querySelector("#notes .enhd");if(v&&e)e.scrollIntoView({block:"start",behavior:"smooth"});else if(v)toast(ZZ("This document has no endnotes yet.","文档还没有尾注。"));W4.sync();};
</script>
<script>
"use strict";
/* one command = one undo step (a command that runs several editing steps keeps only the snapshot from before it) */
W4.oneStep=function(fn){const n=undoS.length;let r;try{r=fn();}finally{const fix=()=>{if(undoS.length>n+1)undoS.splice(n+1,undoS.length-n-1);};fix();if(r&&r.then)r.then(fix,fix);}return r;};
{const _rc=runCmd;runCmd=function(c){return W4.oneStep(()=>_rc(c));};}
{const f=EXTRA_CMDS.checklist;EXTRA_CMDS.checklist=function(){return W4.oneStep(()=>{const was=!!curList("UL")?.classList.contains("checklist");const before=new Set(page.querySelectorAll("ul"));f.apply(this,arguments);const u=curList("UL")||[...page.querySelectorAll("ul")].find(x=>!before.has(x));if(!was&&u&&!u.classList.contains("checklist")){u.classList.add("checklist");afterChange();}if(u&&!page.contains(getSelection().anchorNode&&getSelection().anchorNode.nodeType===1&&getSelection().anchorNode!==page?getSelection().anchorNode:null)){const li=u.querySelector("li");if(li)try{placeCaret(li,false);}catch{}}});};}
{const wrap=n=>{const f=window[n];return function(){return W4.oneStep(()=>f.apply(this,arguments));};};w4bullet=wrap("w4bullet");w4number=wrap("w4number");w4multi=wrap("w4multi");}
/* ⌘⇧V / Ctrl+Shift+V: Paste Text Only (Chrome has no default binding for it on the Mac) */
addEventListener("keydown",e=>{const mod=isMac?e.metaKey:e.ctrlKey;if(mod&&e.shiftKey&&!e.altKey&&e.code==="KeyV"&&(document.activeElement===page||page.contains(document.activeElement))){if(docMode==="viewing")return;e.preventDefault();e.stopImmediatePropagation();w4paste("text");}},true);
</script>
