<script>
"use strict";
/* ============ Word AI Alt layer 4 (c): Review, View, contextual tabs (Table Design, Table Layout, Header & Footer,
   Picture), status bar and toggle states ============ */

/* ---------- Review ---------- */
W4MENUS.editorMenu=()=>[{t:"Hide Suggestions",on:document.body.classList.contains("edhide"),fn:()=>W4.hideSug()},{t:"Editor",fn:()=>EXTRA_CMDS.w4editor()},{t:"Editor Settings",fn:()=>W4.editorSettings()},{t:"AutoCorrect Options",fn:()=>W4.autoCorrectDlg()},{t:"Personal Dictionary",fn:()=>W4.dictDlg()},{t:"Set Proofing Language",fn:()=>W4.langDlg()}];
W4MENUS.spellMenu=()=>[{t:"Hide Suggestions",on:document.body.classList.contains("edhide"),fn:()=>W4.hideSug()}];
W4MENUS.wcMenu=()=>[{t:"Word Count",fn:()=>wordCountDialog()},{t:"Show Word Count",on:store.get("w4showWc",true)!==false,fn:()=>{const v=store.get("w4showWc",true)===false;store.set("w4showWc",v);$("wc").hidden=!v;}}];
$("wc").hidden=store.get("w4showWc",true)===false;
W4MENUS.translate=()=>[{t:"Translate Selection",fn:()=>W4.transPane("sel")},{t:"Translate Document",fn:()=>W4.transPane("doc")},{t:"Translator Preferences",fn:()=>W4.transPrefs()}];
EXTRA_CMDS.w4translate=()=>{const s=getSelection();W4.transPane(s.rangeCount&&!s.isCollapsed&&page.contains(s.anchorNode)?"sel":"doc");};
W4MENUS.cmtdel=()=>[{t:"Delete",fn:()=>delCurComment()},{t:"Delete All Comments in Document",fn:()=>delAllComments()}];
EXTRA_CMDS.w4delComment=()=>delCurComment();
EXTRA_CMDS.w4showComments=()=>{if(!$("panel").hidden&&!$("pReview").hidden){$("panel").hidden=true;store.set("panel",false);}else openPanelTab("review");W4.sync();};
W4MENUS.markup=()=>{const m=document.body.dataset.markup||"all";return[{t:"Simple Markup",on:m==="simple",fn:()=>setMarkup("simple")},{t:"All Markup",on:m!=="simple"&&m!=="none",fn:()=>setMarkup("all")}];};
function comboBtn(id,icId,label){const b=$(id);if(!b)return;const ic=$(icId)?.innerHTML||"";if(!b.querySelector(".lb")||!b.querySelector("svg"))b.innerHTML=ic+'<span class="lb"></span><span class="chev">▾</span>';b.querySelector(".lb").textContent=trUI(label);}
setMarkup=function(m){m=m==="simple"||m==="none"?"simple":"all";document.body.dataset.markup=m;comboBtn("markupBtn","markupIc",m==="simple"?"Simple Markup":"All Markup");};
W4MENUS.track=()=>[{t:"Off",on:!tracking,fn:()=>{if(tracking)toggleTrack();W4.sync();}},{t:"Just Mine",on:tracking,fn:()=>{if(!tracking)toggleTrack();W4.sync();}}];
W4MENUS.accept=()=>[{t:"Accept and Move to Next",fn:()=>resolveNav(true)},{t:"Accept All Changes",fn:()=>resolveAll(true)}];
W4MENUS.reject=()=>[{t:"Reject and Move to Next",fn:()=>resolveNav(false)},{t:"Reject All Changes",fn:()=>resolveAll(false)}];
EXTRA_CMDS.w4acceptNext=()=>resolveNav(true);EXTRA_CMDS.w4rejectNext=()=>resolveNav(false);

/* ---------- View ---------- */
W4MENUS.zoom=()=>[50,75,90,100,120,150,175,200].map(p=>({t:p+"%",on:Math.round(curZoomPct())===p,fn:()=>setZoom(p)})).concat([{t:"Fit",fn:()=>EXTRA_CMDS.zoomFit()}]);
function curZoomPct(){const v=$("zoomSel").value;return v==="fit"?Math.round(parseFloat(sheet.style.zoom||1)*100):Math.round(parseFloat(v)*100);}
EXTRA_CMDS.w4nav=()=>{if($("side").hidden)W4.navTab("headings");else{$("side").hidden=true;store.set("side",false);}W4.sync();};
// zoom dialog from the status bar (Zoom to: Page Width / 200 / 150 / 125 / 100 / 75 / 50%)
function zoomToDlg(){const cz=curZoomPct();const opts=[["fit",ZZ("Page Width","页宽")],["200","200%"],["150","150%"],["125","125%"],["100","100%"],["75","75%"],["50","50%"]];
  w4dlg(ZZ("Zoom to","缩放"),[{id:"zt",type:"radio",value:opts.some(o=>o[0]===String(cz))?String(cz):"100",opts},{id:"ztPct",label:ZZ("Percent:","百分比:"),type:"num",value:cz,min:10,max:500,unit:"%"}],o=>{if(o.zt==="fit")EXTRA_CMDS.zoomFit();else setZoom(o.ztPct&&String(o.ztPct)!==String(cz)&&String(o.ztPct)!==o.zt?o.ztPct:+o.zt);});
  $("dlg").querySelectorAll('input[name="zt"]').forEach(r=>r.onchange=()=>{if(r.value!=="fit")$("ztPct").value=r.value;});}
$("zPct").onclick=e=>{e.stopImmediatePropagation();zoomToDlg();};
{const z=$("zPct");const c=z.cloneNode(true);z.replaceWith(c);c.onclick=zoomToDlg;}
{const old=setZoom;setZoom=function(p){p=Math.max(10,Math.min(500,Math.round(p)));const v=String(p/100);const sel=$("zoomSel");if(![...sel.options].some(o=>o.value===v)){const o=document.createElement("option");o.value=v;o.textContent=p+"%";sel.append(o);}sel.value=v;store.set("zoom",v);applyZoom(v);try{syncZoomUi();}catch{}W4.sync();};}

/* ---------- contextual tabs ---------- */
const CTX=[["tdesign","Table Design","表设计"],["tlayout","Table Layout","表格布局"],["hftab","Header & Footer","页眉和页脚"],["picture","Picture","图片"]];
{const rtl=document.querySelector(".rtabs .rtl");for(const[k,n]of CTX){const b=document.createElement("button");b.dataset.rt=k;b.className="ctxtab";b.hidden=true;b.textContent=n;b.setAttribute("role","tab");rtl.append(b);
  b.addEventListener("click",()=>{document.querySelectorAll("[data-rt]").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll("[data-rg]").forEach(g=>g.hidden=g.dataset.rg!==k);});}}
let W4ctx={table:false,hf:false,pic:false};
function selImgEl(){try{return typeof selImg!=="undefined"&&selImg&&page.contains(selImg)?selImg:null;}catch{return null;}}
function w4ctxSync(){const inT=!!(curCell()&&page.contains(curCell()));const hf=document.body.classList.contains("hfedit");const pic=!!selImgEl();
  const want={tdesign:inT,tlayout:inT,hftab:hf,picture:pic};
  for(const[k]of CTX){const b=document.querySelector(`.rtabs [data-rt="${k}"]`);if(!b)continue;const was=!b.hidden;b.hidden=!want[k];
    if(!want[k]&&b.classList.contains("on")){b.classList.remove("on");document.querySelector('[data-rt="home"]').click();}}
  // Word switches to Picture / Header & Footer when they appear
  if(pic&&!W4ctx.pic)document.querySelector('.rtabs [data-rt="picture"]').click();
  if(hf&&!W4ctx.hf)document.querySelector('.rtabs [data-rt="hftab"]').click();
  W4ctx={table:inT,hf,pic};if(inT)w4tableSync();if(pic)w4picSync();}
document.addEventListener("selectionchange",()=>{clearTimeout(W4.ctxT);W4.ctxT=setTimeout(w4ctxSync,60);});
page.addEventListener("click",()=>setTimeout(w4ctxSync,30));

/* ---------- Table Design ---------- */
const TSTY={
  "grid-light":{b:"1px solid #BFBFBF"},"plain1":{b:"1px solid #BFBFBF",band:"#F2F2F2",hb:true},"plain2":{bh:"1px solid #7F7F7F",hb:true,hbot:"1px solid #7F7F7F"},"plain3":{band:"#F2F2F2",caps:true,hbot:"1px solid #7F7F7F"},
  "plain4":{band:"#F2F2F2",hb:true},"plain5":{band:"#F2F2F2",ital:true,hbot:"1px solid #7F7F7F"},"grid":{b:"1px solid #000000"}};
for(let i=1;i<=7;i++){const a="#156082";TSTY["gridt"+i]={b:i===1?"1px solid #8DD2EF":"1px solid "+(i>=5?"#FFFFFF":"#8DD2EF"),hb:true,hbg:i>=4?a:null,hfg:i>=4?"#FFFFFF":null,band:i===5?"#C1E4F5":i>=2?"#E8F4FB":null,hbot:i<4?"2px solid #4AA6CF":null,full:i===5?"#C1E4F5":null};
  TSTY["listt"+i]={bh:i===2?"1px solid #4AA6CF":null,hb:true,hbg:i===3||i===4?a:null,hfg:i===3||i===4?"#FFFFFF":null,band:i>=2?"#E8F4FB":null,hbot:"1px solid "+a,full:i===5?a:null,ffg:i===5?"#FFFFFF":null};}
const TSNAMES=[["grid-light","Table Grid Light","网格型浅色"],["plain1","Plain Table 1","无格式表格 1"],["plain2","Plain Table 2","无格式表格 2"],["plain3","Plain Table 3","无格式表格 3"],["plain4","Plain Table 4","无格式表格 4"],["plain5","Plain Table 5","无格式表格 5"],["grid","Table Grid","网格型"],
  ...[1,2,3,4,5,6,7].map(i=>["gridt"+i,`Grid Table ${i}${i===1?" Light":i===5?" Dark":i>=6?" Colorful":""} - Accent 1`,`网格表 ${i}${i===1?" 浅色":i===5?" 深色":i>=6?" 彩色":""} - 着色 1`]),
  ...[1,2,3,4,5,6,7].map(i=>["listt"+i,`List Table ${i}${i===1?" Light":i===5?" Dark":i>=6?" Colorful":""} - Accent 1`,`清单表 ${i}${i===1?" 浅色":i===5?" 深色":i>=6?" 彩色":""} - 着色 1`])];
function curTable(){const c=curCell();return c?c.closest("table"):null;}
function tblOpts(t){const d=t.dataset;const g=(k,def)=>d["o"+k]==null?def:d["o"+k]==="1";return{header:g("header",!!t.querySelector("th")),total:g("total",false),banded:g("banded",true),first:g("first",true),last:g("last",false),bandedc:g("bandedc",false)};}
function applyTStyle(t,key,acc){const S=TSTY[key];if(!S)return;const o=tblOpts(t);const rows=[...t.rows];const accent=acc||t.dataset.tacc||"#156082";const re=h=>h&&acc?h.replace(/#156082|#4AA6CF/gi,accent):h;
  t.dataset.tstyle=key;
  rows.forEach((r,ri)=>{const isH=o.header&&ri===0,isT=o.total&&ri===rows.length-1&&rows.length>1;[...r.cells].forEach((c,ci)=>{const st=c.style;st.border="";st.borderTop=st.borderBottom=st.borderLeft=st.borderRight="";st.backgroundColor="";st.color="";st.fontWeight="";st.fontStyle="";st.textTransform="";
    if(S.b)st.border=re(S.b);if(S.bh){st.borderTop=re(S.bh);st.borderBottom=re(S.bh);}
    const band=S.band&&(o.banded&&!isH&&((ri-(o.header?1:0))%2===0))||(S.band&&o.bandedc&&ci%2===0&&!isH);if(band)st.backgroundColor=re(S.band);
    if(S.full&&!isH&&!band)st.backgroundColor=re(S.full);if(S.ffg&&!isH)st.color=S.ffg;
    if(isH){if(S.hb)st.fontWeight="bold";if(S.hbg)st.backgroundColor=re(S.hbg);if(S.hfg)st.color=S.hfg;if(S.hbot)st.borderBottom=re(S.hbot);if(S.caps)st.textTransform="uppercase";}
    if(isT){st.fontWeight="bold";st.borderTop=re(S.hbot||"1px solid #7F7F7F");}
    if((o.first&&ci===0||o.last&&ci===r.cells.length-1)&&!isH){st.fontWeight="bold";if(S.ital)st.fontStyle="italic";}});});}
function w4tstyle(key){const t=curTable();if(!t){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}if(docMode==="viewing"){viewBlock();return;}cp();applyTStyle(t,key);afterChange();w4tableSync();}
document.querySelectorAll("#tsGal [data-ts]").forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>w4tstyle(b.dataset.ts);});
W4MENUS.tstyles=()=>{const t=curTable();const curK=t?.dataset.tstyle;const mk=(arr,hd)=>{const w=document.createElement("div");w.className="w4lib";const h=document.createElement("div");h.className="hd";h.textContent=trUI(hd);const g=document.createElement("div");g.className="tsg";
    for(const[k,n,z]of arr){const b=document.createElement("button");b.className="tsb"+(k===curK?" on":"");b.title=ZZ(n,z);b.setAttribute("aria-label",ZZ(n,z));b.innerHTML=`<i class="tsp ts-${k}">${"<b></b>".repeat(9)}</i>`;b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);w4tstyle(k);};g.append(b);}w.append(h,g);return w;};
  return[{el:()=>mk(TSNAMES.slice(0,7),"Plain Tables")},{el:()=>mk(TSNAMES.slice(7,14),"Grid Tables")},{el:()=>mk(TSNAMES.slice(14),"List Tables")},{sep:1},{t:"Clear Table Style",fn:()=>{const t2=curTable();if(!t2)return;cp();delete t2.dataset.tstyle;t2.querySelectorAll("td,th").forEach(c=>{c.style.border="";c.style.backgroundColor="";c.style.color="";c.style.fontWeight="";c.style.fontStyle="";c.style.textTransform="";});afterChange();}}];};
W4MENUS.tcolor=()=>{const A=[["Black, Text 1","黑色、文本 1","#000000"],["Dark Blue, Accent 1","深蓝、着色 1","#156082"],["Orange, Accent 2","橙色、着色 2","#E97132"],["Dark Green, Accent 3","深绿、着色 3","#196B24"],["Turquoise, Accent 4","青绿、着色 4","#0F9ED5"],["Pink, Accent 5","粉色、着色 5","#A02B93"],["Green, Accent 6","绿色、着色 6","#4EA72E"]];
  const g=document.createElement("div");g.className="w4grid std";for(const[n,z,h]of A){const b=document.createElement("button");b.className="sw";b.style.background=h;b.title=ZZ(n,z);b.setAttribute("aria-label",ZZ(n,z));b.onmousedown=e=>e.preventDefault();b.onclick=()=>{w4close(0);const t=curTable();if(!t)return;cp();t.dataset.tacc=h;applyTStyle(t,t.dataset.tstyle||"gridt4",h);afterChange();};g.append(b);}
  const w=document.createElement("div");w.className="w4color";w.append(g);return[{el:w}];};
document.querySelectorAll("[data-tso]").forEach(cb=>{cb.onchange=()=>{const t=curTable();if(!t){cb.checked=!cb.checked;return;}const k=cb.dataset.tso;const on=cb.checked;cb.checked=!on;/* the change is made by Claude */
  const lab={header:"Header Row",total:"Total Row",banded:"Banded Rows",first:"First Column",last:"Last Column",bandedc:"Banded Columns"}[k];
  w4ai(ZZ(`Turn ${on?"on":"off"} "${lab}" for the table at the cursor (${bid(t,"t")}): use edit_document op edit_table with table "${bid(t,"t")}", action "style_options" and ${({header:"header_row",total:"total_row",banded:"banded_rows",first:"first_column",last:"last_column",bandedc:"banded_columns"})[k]} ${on}.`,`为光标所在表格（${bid(t,"t")}）${on?"打开":"关闭"}“${trUI(lab)}”：使用 edit_document 的 edit_table，table 为 "${bid(t,"t")}"，action 为 "style_options"，${({header:"header_row",total:"total_row",banded:"banded_rows",first:"first_column",last:"last_column",bandedc:"banded_columns"})[k]} 为 ${on}。`),lab);};});
W4.tb={w:1.5,style:"solid",color:"#000000"};
function selCells(){const c=curCell();if(!c)return[];const s=getSelection();const t=c.closest("table");const all=[...t.querySelectorAll("td,th")];const inSel=s.rangeCount&&!s.isCollapsed?all.filter(x=>s.containsNode(x,true)):[];const pick=W4.cellSel&&W4.cellSel.length&&W4.cellSel[0].closest("table")===t?W4.cellSel:inSel.length?inSel:[c];return pick.filter(x=>page.contains(x));}
function cellGrid(cells){const t=cells[0].closest("table");const rows=[...t.rows];const pos=new Map();cells.forEach(c=>pos.set(c,[rows.indexOf(c.parentElement),[...c.parentElement.cells].indexOf(c)]));const rs=[...pos.values()].map(p=>p[0]),cs=[...pos.values()].map(p=>p[1]);return{pos,r0:Math.min(...rs),r1:Math.max(...rs),c0:Math.min(...cs),c1:Math.max(...cs)};}
function w4cellBorder(kind){const cells=selCells();if(!cells.length){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}if(docMode==="viewing"){viewBlock();return;}cp();const B=W4.tb;const px=Math.max(1,B.w*96/72);const line=`${B.style==="double"?Math.max(3,px*3):px}px ${B.style} ${B.color}`;const G=cellGrid(cells);
  for(const c of cells){const[r,ci]=G.pos.get(c);const st=c.style;const S=(side,on)=>{st["border"+side]=on?line:(on===false?"none":st["border"+side]);};
    if(kind==="none"){S("Top",false);S("Bottom",false);S("Left",false);S("Right",false);}
    if(kind==="all"){["Top","Bottom","Left","Right"].forEach(x=>S(x,true));}
    if(kind==="outside"||kind==="top")if(r===G.r0)S("Top",true);if(kind==="outside"||kind==="bottom")if(r===G.r1)S("Bottom",true);
    if(kind==="outside"||kind==="left")if(ci===G.c0)S("Left",true);if(kind==="outside"||kind==="right")if(ci===G.c1)S("Right",true);
    if(kind==="inside"||kind==="insideH"){if(r<G.r1)S("Bottom",true);if(r>G.r0)S("Top",true);}if(kind==="inside"||kind==="insideV"){if(ci<G.c1)S("Right",true);if(ci>G.c0)S("Left",true);}
    if(kind==="restyle")["Top","Bottom","Left","Right"].forEach(x=>{if(st["border"+x]&&st["border"+x]!=="none")S(x,true);});}
  afterChange();}
W4MENUS.tborders=()=>{const s=bsub(w4cellBorder,W4.tb);return[...[["all","All Borders","所有框线"],["bottom","Bottom Border","下框线"],["top","Top Border","上框线"],["left","Left Border","左框线"],["right","Right Border","右框线"],["outside","Outside Borders","外侧框线"],["inside","Inside Borders","内部框线"],["insideH","Inside Horizontal Border","内部横框线"],["insideV","Inside Vertical Border","内部竖框线"],["none","No Border","无框线"]].map(([k,n,z])=>({t:ZZ(n,z),fn:()=>w4cellBorder(k)})),{sep:1},
  {t:"Weight",d:" "+W4.tb.w+" pt",sub:s.weight},{t:"Style",d:" "+trUI({solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"}[W4.tb.style]),sub:s.style},{t:"Color",sub:s.color}];};
W4.cs="#DFE6F7";
function w4cellShade(h){const cells=selCells();if(!cells.length){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}if(docMode==="viewing"){viewBlock();return;}cp();for(const c of cells)c.style.backgroundColor=h||"";afterChange();}
$("csApply").onclick=()=>w4cellShade(W4.cs);
W4MENUS.cshade=()=>[{el:()=>w4colorGrid({noColor:true,onPick:h=>{if(h){W4.cs=h;setSwatch("csApply",h);}w4cellShade(h);}})}];

/* ---------- Table Layout ---------- */
function selectCells(cs){W4.cellSel=cs;page.querySelectorAll(".cellsel").forEach(x=>x.classList.remove("cellsel"));cs.forEach(c=>c.classList.add("cellsel"));const r=document.createRange();r.setStart(cs[0],0);r.setEnd(cs[cs.length-1],cs[cs.length-1].childNodes.length);const s=getSelection();s.removeAllRanges();s.addRange(r);}
document.addEventListener("selectionchange",()=>{if(W4.cellSel&&!W4.keepSel){const c=curCell();if(!c||!W4.cellSel.includes(c)){W4.cellSel=null;page.querySelectorAll(".cellsel").forEach(x=>x.classList.remove("cellsel"));}}});
W4MENUS.tselect=()=>{const need=()=>{const c=curCell();if(!c){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));}return c;};
  return[{t:"Select Table",fn:()=>{const c=need();if(!c)return;selectCells([...c.closest("table").querySelectorAll("td,th")]);}},{t:"Select Column",fn:()=>{const c=need();if(!c)return;const i=[...c.parentElement.cells].indexOf(c);selectCells([...c.closest("table").rows].map(r=>r.cells[Math.min(i,r.cells.length-1)]).filter(Boolean));}},
    {t:"Select Row",fn:()=>{const c=need();if(!c)return;selectCells([...c.parentElement.cells]);}},{t:"Select Cell",fn:()=>{const c=need();if(!c)return;selectCells([c]);}}];};
W4MENUS.tdelete=()=>[{t:"Delete Table",fn:()=>tableOp("delTable")},{t:"Delete Column",fn:()=>tableOp("delCol")},{t:"Delete Row",fn:()=>tableOp("delRow")},{t:"Delete Cells",fn:deleteCellsDlg}];
function deleteCellsDlg(){if(!curCell()){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}w4dlg(ZZ("Delete Cells","删除单元格"),[{id:"dcK",type:"radio",value:"left",opts:[["left",ZZ("Shift cells left","右侧单元格左移")],["up",ZZ("Shift cells up","下方单元格上移")],["row",ZZ("Delete entire row","删除整行")],["col",ZZ("Delete entire column","删除整列")]]}],o=>{
  if(o.dcK==="row")return tableOp("delRow");if(o.dcK==="col")return tableOp("delCol");const cells=selCells();if(!cells.length)return;cp();
  if(o.dcK==="left"){for(const c of cells){const tr=c.parentElement;c.remove();const d=document.createElement("td");d.innerHTML="<br>";tr.append(d);}}
  else{const t=cells[0].closest("table");const rows=[...t.rows];for(const c of cells){const ci=[...c.parentElement.cells].indexOf(c);let ri=rows.indexOf(c.parentElement);for(;ri<rows.length-1;ri++){const a=rows[ri].cells[ci],b=rows[ri+1].cells[ci];if(a&&b)a.innerHTML=b.innerHTML;}const last=rows[rows.length-1].cells[ci];if(last)last.innerHTML="<br>";}}
  afterChange();});}
W4MENUS.tinsert=()=>[{t:"Insert Row Above",fn:()=>tableOp("rowAbove")},{t:"Insert Row Below",fn:()=>tableOp("rowBelow")},{t:"Insert Column Left",fn:()=>tableOp("colLeft")},{t:"Insert Column Right",fn:()=>tableOp("colRight")}];
EXTRA_CMDS.w4merge=()=>{const cells=selCells();if(cells.length<2){toast(ZZ("Select two or more cells to merge (Table Layout › Select, or drag across cells).","请选择两个或更多单元格再合并（表格布局 › 选择，或拖选单元格）。"));return;}if(docMode==="viewing"){viewBlock();return;}
  const G=cellGrid(cells);const t=cells[0].closest("table");const rows=[...t.rows];cp();const first=rows[G.r0].cells[G.c0];const txt=[];
  for(let r=G.r0;r<=G.r1;r++)for(let c=G.c1;c>=G.c0;c--){const x=rows[r].cells[c];if(!x||x===first)continue;if(x.textContent.trim())txt.unshift(x.innerHTML);x.remove();}
  if(txt.length){if(!first.textContent.trim())first.innerHTML="";for(const h of txt)first.insertAdjacentHTML("beforeend","<br>"+h);}
  first.colSpan=G.c1-G.c0+1;first.rowSpan=G.r1-G.r0+1;W4.cellSel=null;afterChange();};
EXTRA_CMDS.w4split=()=>{const c=curCell();if(!c){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}
  if((c.colSpan||1)>1||(c.rowSpan||1)>1)return tableOp("split");
  w4dlg(ZZ("Split Cells","拆分单元格"),[{id:"scC",label:ZZ("Number of columns:","列数:"),type:"num",value:2,min:1,max:20},{id:"scR",label:ZZ("Number of rows:","行数:"),type:"num",value:1,min:1,max:20}],o=>{const nc=Math.round(o.scC),nr=Math.round(o.scR);if(nc<=1&&nr<=1)return;cp();const tr=c.parentElement,t=c.closest("table");
    for(let k=1;k<nc;k++){const d=document.createElement(c.tagName);d.innerHTML="<br>";c.after(d);for(const r of t.rows){if(r===tr)continue;const ci=[...tr.cells].indexOf(c);const x=r.cells[ci];if(x)x.colSpan=(x.colSpan||1)+1;}}
    for(let k=1;k<nr;k++){const n=document.createElement("tr");for(const x of tr.cells){const d=document.createElement("td");d.innerHTML="<br>";n.append(d);}tr.after(n);}
    afterChange();});};
const TAI=(act,label)=>()=>{const t=curTable();if(!t){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}w4ai(ZZ(`${label} for the table at the cursor: use edit_document op edit_table with table "${bid(t,"t")}" and action "${act}".`,`对光标所在表格执行“${trUI(label)}”：使用 edit_document 的 edit_table，table 为 "${bid(t,"t")}"，action 为 "${act}"。`),label);};
EXTRA_CMDS.w4distRows=TAI("distribute_rows","Distribute Rows");EXTRA_CMDS.w4distCols=TAI("distribute_columns","Distribute Columns");
EXTRA_CMDS.w4pinRows=()=>{const t=curTable();const c=curCell();if(!t)return TAI("pin_rows","Pin Rows")();const ri=[...t.rows].indexOf(c.parentElement)+1;w4ai(ZZ(`Pin Rows for the table at the cursor: repeat rows 1 to ${ri} at the top of each page. Use edit_document op edit_table with table "${bid(t,"t")}", action "pin_rows" and index ${ri}.`,`固定光标所在表格的第 1 到 ${ri} 行（在每页顶部重复）：使用 edit_document 的 edit_table，table 为 "${bid(t,"t")}"，action 为 "pin_rows"，index 为 ${ri}。`),"Pin Rows");};
EXTRA_CMDS.w4unpinRows=TAI("unpin_rows","Unpin Rows");
EXTRA_CMDS.w4tableAlt=()=>{const t=curTable();if(!t){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}
  w4dlg(ZZ("Alt Text","替换文字"),[{id:"taT",label:ZZ("Title","标题"),value:t.dataset.altTitle||""},{id:"taD",label:ZZ("Description (leave empty and Claude writes it from the table)","说明（留空则由 Claude 根据表格内容撰写）"),value:t.getAttribute("aria-label")||""}],o=>{
    w4ai(ZZ(`Set the alt text of table "${bid(t,"t")}": ${o.taD.trim()?`title "${o.taT.slice(0,120)}", description "${o.taD.slice(0,500)}"`:`write a one- or two-sentence description of what the table shows${o.taT.trim()?` (title "${o.taT.slice(0,120)}")`:""}`}. Use edit_document op edit_table with action "alt_text", "title" and "text".`,`设置表格 "${bid(t,"t")}" 的替换文字：${o.taD.trim()?`标题“${o.taT.slice(0,120)}”，说明“${o.taD.slice(0,500)}”`:`用一两句话描述表格展示的内容${o.taT.trim()?`（标题“${o.taT.slice(0,120)}”）`:""}`}。使用 edit_document 的 edit_table，action 为 "alt_text"，带 "title" 和 "text"。`),"Edit Table Alt Text");});};
function w4sortTable(desc){const t=curTable();if(!t)return EXTRA_CMDS.sortParas?.(desc);const c=curCell();const ci=[...c.parentElement.cells].indexOf(c);const rows=[...t.rows];const head=tblOpts(t).header&&rows[0]?.querySelector("th")?1:0;const body=rows.slice(head);if(body.some(r=>[...r.cells].some(x=>(x.rowSpan||1)>1))){toast(ZZ("Tables with vertically merged cells can't be sorted.","含纵向合并单元格的表格无法排序。"));return;}cp();
  const key=r=>(r.cells[ci]?.textContent||"").trim();const num=body.every(r=>!key(r)||isFinite(parseFloat(key(r).replace(/[,%$¥€£]/g,""))));
  body.sort((a,b)=>{const x=key(a),y=key(b);const r=num?(parseFloat(x.replace(/[,%$¥€£]/g,""))||0)-(parseFloat(y.replace(/[,%$¥€£]/g,""))||0):x.localeCompare(y,undefined,{numeric:true,sensitivity:"base"});return desc?-r:r;});const tb=rows[head]?.parentElement||t.tBodies[0];body.forEach(r=>tb.append(r));afterChange();}
EXTRA_CMDS.w4sortAsc=()=>w4sortTable(false);EXTRA_CMDS.w4sortDesc=()=>w4sortTable(true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-w4al]");if(!b)return;e.preventDefault();const cells=selCells();if(!cells.length){toast(ZZ("Put the cursor in a table first.","请先把光标放在表格中。"));return;}if(docMode==="viewing"){viewBlock();return;}const k=b.dataset.w4al;cp();for(const c of cells){c.style.verticalAlign={t:"top",c:"middle",b:"bottom"}[k[0]];c.style.textAlign={l:"left",c:"center",r:"right"}[k[1]];}afterChange();w4tableSync();},true);
document.addEventListener("mousedown",e=>{if(e.target.closest("[data-w4al]"))e.preventDefault();},true);
function w4tableSync(){const c=curCell();if(!c)return;const t=c.closest("table");const o=tblOpts(t);document.querySelectorAll("[data-tso]").forEach(cb=>cb.checked=!!o[cb.dataset.tso]);
  document.querySelectorAll("#tsGal [data-ts]").forEach(b=>b.classList.toggle("on",b.dataset.ts===t.dataset.tstyle));
  const cs=getComputedStyle(c);const va=cs.verticalAlign==="top"?"t":cs.verticalAlign==="bottom"?"b":"c";const ha=/right|end/.test(cs.textAlign)?"r":cs.textAlign==="center"?"c":"l";document.querySelectorAll("[data-w4al]").forEach(b=>{const on=b.dataset.w4al===va+ha;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);});
  if(document.activeElement!==$("cellH"))$("cellH").value=(c.parentElement.offsetHeight/96*(window.__ZH?2.54:1)).toFixed(2);if(document.activeElement!==$("cellW"))$("cellW").value=(c.offsetWidth/96*(window.__ZH?2.54:1)).toFixed(2);}
$("cellH").onchange=e=>{const c=curCell();if(!c)return;const v=parseFloat(e.target.value)/(window.__ZH?2.54:1);if(!(v>0))return;cp();c.parentElement.style.height=(v*72).toFixed(1)+"pt";afterChange();};
$("cellW").onchange=e=>{const c=curCell();if(!c)return;const v=parseFloat(e.target.value)/(window.__ZH?2.54:1);if(!(v>0))return;cp();const t=c.closest("table");const ci=[...c.parentElement.cells].indexOf(c);for(const r of t.rows){const x=r.cells[ci];if(x)x.style.width=(v*72).toFixed(1)+"pt";}afterChange();};
for(const id of["cellH","cellW"])$(id).addEventListener("mousedown",e=>{W4.keepSel=true;setTimeout(()=>W4.keepSel=false,50);});

/* ---------- Header & Footer editing mode ---------- */
const hfBar=document.createElement("div");hfBar.id="hfEdit";hfBar.hidden=true;hfBar.innerHTML=`<div class="hfe-row" data-k="h"><span class="hfe-l"></span><div class="hfe-in" contenteditable="true" spellcheck="true" data-no-i18n></div><span class="hfe-al" role="group"></span></div><div class="hfe-mid"></div><div class="hfe-row" data-k="f"><span class="hfe-l"></span><div class="hfe-in" contenteditable="true" spellcheck="true" data-no-i18n></div><span class="hfe-al" role="group"></span></div>`;
$("canvas").prepend(hfBar);
W4.hfView="";// "", "first", "even"
const hfKeys=()=>W4.hfView==="first"?["firstHeader","firstFooter"]:W4.hfView==="even"?["evenHeader","evenFooter"]:["header","footer"];
const hfLabel=k=>({header:ZZ("Header","页眉"),footer:ZZ("Footer","页脚"),firstHeader:ZZ("First Page Header","首页页眉"),firstFooter:ZZ("First Page Footer","首页页脚"),evenHeader:ZZ("Even Page Header","偶数页页眉"),evenFooter:ZZ("Even Page Footer","偶数页页脚")})[k];
function hfRender(){const h=hfNorm();const[hk,fk]=hfKeys();const rows=hfBar.querySelectorAll(".hfe-row");[[rows[0],hk,"hAlign"],[rows[1],fk,"fAlign"]].forEach(([r,k,ak])=>{r.dataset.key=k;r.querySelector(".hfe-l").textContent=hfLabel(k)+(W4.hfView===""&&(h.diffFirst||h.diffOddEven)?ZZ(h.diffOddEven?" (odd pages)":" (other pages)",h.diffOddEven?"（奇数页）":"（其他页）"):"");const i=r.querySelector(".hfe-in");if(document.activeElement!==i)i.textContent=(h[k]||"").replace(/\{page\}/g,"[#]").replace(/\{pages\}/g,"[##]");i.style.textAlign=h[ak]||"left";
    const al=r.querySelector(".hfe-al");al.replaceChildren();for(const[a,n,z]of[["left","Align Left","左对齐"],["center","Align Center","居中对齐"],["right","Align Right","右对齐"]]){const b=document.createElement("button");b.className="ic"+(h[ak]===a?" on":"");b.title=ZZ(n,z);b.innerHTML=svgI(a==="left"?"al":a==="center"?"ac":"ar");b.onmousedown=e=>e.preventDefault();b.onclick=()=>{cp();const H={...hfNorm()};H[ak]=a;cur.hf=H;markDirty();schedulePg();try{renderWebHf();}catch{}hfRender();};al.append(b);}});
  hfBar.querySelector(".hfe-mid").textContent=ZZ("Type in the header and footer. [#] is the page number, [##] the page count. The document text is below.","在页眉和页脚中输入。[#] 是页码，[##] 是总页数。正文在下方。");
  $("hfDiffFirst").checked=!!h.diffFirst;$("hfDiffOdd").checked=!!h.diffOddEven;}
function svgI(n){const b=document.querySelector(`#ribbon [data-cmd="justify${n==="al"?"Left":n==="ac"?"Center":"Right"}"] svg`);return b?b.outerHTML:"";}
hfBar.addEventListener("input",e=>{const i=e.target.closest(".hfe-in");if(!i)return;const k=i.parentElement.dataset.key;const H={...hfNorm()};H[k]=i.textContent.replace(/\[##\]/g,"{pages}").replace(/\[#\]/g,"{page}").slice(0,500);if(!W4.hfCp){cp();W4.hfCp=true;setTimeout(()=>W4.hfCp=false,1500);}cur.hf=H;markDirty();schedulePg();try{renderWebHf();}catch{}});
hfBar.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229){e.preventDefault();}if(e.key==="Escape"){e.preventDefault();EXTRA_CMDS.w4hfClose();}});
function hfOpen(which){if(docMode==="viewing"){viewBlock();return;}document.body.classList.add("hfedit");hfBar.hidden=false;hfRender();w4ctxSync();setTimeout(()=>{const i=hfBar.querySelectorAll(".hfe-in")[which==="f"?1:0];i.focus();const r=document.createRange();r.selectNodeContents(i);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);},0);W4.sync();}
EXTRA_CMDS.w4hf=()=>{if(document.body.classList.contains("hfedit"))return EXTRA_CMDS.w4hfClose();hfOpen("h");};
EXTRA_CMDS.hf=EXTRA_CMDS.w4hf;
EXTRA_CMDS.w4hfClose=()=>{document.body.classList.remove("hfedit");hfBar.hidden=true;W4.hfView="";w4ctxSync();page.focus();W4.sync();};
EXTRA_CMDS.w4goHeader=()=>hfOpen("h");EXTRA_CMDS.w4goFooter=()=>hfOpen("f");
const hfViews=()=>{const h=hfNorm();return["",...(h.diffFirst?["first"]:[]),...(h.diffOddEven?["even"]:[])];};
EXTRA_CMDS.w4hfPrev=()=>{const v=hfViews();const i=v.indexOf(W4.hfView);W4.hfView=v[(i-1+v.length)%v.length];hfRender();};
EXTRA_CMDS.w4hfNext=()=>{const v=hfViews();const i=v.indexOf(W4.hfView);W4.hfView=v[(i+1)%v.length];hfRender();};
EXTRA_CMDS.w4rmHeaders=()=>{cp();cur.hf={...hfNorm(),header:"",firstHeader:"",evenHeader:""};markDirty();schedulePg();try{renderWebHf();}catch{}hfRender();toast(ZZ("Headers removed.","已删除页眉。"));};
EXTRA_CMDS.w4rmFooters=()=>{cp();cur.hf={...hfNorm(),footer:"",firstFooter:"",evenFooter:""};markDirty();schedulePg();try{renderWebHf();}catch{}hfRender();toast(ZZ("Footers removed.","已删除页脚。"));};
$("hfDiffFirst").onchange=e=>{cp();cur.hf={...hfNorm(),diffFirst:e.target.checked};markDirty();schedulePg();if(!e.target.checked&&W4.hfView==="first")W4.hfView="";hfRender();};
$("hfDiffOdd").onchange=e=>{cp();cur.hf={...hfNorm(),diffOddEven:e.target.checked};markDirty();schedulePg();if(!e.target.checked&&W4.hfView==="even")W4.hfView="";hfRender();};
// double-clicking the header / footer area of a page enters the mode (Word)
sheet.addEventListener("dblclick",e=>{if(!paged||!pageInfo.pages||e.target.closest(".eq,.toc,img,td,th"))return;const sr=sheet.getBoundingClientRect();const z=(sr.height/(sheet.offsetHeight||1))||1;const y=(e.clientY-sr.top)/z;const i=pageAtY(y);const q=pageInfo.pages[i];const local=y-q.top;
  if(local<q.mt-2||(local>q.H-q.mb+2&&local<=q.H)){e.preventDefault();e.stopImmediatePropagation();const h=hfNorm();W4.hfView=i===0&&h.diffFirst?"first":h.diffOddEven&&(i+1)%2===0?"even":"";hfOpen(local<q.mt-2?"h":"f");}},true);
{const _ld=loadDoc;loadDoc=function(d){if(document.body.classList.contains("hfedit"))EXTRA_CMDS.w4hfClose();_ld(d);};}

/* ---------- Picture tab (from Microsoft's help pages; not observed live) ---------- */
function picOr(){const i=selImgEl();if(!i)toast(ZZ("Click a picture first.","请先点选一张图片。"));return i;}
const PSTY={none:"",frame:"border:6px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)",shadow:"box-shadow:4px 4px 8px rgba(0,0,0,.45)",rounded:"border:5px solid #fff;border-radius:18px 0;box-shadow:0 1px 4px rgba(0,0,0,.3)",soft:"filter:drop-shadow(0 0 6px rgba(0,0,0,.25));border-radius:6px",oval:"border-radius:50%"};
document.querySelectorAll("[data-ps]").forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const i=picOr();if(!i)return;if(docMode==="viewing"){viewBlock();return;}cp();for(const p of["border","borderRadius","boxShadow","filter"])i.style[p]="";const css=PSTY[b.dataset.ps];if(css)css.split(";").forEach(d=>{const[k,v]=d.split(":");i.style.setProperty(k.trim(),v.trim());});i.dataset.pstyle=b.dataset.ps;afterChange();try{placeImgUi();}catch{}};});
W4MENUS.peffects=()=>[{t:"Shadow",sub:()=>[["none","No Shadow","无阴影"],["outer","Outer: Offset Bottom Right","外部: 右下偏移"],["inner","Inner: Center","内部: 居中"],["persp","Perspective: Below","透视: 下"]].map(([k,n,z])=>({t:ZZ(n,z),fn:()=>{const i=picOr();if(!i)return;cp();i.style.boxShadow={none:"",outer:"4px 4px 6px rgba(0,0,0,.45)",inner:"inset 0 0 12px rgba(0,0,0,.5)",persp:"0 14px 10px -8px rgba(0,0,0,.45)"}[k];afterChange();}}))},
  {t:"Glow",sub:()=>[["none","No Glow","无发光"],["blue","Blue, 5 pt glow","蓝色, 5 磅发光"],["gold","Gold, 5 pt glow","金色, 5 磅发光"]].map(([k,n,z])=>({t:ZZ(n,z),fn:()=>{const i=picOr();if(!i)return;cp();i.style.filter=k==="none"?"":`drop-shadow(0 0 5px ${k==="blue"?"#4AA6CF":"#E9B533"})`;afterChange();}}))},
  {t:"Soft Edges",sub:()=>[0,2.5,5,10,25].map(p=>({t:p?p+" pt":ZZ("No Soft Edges","无柔化边缘"),fn:()=>{const i=picOr();if(!i)return;cp();i.style.borderRadius=p?(p*1.5)+"px":"";i.style.filter=p?`blur(0) drop-shadow(0 0 ${p}px rgba(255,255,255,.9))`:"";afterChange();}}))}];
EXTRA_CMDS.w4altText=()=>{const i=picOr();if(!i)return;openDlg(`<h2>${escH(ZZ("Alt Text","替换文字"))}</h2><p class="sub2">${escH(ZZ("How would you describe this picture and its context to someone who is blind or low vision?","你会如何向盲人或视力不佳的人描述此图片及其上下文？"))}</p><textarea id="altTx" rows="4" style="width:100%"></textarea><label class="fchk"><input type="checkbox" id="altDeco"><span>${escH(ZZ("Mark as decorative","标记为装饰性"))}</span></label><div class="foot"><button class="btn" id="altGen">${escH(ZZ("✦ Generate a description","✦ 生成说明"))}</button><span class="grow"></span><button class="btn" data-close>${escH(ZZ("Cancel","取消"))}</button><button class="btn pri" id="altOk">${escH(ZZ("OK","确定"))}</button></div>`);
  $("altTx").value=i.getAttribute("alt")||"";$("altDeco").checked=i.dataset.deco==="1";$("altOk").onclick=()=>{cp();i.setAttribute("alt",$("altTx").value.slice(0,500));if($("altDeco").checked)i.dataset.deco="1";else delete i.dataset.deco;closeDlg();afterChange();};
  $("altGen").onclick=()=>{closeDlg();const n=[...page.querySelectorAll("img")].indexOf(i)+1;w4ai(ZZ(`Write alt text for picture ${n} from the text around it (one sentence; say what it shows in context; you cannot see the image itself, so base it on the caption and nearby text and keep it neutral). Use edit_document op images with index ${n} and alt.`,`根据图片 ${n} 周围的文字为它写替换文字（一句话，说明它在上下文中展示了什么；你看不到图片本身，所以依据图注和附近文字，措辞保持中性）。使用 edit_document 的 images，index 为 ${n}，带 alt。`),"Alt Text");};};
W4MENUS.wrap=()=>{const i=selImgEl();const cw=i?.dataset.wrap||"inline";const W=[["inline","In Line with Text","嵌入型"],["square","Square","四周型"],["tight","Tight","紧密型环绕"],["behind","Behind Text","衬于文字下方"],["front","In Front of Text","浮于文字上方"],["topbottom","Top and Bottom","上下型环绕"]];
  return W.map(([k,n,z])=>({t:ZZ(n,z),on:cw===k,fn:()=>{const im=picOr();if(!im)return;if(docMode==="viewing"){viewBlock();return;}cp();im.dataset.wrap=k;im.style.float="";im.style.margin="";im.style.display="";im.style.position="";im.style.zIndex="";im.style.opacity="";
    if(k==="square"||k==="tight"){im.style.float=im.dataset.side==="right"?"right":"left";im.style.margin=k==="tight"?"2px 8px 2px 0":"4px 12px 4px 0";}
    if(k==="topbottom"){im.style.display="block";im.style.margin="6px auto";}
    if(k==="behind"){im.style.position="relative";im.style.zIndex="-1";}if(k==="front"){im.style.position="relative";im.style.zIndex="2";}
    if(k==="inline")delete im.dataset.wrap;afterChange();try{placeImgUi();}catch{}}}));};
W4MENUS.position=()=>[["l","Position in Middle Left with Square Text Wrapping","中间居左，四周型文字环绕"],["c","Position in Middle Center with Square Text Wrapping","中间居中，四周型文字环绕"],["r","Position in Middle Right with Square Text Wrapping","中间居右，四周型文字环绕"]].map(([k,n,z])=>({t:ZZ(n,z),fn:()=>{const im=picOr();if(!im)return;cp();im.dataset.wrap="square";im.dataset.side=k==="r"?"right":"left";im.style.float=k==="c"?"":k==="r"?"right":"left";im.style.display=k==="c"?"block":"";im.style.margin=k==="c"?"6px auto":k==="r"?"4px 0 4px 12px":"4px 12px 4px 0";afterChange();try{placeImgUi();}catch{}}}));
function w4picSync(){const i=selImgEl();if(!i)return;const k=window.__ZH?2.54:1;if(document.activeElement!==$("picH"))$("picH").value=(i.offsetHeight/96*k).toFixed(2);if(document.activeElement!==$("picW"))$("picW").value=(i.offsetWidth/96*k).toFixed(2);document.querySelectorAll("[data-ps]").forEach(b=>b.classList.toggle("on",b.dataset.ps===(i.dataset.pstyle||"none")));}
for(const id of["picH","picW"])$(id).onchange=e=>{const i=selImgEl();if(!i)return;const k=window.__ZH?2.54:1;const v=parseFloat(e.target.value)/k*96;if(!(v>4))return;cp();const ratio=i.offsetWidth/(i.offsetHeight||1);if(id==="picW"){i.style.width=v+"px";i.style.height=$("picLock").checked?"auto":i.style.height;}else{i.style.height=v+"px";if($("picLock").checked){i.style.width=(v*ratio)+"px";}}i.removeAttribute("width");i.removeAttribute("height");afterChange();w4picSync();try{placeImgUi();}catch{}};
EXTRA_CMDS.w4crop=()=>{const i=picOr();if(!i)return;const c=(i.dataset.crop||"0,0,0,0").split(",").map(Number);w4dlg(ZZ("Crop","裁剪"),[{hd:ZZ("Crop from each side (% of the picture)","从各边裁剪（占图片的百分比）")},{id:"cT",label:ZZ("Top:","上:"),type:"num",value:c[0],min:0,max:90,unit:"%"},{id:"cB",label:ZZ("Bottom:","下:"),type:"num",value:c[1],min:0,max:90,unit:"%"},{id:"cL",label:ZZ("Left:","左:"),type:"num",value:c[2],min:0,max:90,unit:"%"},{id:"cR",label:ZZ("Right:","右:"),type:"num",value:c[3],min:0,max:90,unit:"%"}],o=>{if(o.cT+o.cB>=95||o.cL+o.cR>=95){toast(ZZ("That would crop away the whole picture.","这样会把整张图片裁掉。"));return;}cp();const v=[o.cT,o.cB,o.cL,o.cR];if(v.every(x=>!x)){delete i.dataset.crop;i.style.clipPath="";}else{i.dataset.crop=v.join(",");i.style.clipPath=`inset(${o.cT}% ${o.cR}% ${o.cB}% ${o.cL}%)`;}afterChange();});};
EXTRA_CMDS.w4resetPic=()=>{const i=picOr();if(!i)return;cp();for(const p of["border","borderRadius","boxShadow","filter","clipPath"])i.style[p]="";delete i.dataset.crop;delete i.dataset.pstyle;afterChange();w4picSync();};

/* ---------- status bar ---------- */
$("pgNow").onclick=()=>W4.navTab("headings");
$("wc").onclick=e=>{e.stopImmediatePropagation();wordCountDialog();};
{const w=$("wc");const c=w.cloneNode(true);w.replaceWith(c);c.onclick=()=>wordCountDialog();}
{const l=$("langBtn");const c=l.cloneNode(true);l.replaceWith(c);c.onclick=()=>W4.langDlg();}
$("bestFit").textContent=trUI("Fit");

/* ---------- toggle states (aria-pressed) ---------- */
W4.sync=function(){const set=(sel,on)=>document.querySelectorAll(sel).forEach(b=>{b.classList.toggle("on",!!on);b.setAttribute("aria-pressed",on?"true":"false");});
  set('#ribbon [data-cmd="w4hf"]',document.body.classList.contains("hfedit"));
  set('#ribbon [data-cmd="w4showFn"]',document.body.classList.contains("fnshow"));set('#ribbon [data-cmd="w4showEn"]',document.body.classList.contains("enshow"));
  set('#ribbon [data-cmd="w4showComments"]',!$("panel").hidden&&!$("pReview").hidden);
  set('#navBtn',!$("side").hidden);set('#rulerBtn',!$("ruler").hidden);
  set('#ribbon [data-cmd="w4a11y"]',W4.paneOpen&&W4.paneOpen("a11y"));
  set('#ribbon [data-cmd="w4equation"]',W4.paneOpen&&W4.paneOpen("eq"));
  set('#painterBtn',typeof painter!=="undefined"&&!!painter);
  set('#marksBtn',document.body.classList.contains("marks"));
  set('#sepPages',viewPref()==="print");
  set('#hfShowBtn',$("hfShowBtn").classList.contains("on"));
  comboBtn("trackBtn","trackIc",tracking?"Just Mine":"Off");comboBtn("markupBtn","markupIc",document.body.dataset.markup==="simple"?"Simple Markup":"All Markup");
  const z=$("zoomCombo")?.querySelector(".lb");if(z)z.textContent=curZoomPct()+"%";
  try{const l=leafOf(getSelection().anchorNode);const rtl=l&&getComputedStyle(l).direction==="rtl";set('#ribbon [data-cmd="dirRtl"]',rtl);set('#ribbon [data-cmd="dirLtr"]',l&&!rtl);const ul=l?.closest("ul");set('#ribbon [data-cmd="checklist"]',!!ul?.classList.contains("checklist"));
    const ta=l?getComputedStyle(l).textAlign:"";set('#ribbon [data-cmd="justifyLeft"]',l&&/^(left|start)$/.test(ta)&&!rtl||l&&ta==="end"&&rtl);}catch{}
  const undoOk=typeof undoS!=="undefined"&&undoS.length,redoOk=typeof redoS!=="undefined"&&redoS.length;const rb=$("redoBtn");if(rb){const lab=redoOk?"Redo":"Repeat";rb.setAttribute("aria-label",trUI(lab));rb.title=trUI(lab)+" ("+W4K("⌘Y")+")";}};
{const _ur=updateRibbon;updateRibbon=function(){_ur();try{W4.sync();}catch{}document.querySelectorAll('#ribbon [data-cmd]').forEach(b=>{if(b.classList.contains("tg")&&b.classList.contains("on")!==(b.getAttribute("aria-pressed")==="true"))b.setAttribute("aria-pressed",b.classList.contains("on"));});};}
new MutationObserver(()=>W4.sync()).observe(document.body,{attributes:true,attributeFilter:["class"]});
setTimeout(()=>{setMarkup(document.body.dataset.markup||"all");W4.sync();},50);
</script>
<script>
"use strict";
/* ---------- Layout › Paragraph spin boxes in Word's units: inches / pt in English, 字符 / 行 in Chinese ---------- */
(()=>{const ZHU=!!window.__ZH;const CH=11,LN=12;const U={indL:ZHU?"字符":'"',indR:ZHU?"字符":'"',spB:ZHU?"行":"pt",spA:ZHU?"行":"pt"};
  for(const id of["indL","indR","spB","spA"]){const i=$(id);const u=document.createElement("span");u.className="wunit";u.textContent=U[id];i.after(u);if(ZHU){i.step=id.startsWith("ind")?"0.5":"0.5";i.max=id.startsWith("ind")?"40":"12";}}
  const toPt=(id,v)=>id.startsWith("ind")?(ZHU?v*CH:v*72):(ZHU?v*LN:v);
  const fromPt=(id,pt)=>id.startsWith("ind")?(ZHU?+(pt/CH).toFixed(1):+(pt/72).toFixed(2)):(ZHU?+(pt/LN).toFixed(1):Math.round(pt));
  const prop={indL:"marginLeft",indR:"marginRight",spB:"marginTop",spA:"marginBottom"};
  for(const id of Object.keys(prop))$(id).oninput=()=>{const v=parseFloat($(id).value);const pt=isFinite(v)?Math.max(0,Math.min(id.startsWith("ind")?432:144,toPt(id,v))):0;setParaField(prop[id],pt||id.startsWith("sp")?+pt.toFixed(1)+"pt":"");};
  syncParaFields=function(){const l=selLeaves()[0];if(!l)return;const set=(id,pt)=>{const el=$(id);if(document.activeElement!==el)el.value=fromPt(id,pt);};
    set("indL",ptOf(l.style.marginLeft));set("indR",ptOf(l.style.marginRight));set("spB",ptOf(l.style.marginTop));set("spA",l.style.marginBottom?ptOf(l.style.marginBottom):8);};})();
</script>
<script>
"use strict";
/* Switch Background works in both themes (never shown disabled): in light mode it shows the page dark, in dark mode light */
{const _at=applyTheme;applyTheme=function(){_at();const b=$("bgBtn");b.disabled=false;if(!isDarkNow()){const v=store.get("w4lightDarkPage",false)===true;document.body.classList.toggle("darkpage",v);b.classList.toggle("on",v);}const lab=document.body.classList.contains("darkpage")?"Switch Background: dark mode":"Switch Background: light mode";b.title=trUI(lab);b.setAttribute("aria-label",trUI(lab));};}
{const _sb=EXTRA_CMDS.switchBg;EXTRA_CMDS.switchBg=function(){if(!isDarkNow()){store.set("w4lightDarkPage",!(store.get("w4lightDarkPage",false)===true));applyTheme();return;}_sb();applyTheme();};}
try{applyTheme();}catch{}
</script>
<script>
"use strict";
/* status bar sun/moon = Word's "Switch to light/dark background" */
{const t=$("themeBtn");const c=t.cloneNode(true);t.replaceWith(c);c.onclick=()=>EXTRA_CMDS.switchBg();
 const _at=applyTheme;applyTheme=function(){_at();const dp=document.body.classList.contains("darkpage");const b=$("themeBtn");b.textContent=dp?"☀":"☾";const lab=dp?"Switch to light background":"Switch to dark background";b.title=trUI(lab);b.setAttribute("aria-label",trUI(lab));};try{applyTheme();}catch{}}
</script>
