<script>
"use strict";
/* ============ Word AI Alt layer (3/3): Word for the web chrome — title bar (app menu, file name + cloud, centred
   search, settings, account), tab row (File … Help, Comments, Editing/Reviewing/Viewing, Share, Ask Claude),
   classic / single-line / tabs-only ribbon, File panel, status bar, dark page, help ============ */
const KMOD=isMac?"⌘":"Ctrl+",KALT=isMac?"⌥":"Alt+",KSH=isMac?"⇧":"Shift+";
const wz=(en,c)=>window.__ZH?c:en;
const isDarkNow=()=>{const t=document.documentElement.dataset.theme;return t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);};
const okSet=(set,v,d)=>set.includes(v)?v:d;

/* ----- theme, dark page ----- */
function applyTheme(){const t=okSet(["light","dark","system"],store.get("theme","system"),"system");
  if(t==="system")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
  const dark=isDarkNow(),dp=dark&&store.get("darkPage",true)!==false;document.body.classList.toggle("darkpage",dp);
  $("darkBtn").classList.toggle("on",dark);$("bgBtn").disabled=!dark;$("bgBtn").classList.toggle("on",dp);
  $("themeBtn").textContent=dark?"☾":"☀";$("themeBtn").title=trUI(dark?"Switch to light":"Switch to dark");}
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",applyTheme);}catch{}
function setTheme(t){store.set("theme",t);applyTheme();}
function toggleDark(){setTheme(isDarkNow()?"light":"dark");}

/* ----- saved state: the cloud next to the file name ----- */
function syncCloud(){const t=$("saved").textContent||"";const b=$("savedBtn");
  const st=/Editing|正在编辑/.test(t)?"saving":/Couldn|无法/.test(t)?"err":/Not saved|尚未/.test(t)?"unsaved":"saved";
  b.className="ic cloud "+st;b.title=t;b.setAttribute("aria-label",t);}
new MutationObserver(syncCloud).observe($("saved"),{childList:true,characterData:true,subtree:true});
$("savedBtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const t=$("saved").textContent;
  showMenu(r.left,r.bottom+4,[["Save now",saveCmd],["Version History…",()=>versionsDialog()],["Download a Copy (.docx)",()=>exportAs("docx")]],t+(lastSaveAt?" · "+new Date(lastSaveAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}):"")+wz(". Documents stay on this computer.","。文档只保存在这台电脑上。"));};

/* ----- app menu (waffle), settings, account ----- */
$("waffleBtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const inst=$("installSlot").querySelector("button");
  showMenu(r.left,r.bottom+4,[["New blank document",newDoc],["Open…",()=>$("fileIn").click()],["Recent documents",showRecentPane],["Bring your Word documents…",()=>bringDialog(false)],...(inst?[null,["Install as app",()=>inst.click()]]:[])],wz("Word AI Alt · everything stays on this computer","Word AI 替代 · 所有内容只保存在这台电脑上"));};
function settingsMenu(x,y){const th=okSet(["light","dark","system"],store.get("theme","system"),"system"),rb=ribbonMode(),ck=b=>b?"✓ ":"  ";
  showMenu(x,y,[[ck(th==="light")+trUI("Light theme"),()=>setTheme("light")],[ck(th==="dark")+trUI("Dark theme"),()=>setTheme("dark")],[ck(th==="system")+trUI("Use system setting"),()=>setTheme("system")],null,
    [ck(rb==="classic")+trUI("Classic ribbon"),()=>setRibbon("classic")],[ck(rb==="single")+trUI("Single line ribbon"),()=>setRibbon("single")],[ck(rb==="tabs")+trUI("Show tabs only"),()=>setRibbon("tabs")],null,
    [ck(store.get("spell",true))+trUI("Check spelling as you type"),()=>$("spellBtn").click()],[ck(document.body.classList.contains("marks"))+trUI("Show formatting marks"),()=>toggleMarks()],null,["Your name on changes and comments…",nameDialog]],trUI("Options"));}
$("setBtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();settingsMenu(r.right-260,r.bottom+4);};
function meInitial(){const n=($("myName").value||"").trim();return(n?[...n][0]:"🙂").toUpperCase();}
function syncAcct(){const n0=($("myName").value||"").trim();if(n0)$("acctIn").textContent=[...n0][0].toUpperCase();else $("acctIn").innerHTML='<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="5.5" r="2.8"/><path d="M2.8 14c.6-2.8 2.7-4.3 5.2-4.3s4.6 1.5 5.2 4.3"/></svg>';const n=($("myName").value||"").trim();$("acctBtn").title=n?n:trUI("Your name on changes and comments");}
$("myName").addEventListener("input",syncAcct);
function nameDialog(){openDlg(`<h2>Your name</h2><p class="sub2">Shown on your comments and tracked changes, and saved into .docx files you download.</p><input id="nmIn" type="text" spellcheck="false" style="width:100%;border:1px solid var(--line);background:var(--panel);border-radius:7px;padding:7px 9px" placeholder="You"><div class="foot"><button class="btn" data-close>Cancel</button><button class="btn pri" id="nmOk">Save</button></div>`);
  const i=$("nmIn");i.value=$("myName").value;setTimeout(()=>{i.focus();i.select();},0);
  const ok=()=>{$("myName").value=i.value.trim().slice(0,60);$("myName").dispatchEvent(new Event("input"));closeDlg();toast("Name saved.");};
  $("nmOk").onclick=ok;i.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229){e.preventDefault();ok();}});}
$("acctBtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const n=($("myName").value||"").trim();
  showMenu(r.right-250,r.bottom+4,[["Change your name…",nameDialog],["Recent documents",showRecentPane],["Options",()=>settingsMenu(r.right-260,r.bottom+4)]],(n||trUI("You"))+wz(" · No account needed. Your documents stay on this computer."," · 不需要账户，文档只保存在这台电脑上。"));};

/* ----- ribbon display: classic / single line / tabs only ----- */
const ribbonMode=()=>okSet(["classic","single","tabs"],store.get("ribbon","classic"),"classic");
function setRibbon(m){m=okSet(["classic","single","tabs"],m,"classic");store.set("ribbon",m);document.body.dataset.ribbon=m;document.body.classList.remove("peek");CMDS=null;}
function peekRibbon(on){if(ribbonMode()!=="tabs")return;document.body.classList.toggle("peek",on);if(on){const r=$("rtabs").getBoundingClientRect();$("ribwrap").style.top=(r.bottom+2)+"px";}else $("ribwrap").style.top="";}
$("ribbonOpt").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const m=ribbonMode(),ck=b=>b?"✓ ":"  ";
  showMenu(r.right-230,r.bottom+4,[[ck(m==="classic")+trUI("Classic ribbon"),()=>setRibbon("classic")],[ck(m==="single")+trUI("Single line ribbon"),()=>setRibbon("single")],null,[ck(m==="tabs")+trUI("Show tabs only"),()=>setRibbon("tabs")]],trUI("Ribbon display options"));};
/* QA r1: ribbon tabs must not take focus from the document (Word keeps the caret when you switch tabs) */
document.querySelector(".rtabs")?.addEventListener("mousedown",e=>{if(e.button===0&&e.target.closest("[data-rt]"))e.preventDefault();});
document.querySelectorAll("[data-rt]").forEach(b=>{b.addEventListener("click",()=>{if(ribbonMode()==="tabs"){peekRibbon(!(document.body.classList.contains("peek")&&b.dataset.peek==="1"));document.querySelectorAll("[data-rt]").forEach(x=>x.dataset.peek=x===b&&document.body.classList.contains("peek")?"1":"");}});
  b.addEventListener("dblclick",()=>setRibbon(ribbonMode()==="tabs"?"classic":"tabs"));});
document.addEventListener("mousedown",e=>{if(document.body.classList.contains("peek")&&!e.target.closest("#ribwrap,#rtabs,#menu,.dlg-back"))peekRibbon(false);});
$("ribbon").addEventListener("click",e=>{if(!document.body.classList.contains("peek"))return;const b=e.target.closest("button");if(b&&!b.dataset.menu&&!b.closest(".colorbtn")&&b.id!=="ribbonOpt")setTimeout(()=>peekRibbon(false),0);});

/* ----- Editing / Reviewing / Viewing ----- */
let docMode="editing";
const _ttRaw=toggleTrack;
toggleTrack=function(){if(docMode==="viewing"){toast("You're in Viewing mode. Switch to Editing or Reviewing to change the document.");return;}if(docMode==="reviewing"&&tracking){toast("Reviewing mode keeps Track Changes on. Switch to Editing to turn it off.");return;}_ttRaw();};
const MODE_ICONS={editing:'<path d="M3 13l.6-2.6L10.8 3.2l2 2-7.2 7.2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>',reviewing:'<path d="M2.5 3h11v7.5H7.2L4.5 13v-2.5h-2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M5.5 7l1.7 1.6L10.5 5.5" fill="none" stroke="currentColor" stroke-width="1.3"/>',viewing:'<path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="2" fill="none" stroke="currentColor" stroke-width="1.3"/>'};
const MODE_NAMES={editing:"Editing",reviewing:"Reviewing",viewing:"Viewing"};
function renderModeBtn(){const b=$("modeBtn");b.innerHTML=`<svg class="mico" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">${MODE_ICONS[docMode]}</svg><span class="lbl" id="modeLbl"></span><span class="chev">▾</span>`;$("modeLbl").textContent=trUI(MODE_NAMES[docMode]);b.classList.toggle("viewing",docMode==="viewing");}
syncModeUi=function(){renderModeBtn();$("tcMode").hidden=!tracking;$("tcMode").textContent=trUI(tracking?"Track Changes: On":"Track Changes: Off");$("trackBtn").classList.toggle("on",tracking);$("trackBtn").textContent=trUI("Track Changes");};
function setMode(m,quiet){m=okSet(["editing","reviewing","viewing"],m,"editing");const prev=docMode;docMode=m;store.set("mode",m);
  if(m==="reviewing"&&!tracking)_ttRaw();
  if(m==="editing"&&prev!=="editing"&&tracking&&!quiet)_ttRaw();
  page.contentEditable=m==="viewing"?"false":"true";document.body.classList.toggle("viewing",m==="viewing");
  if(m==="viewing"){closeFloats();try{if(painter)setPainter(null);}catch{}}
  syncModeUi();if(!quiet)toast(m==="viewing"?"Viewing: the document is read-only. Use the mode menu to edit again.":m==="reviewing"?"Reviewing: your edits are tracked changes.":"Editing: you're changing the document directly.");}
$("modeBtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const ck=k=>docMode===k?"✓ ":"  ";
  showMenu(r.right-300,r.bottom+4,[[ck("editing")+trUI("Editing — change the document directly"),()=>setMode("editing")],[ck("reviewing")+trUI("Reviewing — edits become tracked changes"),()=>setMode("reviewing")],[ck("viewing")+trUI("Viewing — read without changing anything"),()=>setMode("viewing")]]);};
// Viewing: block anything that would change the document
const VIEW_OK_CMD=new Set(["copy","wordcount","a11y","prevComment","nextComment","showComments","prevChange","nextChange","nextFootnote","gotoNotes","showNotes","sepPages","readingView","immersive","zoom100","ruler","outlineView","showHf","darkMode","switchBg","helpDlg","keysDlg","a11yHelp","whatsNew","askClaude","aiSummarize","reviewPane"]);
const VIEW_OK_MENU=new Set(["select","markup","spell"]);
const viewBlock=()=>toast("You're in Viewing mode. Switch to Editing (mode menu next to Share) to change the document.","Editing",()=>setMode("editing"));
addEventListener("click",e=>{if(docMode!=="viewing")return;const t=e.target;
  const b=t.closest("#ribbon button,#ribbon .colorbtn,#ribbon select,#imgbar button,#bubble button,#opbar button,#tcpop button,#accAll,#rejAll,#rvList button");if(!b)return;
  const rg=b.closest("[data-rg]")?.dataset.rg;if(rg==="view"||rg==="help"||b.id==="ribbonOpt"||b.id==="findBtn"||b.id==="readBtn")return;
  if(b.dataset.cmd&&VIEW_OK_CMD.has(b.dataset.cmd))return;if(b.dataset.menu&&VIEW_OK_MENU.has(b.dataset.menu))return;
  e.preventDefault();e.stopPropagation();viewBlock();},true);
addEventListener("mousedown",e=>{if(docMode==="viewing"&&e.target.closest("#ribbon .colorbtn,#ribbon select:not(#zoomSel),#imgHandle")){e.preventDefault();e.stopPropagation();viewBlock();}},true);
addEventListener("keydown",e=>{
  if(e.isComposing||e.keyCode===229)return;
  // Word for the web: Option+Q (Mac) / Alt+Q (Windows) goes to the search box
  if(e.altKey&&!e.ctrlKey&&!e.metaKey&&e.code==="KeyQ"){e.preventDefault();e.stopPropagation();$("tell").focus();$("tell").select();return;}
  if(e.key==="Escape"&&document.body.classList.contains("immersive")&&$("dlgBack").hidden&&$("menu").hidden){leaveImmersive();}
  if((e.key==="ArrowDown"||e.key==="ArrowUp")&&!fileEl.hidden&&!fileEl.contains(document.activeElement)&&!subEl.contains(document.activeElement)){e.preventDefault();e.stopPropagation();fileRows[e.key==="ArrowDown"?0:fileRows.length-1]?.el.focus();return;}
  if(e.key==="Escape"&&(!$("filePanel").hidden)){e.preventDefault();e.stopPropagation();closeFilePanel();$("fileTab").focus();return;}
  // Windows: Ctrl+B / I / U are handled here so they behave the same in every browser build
  if(!isMac&&e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&docMode!=="viewing"&&$("dlgBack").hidden&&page.contains(document.activeElement||page)&&["b","i","u"].includes((e.key||"").toLowerCase())&&(document.activeElement===page||page.contains(document.activeElement))){e.preventDefault();e.stopPropagation();exec({b:"bold",i:"italic",u:"underline"}[e.key.toLowerCase()]);return;}
  if(docMode!=="viewing"||!$("dlgBack").hidden)return;
  const mod=isMac?e.metaKey:e.ctrlKey,k=(e.key||"").toLowerCase(),inPage=document.activeElement===page||page.contains(document.activeElement)||document.activeElement===document.body;
  if(!inPage)return;
  if(mod){const ok=["c","a","f","p","s","k","g","o","n","0","=","-","+"].includes(k)||e.code==="Equal"||e.code==="Minus"||e.code==="Digit0";if(!ok||(e.shiftKey&&!["s","g","+"].includes(k)&&e.code!=="Equal")){e.preventDefault();e.stopPropagation();viewBlock();}return;}
  if(e.key==="F7"||(e.key==="F3"&&e.shiftKey)||e.key==="Tab"){e.preventDefault();e.stopPropagation();if(e.key!=="Tab")viewBlock();}
},true);
{const _ro=runOps;runOps=async function(ops,summary){if(docMode==="viewing"){if(agentRun){agentRun.attempted+=Math.max(1,Array.isArray(ops)?ops.length:1);agentRun.results.push({ok:false,msg:wz("Not changed: the document is open in Viewing mode (read-only). Switch to Editing with the mode menu next to Share.","未修改：文档处于查看模式（只读）。请用“共享”旁边的模式菜单切换到编辑。")});}return{error:"The document is open in Viewing mode (read-only). Nothing was changed. Tell the person to switch to Editing with the mode menu next to Share, then ask again."};}return _ro(ops,summary);};}
{const _ld=loadDoc;loadDoc=function(d){_ld(d);if(docMode==="reviewing"&&!tracking)_ttRaw();page.contentEditable=docMode==="viewing"?"false":"true";syncModeUi();syncSepPages();};}

/* ----- File panel (Word for the web order: New, Open, Share, Create a Copy, Export, Print | Rename, Version History, Delete, Info) ----- */
const fileEl=document.createElement("div");fileEl.id="filePanel";fileEl.className="float menu";fileEl.hidden=true;fileEl.setAttribute("role","menu");document.body.append(fileEl);
const subEl=document.createElement("div");subEl.id="fileSub";subEl.className="float menu";subEl.hidden=true;subEl.setAttribute("role","menu");document.body.append(subEl);
const CLOUD_SVG='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 15h8.5a3.5 3.5 0 0 0 .4-6.98A5 5 0 0 0 5.2 8.6 3.2 3.2 0 0 0 6 15z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
function recentItems(){syncIndex();return index.slice(0,6).map(d=>({label:d.title||UNTITLED,meta:ago(d.updated)+" · "+trUI(`${(d.words||0).toLocaleString()} words`),run:()=>openRecent(d.id),cur:d.id===cur.id}));}
function exportItems(){return[{label:trUI("Word Document (.docx)"),run:()=>exportAs("docx")},{label:trUI("PDF (.pdf)"),run:()=>exportAs("pdf")},{label:trUI("Web Page (.html)"),run:()=>exportAs("html")},{label:trUI("Markdown (.md)"),run:()=>exportAs("md")},{label:trUI("Plain Text (.txt)"),run:()=>exportAs("txt")}];}
const FICONS={"⊕": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 5v6M5 8h6\"/></svg>", "📂": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.8 4.2h4l1.4 1.5h6.9v7.1H1.8z\"/></svg>", "↗": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9.5 2.5h4v4M13.3 2.7L7.5 8.5M12 9.5v3.5H3V4h3.5\"/></svg>", "⧉": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"5\" width=\"8.5\" height=\"8.5\" rx=\"1\"/><path d=\"M3 10.5V3.5a1 1 0 0 1 1-1h6.5\"/></svg>", "⇥": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 8h9M8 5l3 3-3 3M13.5 3v10\"/></svg>", "🖨": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.5 6V2.5h7V6M4.5 11.5H2.5V6h11v5.5h-2\"/><rect x=\"4.5\" y=\"9.5\" width=\"7\" height=\"4\"/></svg>", "✎": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 13l.6-2.6L10.8 3.2l2 2-7.2 7.2z\"/></svg>", "🕘": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 4.5V8l2.5 1.5\"/></svg>", "🗑": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4\"/></svg>", "ⓘ": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 7.2v4M8 4.8v.1\"/></svg>", "⚙": "<svg viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"2.2\"/><path d=\"M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6l1.4 1.4M11 11l1.4 1.4M3.6 12.4L5 11M11 5l1.4-1.4\"/></svg>"};
const FILE_ITEMS=()=>[
  {k:"new",icon:"⊕",label:"New",sub:()=>[{label:trUI("Blank document"),run:newDoc},...Object.entries(TEMPLATES).map(([k,t])=>({label:t.n,meta:t.d,run:()=>newFromTemplate(k)})),...(sample?[{label:trUI("Draft with Claude…"),run:()=>$("draftBtn").click()}]:[])]},
  {k:"open",icon:"📂",label:"Open",sub:()=>[{label:trUI("Browse…"),meta:trUI(".docx, .pdf, .md, .txt, .html"),run:()=>$("fileIn").click()},{label:trUI("Bring your Word documents…"),run:()=>bringDialog(false)},{hd:trUI("Recent")},...recentItems(),{label:trUI("More documents…"),run:showRecentPane}]},
  {k:"share",icon:"↗",label:"Share",sub:()=>[{hd:trUI("Download a copy to send")},{label:trUI("Word Document (.docx)"),meta:trUI("Keeps pending changes as tracked changes"),run:()=>exportAs("docx")},{label:trUI("PDF (.pdf)"),run:()=>exportAs("pdf")},{label:trUI("Web Page (.html)"),run:()=>exportAs("html")}]},
  {k:"copy",icon:"⧉",label:"Create a Copy",sub:()=>[{label:trUI("Download a Copy (.docx)"),run:()=>exportAs("docx")},{label:trUI("Save a copy on this computer"),meta:trUI("Opens the copy; the original stays in Recent"),run:dupDoc}]},
  {k:"export",icon:"⇥",label:"Export",sub:exportItems},
  {k:"print",icon:"🖨",label:"Print",run:printCmd},
  null,
  {k:"rename",icon:"✎",label:"Rename",run:()=>{const t=$("title");t.focus();t.select();}},
  {k:"versions",icon:"🕘",label:"Version History",run:()=>versionsDialog()},
  {k:"delete",icon:"🗑",label:"Delete",cls:"del",run:deleteDocDialog},
  {k:"info",icon:"ⓘ",label:"Info",sub:()=>[{label:trUI("Properties…"),run:propsDialog},{label:trUI("Word Count…"),run:()=>wordCountDialog()},{label:trUI("Check Accessibility"),run:()=>EXTRA_CMDS.a11y()}]},
  {k:"options",icon:"⚙",label:"Options",run:()=>{const r=$("fileTab").getBoundingClientRect();settingsMenu(r.left+8,r.bottom+8);}},
];
let fileRows=[],fileSel=-1;
function openFilePanel(){closeFloats();const r=$("fileTab").getBoundingClientRect();fileEl.replaceChildren();fileRows=[];
  const st=document.createElement("div");st.className="fp-st";st.innerHTML=CLOUD_SVG+"<span></span>";const sv=$("saved").textContent;st.lastChild.textContent=/Saved|已保存/.test(sv)?trUI("Saved automatically on this computer"):sv;fileEl.append(st);
  for(const it of FILE_ITEMS()){if(!it){fileEl.append(document.createElement("hr"));continue;}
    const b=document.createElement("button");b.className="mi"+(it.cls?" "+it.cls:"");b.setAttribute("role","menuitem");b.innerHTML='<span class="fi"></span><span class="tx"></span>'+(it.sub?'<span class="ar">›</span>':"");b.querySelector(".fi").innerHTML=FICONS[it.icon]||"";b.querySelector(".tx").textContent=trUI(it.label);b.dataset.k=it.k;
    b.onmousedown=e=>e.preventDefault();
    if(it.sub){b.onclick=()=>openSub(b,it);b.onmouseenter=()=>openSub(b,it);}else{b.onclick=()=>{closeFilePanel();it.run();};b.onmouseenter=()=>{subEl.hidden=true;fileEl.querySelectorAll(".sub-open").forEach(x=>x.classList.remove("sub-open"));};}
    fileEl.append(b);fileRows.push({el:b,it});}
  fileEl.hidden=false;fileEl.style.left=Math.max(8,r.left)+"px";fileEl.style.top=(r.bottom+2)+"px";fileEl.style.maxHeight=(innerHeight-r.bottom-12)+"px";fileEl.style.overflow="auto";
  $("fileTab").classList.add("open");fileSel=-1;}
function openSub(b,it){fileEl.querySelectorAll(".sub-open").forEach(x=>x.classList.remove("sub-open"));b.classList.add("sub-open");subEl.replaceChildren();
  for(const s of it.sub()){if(s.hd){const h=document.createElement("div");h.className="hd";h.textContent=s.hd;subEl.append(h);continue;}
    const x=document.createElement("button");x.className="mi";x.dataset.noI18n="";x.setAttribute("role","menuitem");const n=document.createElement("span");n.textContent=s.label;x.append(n);if(s.meta){const m=document.createElement("span");m.className="m";m.textContent=s.meta;x.append(m);}if(s.cur)x.style.fontWeight="600";
    x.onmousedown=e=>e.preventDefault();x.onclick=()=>{closeFilePanel();s.run();};subEl.append(x);}
  subEl.hidden=false;const r=b.getBoundingClientRect(),pr=fileEl.getBoundingClientRect();const w=subEl.offsetWidth,h=subEl.offsetHeight;
  let left=pr.right+2;if(left+w>innerWidth-8)left=Math.max(8,innerWidth-w-8);let top=Math.min(r.top-6,innerHeight-h-8);if(left<pr.right&&innerWidth<pr.right+w+10){top=Math.min(r.bottom+2,innerHeight-h-8);}
  subEl.style.left=left+"px";subEl.style.top=Math.max(8,top)+"px";}
function closeFilePanel(){fileEl.hidden=true;subEl.hidden=true;$("fileTab").classList.remove("open");}
$("fileTab").onclick=()=>{if(!fileEl.hidden){closeFilePanel();return;}openFilePanel();};
$("fileTab").onkeydown=e=>{if((e.key==="Enter"||e.key===" "||e.key==="ArrowDown")&&fileEl.hidden){e.preventDefault();openFilePanel();fileSel=0;fileRows[0]?.el.focus();}};
fileEl.addEventListener("keydown",e=>{if(e.isComposing)return;const n=fileRows.length;let i=fileRows.findIndex(r=>r.el===document.activeElement);
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();i=(i+(e.key==="ArrowDown"?1:-1)+n)%n;fileRows[i].el.focus();}
  else if(e.key==="ArrowRight"&&i>=0&&fileRows[i].it.sub){e.preventDefault();openSub(fileRows[i].el,fileRows[i].it);subEl.querySelector("button")?.focus();}});
subEl.addEventListener("keydown",e=>{const bs=[...subEl.querySelectorAll("button")];let i=bs.indexOf(document.activeElement);
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();i=(i+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length;bs[i].focus();}
  else if(e.key==="ArrowLeft"){e.preventDefault();subEl.hidden=true;fileEl.querySelector(".sub-open")?.focus();}});
document.addEventListener("mousedown",e=>{if(!fileEl.hidden&&!e.target.closest("#filePanel,#fileSub,#fileTab"))closeFilePanel();});
addEventListener("resize",()=>{if(!fileEl.hidden)closeFilePanel();});
async function dupDoc(){dirty=true;await saveNow();if(!cur.id){toast("Start writing first, then make a copy.");return;}const rec=await dbGet(cur.id);if(!rec){toast("Couldn't make a copy on this computer.");return;}
  const id=uid(),now=Date.now(),title=String(rec.title||UNTITLED).slice(0,190)+wz(" (copy)"," (副本)");const ok=await dbPut({...rec,id,title,chat:[],updated:now});if(!ok){toast("Couldn't make a copy on this computer.");return;}
  syncIndex();index=index.filter(x=>x.id!==id);index.unshift({id,title,updated:now,words:countWords(textOf(page,true)).words});saveIndex();renderRecent();await openRecent(id);toast(wz(`Opened the copy “${title}”. The original is under Recent.`,`已打开副本“${title}”，原文件在“最近”里。`));}
function deleteDocDialog(){if(!cur.id){toast("This document isn't saved yet, so there's nothing to delete.");return;}
  openDlg(`<h2>Delete this document?</h2><p class="sub2"></p><div class="foot"><button class="btn" data-close>Cancel</button><button class="btn pri" id="delOk" style="background:#c42b1c;border-color:#c42b1c;color:#fff">Delete</button></div>`);
  $("dlg").querySelector(".sub2").textContent=wz(`“${cur.title}” will be removed from this computer. You can undo this right after.`,`“${cur.title}”会从这台电脑上删除，删除后可以马上撤销。`);
  $("delOk").onclick=async()=>{closeDlg();const id=cur.id,t=cur.title;const rec=await dbGet(id);syncIndex();const meta=index.find(x=>x.id===id);index=index.filter(x=>x.id!==id);saveIndex();await dbDel(id);dirty=false;loadDoc({});renderRecent();
    toast(wz(`Deleted “${t}”.`,`已删除“${t}”。`),"Undo",async()=>{if(rec){await dbPut(rec);syncIndex();index=index.filter(x=>x.id!==rec.id);index.unshift({id:rec.id,title:rec.title,updated:rec.updated,words:meta?meta.words:0});saveIndex();renderRecent();await openRecent(rec.id);}},8000);};}
function propsDialog(){const c=countWords(textOf(page,true));const pages=paged?pageInfo.n:Math.max(1,Math.ceil((page.scrollHeight+168)/1056));const meta=index.find(x=>x.id===cur.id);
  openDlg(`<h2>Properties</h2><div class="wcgrid" id="prGrid"></div><div class="foot"><button class="btn pri" data-close>Close</button></div>`);
  const rows=[["Title",cur.title],["Location",trUI("This computer")],["Last saved",meta?new Date(meta.updated).toLocaleString():trUI("Not saved yet")],["Opened from",({docx:"Word document (.docx)",pdf:"PDF",md:"Markdown",html:"Web page",txt:"Text",template:"Template"})[cur.source]||trUI("New document")],["Pages",String(pages)],["Words",c.words.toLocaleString()],["Characters",c.chars.toLocaleString()]];
  const g=$("prGrid");for(const[k,v]of rows){const s=document.createElement("span");s.textContent=trUI(k);const b=document.createElement("b");b.textContent=trUI(String(v));b.dataset.noI18n="";g.append(s,b);}}

/* ----- Share: download a copy ----- */
$("shareBtn").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const n=groups().length;
  showMenu(r.right-280,r.bottom+4,[["Download a Copy: Word Document (.docx)",()=>exportAs("docx")],["Download a Copy: PDF",()=>exportAs("pdf")],["Download a Copy: Web Page (.html)",()=>exportAs("html")]],trUI(n?"Share here means downloading a copy to send. The .docx keeps pending changes as tracked changes.":"Share here means downloading a copy to send: attach it to an email or message. There are no share links; nothing leaves this computer."));};

/* ----- Home: styles gallery, paragraph extras, font / paragraph dialogs ----- */
function applyNoSpacing(){const ls=selLeaves().filter(l=>l.tagName!=="TD"&&l.tagName!=="TH");if(!ls.length){toast("Put the cursor in a paragraph first.");return;}
  ensureFocus();cp();cpLock=true;try{if(ls.some(l=>/^H[1-6]$/.test(l.tagName)||l.closest("blockquote,pre")||l.dataset.style))applyStyle("p");}finally{cpLock=false;}
  for(const l of selLeaves().filter(l=>l.tagName!=="TD"&&l.tagName!=="TH")){l.style.marginTop="0pt";l.style.marginBottom="0pt";l.style.lineHeight="1";}afterChange();}
function applyStyleKey(k){if(k==="nospace")return applyNoSpacing();if(k==="emph"){exec("italic");return;}if(k==="clear"){runCmd("removeFormat");return;}ensureFocus();applyStyle(k);page.focus();}
$("styleGal").onclick=e=>{const b=e.target.closest("[data-sty]");if(!b)return;applyStyleKey(b.dataset.sty);};
function setDir(rtl){const ls=selLeaves();if(!ls.length){toast("Put the cursor in a paragraph first.");return;}ensureFocus();cp();for(const l of ls){l.style.direction=rtl?"rtl":"";if(rtl&&!l.style.textAlign)l.style.textAlign="right";else if(!rtl&&l.style.textAlign==="right")l.style.textAlign="";}afterChange();}
function setSpecial(v){const ls=selLeaves().filter(l=>l.tagName!=="TD"&&l.tagName!=="TH");if(!ls.length){toast("Put the cursor in a paragraph first.");return;}ensureFocus();cp();
  for(const l of ls){const ml=ptOf(l.style.marginLeft),ti=ptOf(l.style.textIndent);const base=ti<0?Math.max(0,ml+ti):ml;
    if(v>0){l.style.textIndent=v+"pt";l.style.marginLeft=base?base+"pt":"";}else if(v<0){l.style.marginLeft=(base-v)+"pt";l.style.textIndent=v+"pt";}else{l.style.textIndent="";l.style.marginLeft=base?base+"pt":"";}}afterChange();}
function colorApply(cmd,inp){ensureFocus();const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast("Select the text first.");return;}exec(cmd,$(inp).value);}
$("hlApply").onclick=()=>colorApply("hiliteColor","hc");$("fcApply").onclick=()=>colorApply("foreColor","fc");$("shApply").onclick=()=>setShading($("shC").value);
["hlApply","fcApply","shApply"].forEach(id=>$(id).addEventListener("mousedown",e=>e.preventDefault()));
function fontDialog(){const saved=lastRange?lastRange.cloneRange():null;const s0=getSelection();const has=(s0.rangeCount&&!s0.isCollapsed&&page.contains(s0.anchorNode))||(saved&&!saved.collapsed);
  if(!has){toast("Select the text to format first.");return;}
  const st=c=>{try{return document.queryCommandState(c);}catch{return false;}};
  openDlg(`<h2>Font</h2><div class="pdlg"><span>Font</span><select id="fdF"></select><span>Size</span><select id="fdS"></select><h4>Style</h4><div class="ck" style="grid-column:1/-1"><label><input type="checkbox" id="fdB">Bold</label><label><input type="checkbox" id="fdI">Italic</label><label><input type="checkbox" id="fdU">Underline</label><label><input type="checkbox" id="fdX">Strikethrough</label></div><h4>Effects</h4><div class="ck" style="grid-column:1/-1"><label><input type="checkbox" id="fdSup">Superscript</label><label><input type="checkbox" id="fdSub">Subscript</label><label><input type="checkbox" id="fdCaps">All caps</label></div><span>Font color</span><input type="color" id="fdC" value="${$("fc").value}"></div><div class="foot"><button class="btn" data-close>Cancel</button><button class="btn pri" id="fdOk">OK</button></div>`);
  const F=$("fdF"),S=$("fdS");for(const o of $("fontSel").options){const x=document.createElement("option");x.value=x.textContent=o.value;F.append(x);}F.value=$("fontSel").value;for(const o of $("sizeSel").options){const x=document.createElement("option");x.value=x.textContent=o.value;S.append(x);}S.value=$("sizeSel").value;
  const init={B:st("bold"),I:st("italic"),U:st("underline"),X:st("strikeThrough"),Sup:st("superscript"),Sub:st("subscript")};for(const k in init)$("fd"+k).checked=init[k];
  let colorTouched=false;$("fdC").oninput=()=>colorTouched=true;
  $("fdOk").onclick=()=>{const want={B:$("fdB").checked,I:$("fdI").checked,U:$("fdU").checked,X:$("fdX").checked,Sup:$("fdSup").checked,Sub:$("fdSub").checked},f=F.value,z=S.value,caps=$("fdCaps").checked,col=$("fdC").value;closeDlg();
    page.focus();const s=getSelection();if(saved){s.removeAllRanges();s.addRange(saved);}cp();cpLock=true;
    try{if(f&&f!==$("fontSel").value)applyFont(f);if(z&&z!==$("sizeSel").value)applySize(+z);const M={B:"bold",I:"italic",U:"underline",X:"strikeThrough",Sup:"superscript",Sub:"subscript"};for(const k in M)if(want[k]!==init[k])document.execCommand(M[k]);if(colorTouched){$("fc").value=col;$("fcSw").style.background=col;document.execCommand("foreColor",false,col);}if(caps)changeCase("upper");}
    finally{cpLock=false;}afterChange();};}
function paraDialog(){const ls=selLeaves().filter(l=>l.tagName!=="TD"&&l.tagName!=="TH");if(!ls.length){toast("Put the cursor in a paragraph first.");return;}const l=ls[0],cs=l.style;const saved=lastRange?lastRange.cloneRange():null;
  const ti=ptOf(cs.textIndent),ml=ptOf(cs.marginLeft),mr=ptOf(cs.marginRight);const lh=cs.lineHeight&&/^[\d.]+$/.test(cs.lineHeight)?+(parseFloat(cs.lineHeight)/1.15).toFixed(2):1.08;
  openDlg(`<h2>Paragraph</h2><div class="pdlg"><h4>General</h4><span>Alignment</span><select id="pdA"><option value="">Left</option><option value="center">Centered</option><option value="right">Right</option><option value="justify">Justified</option></select><h4>Indentation</h4><span>Left (in)</span><input type="number" id="pdL" step="0.1" min="0" max="6"><span>Right (in)</span><input type="number" id="pdR" step="0.1" min="0" max="6"><span>Special</span><select id="pdSp"><option value="none">(none)</option><option value="first">First line</option><option value="hang">Hanging</option></select><span>By (in)</span><input type="number" id="pdBy" step="0.1" min="0" max="3"><h4>Spacing</h4><span>Before (pt)</span><input type="number" id="pdB" step="6" min="0" max="144"><span>After (pt)</span><input type="number" id="pdAf" step="6" min="0" max="144"><span>Line spacing</span><select id="pdLh"><option value="1">Single</option><option value="1.08">Multiple 1.08</option><option value="1.15">1.15</option><option value="1.5">1.5 lines</option><option value="2">Double</option><option value="2.5">2.5</option><option value="3">3</option></select></div><div class="foot"><button class="btn" data-close>Cancel</button><button class="btn pri" id="pdOk">OK</button></div>`);
  $("pdA").value=["center","right","justify"].includes(cs.textAlign)?cs.textAlign:"";const hang=ti<0;$("pdL").value=+(((hang?ml+ti:ml))/72).toFixed(2);$("pdR").value=+(mr/72).toFixed(2);$("pdSp").value=ti>0?"first":hang?"hang":"none";$("pdBy").value=+(Math.abs(ti)/72).toFixed(2)||0.5;
  $("pdB").value=Math.round(ptOf(cs.marginTop));$("pdAf").value=cs.marginBottom?Math.round(ptOf(cs.marginBottom)):8;const opt=[...$("pdLh").options].find(o=>Math.abs(+o.value-lh)<0.03);if(opt)$("pdLh").value=opt.value;else{const o=document.createElement("option");o.value=String(lh);o.textContent=String(lh);$("pdLh").append(o);$("pdLh").value=String(lh);}
  $("pdOk").onclick=()=>{const n=(id,lo,hi)=>{const v=parseFloat($(id).value);return isFinite(v)?Math.max(lo,Math.min(hi,v)):0;};const a=$("pdA").value,L=n("pdL",0,6)*72,R=n("pdR",0,6)*72,sp=$("pdSp").value,by=n("pdBy",0,3)*72,B=n("pdB",0,144),A=n("pdAf",0,144),LH=+$("pdLh").value||1.08;closeDlg();
    page.focus();if(saved){const s=getSelection();s.removeAllRanges();s.addRange(saved);}cp();
    for(const x of ls){x.style.textAlign=a;const ti2=sp==="first"?by:sp==="hang"?-by:0;x.style.textIndent=ti2?ti2+"pt":"";const ml2=L+(ti2<0?by:0);x.style.marginLeft=ml2?+ml2.toFixed(1)+"pt":"";x.style.marginRight=R?+R.toFixed(1)+"pt":"";x.style.marginTop=B+"pt";x.style.marginBottom=A+"pt";x.style.lineHeight=String(+(LH*1.15).toFixed(3));}
    afterChange();};}

/* ----- Insert: symbol and emoji grids ----- */
const SYMS=["€","£","¥","©","®","™","±","≠","≤","≥","÷","×","∞","µ","α","β","π","Ω","∑","°","Δ","☺","♥","₹","§","¶","†","‡","•","…","—","–","←","→","↑","↓","✓","✗"];
const EMOJI=["😀","😂","😊","😍","🤔","😎","😢","😮","👍","👎","👏","🙏","💪","👋","🎉","🎂","❤️","🔥","⭐","✅","❌","⚠️","💡","📌","📎","📅","📈","📉","💰","🚀","🏆","☕","🌟","🌍","📝","📚","🔗","⏰","🎯","✨"];
function insertSym(t){if(docMode==="viewing"){viewBlock();return;}ensureFocus();const s=getSelection();if(!s.rangeCount||!page.contains(s.anchorNode)){page.focus();}insertDictated(t);}
function showGrid(x,y,items,extras){const m=$("menu");m.replaceChildren();m.classList.add("grid");for(const t of items){const b=document.createElement("button");b.className="mi";b.textContent=t;b.title=t;b.dataset.noI18n="";b.onmousedown=e=>e.preventDefault();b.onclick=()=>{m.hidden=true;m.classList.remove("grid");insertSym(t);};m.append(b);}
  for(const ex of extras||[]){if(!ex){const s=document.createElement("div");s.className="sep";m.append(s);continue;}const b=document.createElement("button");b.className="mi wide";b.textContent=trUI(ex[0]);b.onmousedown=e=>e.preventDefault();b.onclick=()=>{m.hidden=true;m.classList.remove("grid");ex[1]();};m.append(b);}placeFloat(m,x,y);}
{const _sm=showMenu;showMenu=function(){$("menu").classList.remove("grid");return _sm.apply(this,arguments);};}

/* ----- commands ----- */
function syncSepPages(){$("sepPages").classList.toggle("on",viewPref()==="print");}
function leaveImmersive(){document.body.classList.remove("immersive");$("immBar")?.remove();}
Object.assign(EXTRA_CMDS,{
  fontDlg:fontDialog,paraDlg:paraDialog,dirLtr:()=>setDir(false),dirRtl:()=>setDir(true),borderBottom:()=>setBorder("bottom"),
  tocRemove(){const t=page.querySelector(".toc");if(!t){toast("There's no table of contents yet.");return;}cp();t.remove();afterChange();toast("Table of contents removed.","Undo",undo);},
  gotoNotes(){if(document.body.classList.contains("hidenotes"))EXTRA_CMDS.showNotes();if(!page.querySelector("sup.fn")){toast("This document has no footnotes yet. Insert one with Insert Footnote.");return;}nextFootnote();},
  showNotes(){const on=document.body.classList.toggle("hidenotes");store.set("hidenotes",on);syncShow();},
  showHf(){const on=document.body.classList.toggle("hidehf");store.set("hidehf",on);syncShow();},
  spellCheck:()=>EXTRA_CMDS.editor(),
  sepPages(){const want=viewPref()==="print"?"web":"print";document.querySelector(`#viewSeg [data-view="${want}"]`).click();syncSepPages();},
  readingView:()=>EXTRA_CMDS.focus(),
  immersive(){document.body.classList.add("immersive");if(!document.body.classList.contains("focusmode"))EXTRA_CMDS.focus();$("immBar")?.remove();const bar=document.createElement("div");bar.id="immBar";
    if(tts){const r=document.createElement("button");r.className="btn";r.textContent=trUI("▶ Read Aloud");r.onclick=()=>$("readBtn").click();bar.append(r);}
    const x=document.createElement("button");x.className="btn pri";x.textContent=trUI("Exit Immersive Reader");x.onclick=()=>{leaveImmersive();if(document.body.classList.contains("focusmode"))EXTRA_CMDS.focus();};bar.append(x);document.body.append(bar);},
  textbox(){ensureFocus();const s=getSelection();let blk=s.rangeCount&&page.contains(s.anchorNode)?leafOf(s.anchorNode):null;while(blk&&blk.parentElement&&blk.parentElement!==page)blk=blk.parentElement;cp();
    const box=document.createElement("div");box.className="textbox";const p=document.createElement("p");p.textContent=zh("Text box","文本框");box.append(p);
    if(blk&&blk.parentElement===page){if(!blk.textContent.trim()&&!blk.querySelector("img,table,.eq"))blk.replaceWith(box);else blk.after(box);}else page.append(box);
    if(!box.nextElementSibling){const q=document.createElement("p");q.innerHTML="<br>";box.after(q);}
    const r=document.createRange();r.selectNodeContents(p);s.removeAllRanges();s.addRange(r);fixStructure();afterChange();},
  darkMode:toggleDark,
  switchBg(){if(!isDarkNow()){toast("Switch Background works in Dark Mode. Turn on Dark Mode first.");return;}store.set("darkPage",!(store.get("darkPage",true)!==false));applyTheme();},
  helpDlg:helpDialog,keysDlg:keysDialog,a11yHelp:a11yHelpDialog,whatsNew:whatsNewDialog,
  zoomFit(){$("zoomSel").value="fit";applyZoom("fit");store.set("zoom","fit");syncZoomUi();},
});
{const _f=EXTRA_CMDS.focus;EXTRA_CMDS.focus=function(){_f();if(!document.body.classList.contains("focusmode"))leaveImmersive();};}
new MutationObserver(()=>{if(!document.body.classList.contains("focusmode")&&document.body.classList.contains("immersive"))leaveImmersive();}).observe(document.body,{attributes:true,attributeFilter:["class"]});
function syncShow(){$("hfShowBtn").classList.toggle("on",!document.body.classList.contains("hidehf"));const n=!document.body.classList.contains("hidenotes");$("fnShowBtn2").classList.toggle("on",n);}
function setMarkup(m){m=m==="none"?"none":"all";document.body.dataset.markup=m;$("markupBtn").innerHTML='<span class="g">▤</span><span id="markupLbl"></span> ▾';$("markupLbl").textContent=trUI(m==="none"?"No Markup":"All Markup");}
function delCurComment(){const s=getSelection();let id=null;const n=s.rangeCount?s.anchorNode:null;const el=n&&(n.nodeType===1?n:n.parentElement)?.closest(".cmt");if(el&&page.contains(el))id=el.dataset.cid;
  const ids=liveComments();if(!id&&ids.length)id=ids[Math.max(0,Math.min(ids.length-1,cmtNav))];if(!id||!ids.includes(id)){toast("Click in a comment (or go to one with Previous / Next) first.");return;}removeComment(id,false);toast("Comment deleted.","Undo",undo);}
function delAllComments(){const ids=liveComments();if(!ids.length){toast("This document has no comments.");return;}cp();cpLock=true;try{for(const id of ids)removeComment(id,false);}finally{cpLock=false;}afterChange(true);toast(wz(`Deleted ${ids.length} comment${ids.length>1?"s":""}.`,`已删除 ${ids.length} 条批注。`),"Undo",undo);}
const ck=b=>b?"✓ ":"  ";
Object.assign(MENUS,{
  paste:()=>[[`Paste (${KMOD}V)`,()=>EXTRA_CMDS.paste()],[`Paste Text Only (${KMOD}${KSH}V)`,()=>toast(isMac?"Press ⌘⇧V to paste text without its formatting.":"Press Ctrl+Shift+V to paste text without its formatting.")]],
  special:()=>{const l=selLeaves()[0];const ti=l?ptOf(l.style.textIndent):0;return[[ck(!ti)+trUI("(none)"),()=>setSpecial(0)],[ck(ti>0)+trUI("First line: 0.5 inch"),()=>setSpecial(36)],[ck(ti<0)+trUI("Hanging: 0.5 inch"),()=>setSpecial(-36)],null,["Paragraph options…",paraDialog]];},
  styles:()=>{const v=$("styleSel").value;const S=[["p","Normal"],["nospace","No Spacing"],["title","Title"],["subtitle","Subtitle"],["h1","Heading 1"],["h2","Heading 2"],["h3","Heading 3"],["h4","Heading 4"],["h5","Heading 5"],["h6","Heading 6"],["blockquote","Quote"],["emph","Emphasis"],["pre","Code"]];
    return[...S.map(([k,n])=>[ck(k===v)+trUI(n),()=>applyStyleKey(k)]),null,["Clear Formatting",()=>applyStyleKey("clear")]];},
  styleopts:()=>[["Change the document font…",()=>{const r=$("styleGal").getBoundingClientRect();showMenu(r.left,r.bottom+20,MENUS.docfonts());}],["Paragraph spacing for the whole document…",()=>{const r=$("styleGal").getBoundingClientRect();showMenu(r.left,r.bottom+20,MENUS.paraspace());}],null,["Clear Formatting",()=>applyStyleKey("clear")]],
  drawing:()=>[["Draw with a Pen…",()=>drawDialog("pen")],["Draw with a Pencil…",()=>drawDialog("pencil")],["Draw with a Highlighter…",()=>drawDialog("hl")],null,["Shapes…",()=>shapeDialog()],["Text Box",()=>EXTRA_CMDS.textbox()],["Horizontal Line",()=>EXTRA_CMDS.hr()]],
  linkmore:()=>[["Insert Link…",linkDialog],["Remove Link",()=>{ensureFocus();exec("unlink");}]],
  spell:()=>[[ck(store.get("spell",true))+trUI("Check spelling as you type"),()=>$("spellBtn").click()],["Run Editor (F7)",()=>EXTRA_CMDS.editor()]],
  cmtdel:()=>[["Delete Comment",delCurComment],["Delete All Comments in Document",delAllComments]],
  tracking:()=>[[ck(tracking)+trUI("On: track my edits"),()=>{if(!tracking)toggleTrack();}],[ck(!tracking)+trUI("Off"),()=>{if(tracking)toggleTrack();}],null,["Reviewing Pane",()=>openPanelTab("review")]],
  breaks:()=>[["Page break — next text starts on a new page",()=>runCmd("pagebreak")],["Blank page",()=>EXTRA_CMDS.blankpage()],null,["Section break — next page",()=>insertSecBreak("nextPage")],["Section break — continuous",()=>insertSecBreak("continuous")]],
});
const symGrid=b=>{const r=b.getBoundingClientRect();showGrid(r.left,r.bottom+4,SYMS,[null,["More Symbols…",symbolDialog],["Date & Time",()=>EXTRA_CMDS.date()]]);};
const emoGrid=b=>{const r=b.getBoundingClientRect();showGrid(r.left,r.bottom+4,EMOJI);};
document.querySelectorAll("[data-menu]").forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const k=b.dataset.menu;if(k==="symbolmore")return symGrid(b);if(k==="emoji")return emoGrid(b);const f=MENUS[k];if(!f)return;const r=b.getBoundingClientRect();showMenu(r.left,r.bottom+4,f());};});

/* ----- status bar ----- */
function langName(){const l=navigator.language||"en-US";let n=l;try{n=new Intl.DisplayNames([l],{type:"language",languageDisplay:"standard"}).of(l)||l;}catch{}return n.replace(/（/g,"(").replace(/）/g,")");}
$("langBtn").textContent=langName();$("langBtn").onclick=()=>toast("Spelling is checked in your computer's language. Change it in your system settings.");
function syncEdSug(){$("edSug").textContent=trUI(store.get("spell",true)?"Editor Suggestions: Showing":"Editor Suggestions: Hidden");}
{const _as=applySpell;applySpell=function(){_as();syncEdSug();};}
$("edSug").onclick=()=>$("spellBtn").click();
$("bestFit").onclick=()=>EXTRA_CMDS.zoomFit();$("themeBtn").onclick=toggleDark;
{const _av=applyView;applyView=function(){_av.apply(this,arguments);syncSepPages();};}

{const _up=updatePgNow;updatePgNow=function(){_up.apply(this,arguments);const el=$("pgNow");if(paged&&!el.textContent&&pageInfo&&pageInfo.n){el.textContent=`Page 1 of ${pageInfo.n}`;$("pc").textContent="";}};}

/* ----- help ----- */
function helpDialog(){openDlg(wz(`<h2>Help</h2><p class="sub2">Word AI Alt is laid out like Word for the web, with Claude built in.</p><ul class="helpl"><li><b>Search</b> at the top (${isMac?"Option+Q":"Alt+Q"}) finds any command. If it isn't a command, it offers “Ask Claude to: …”.</li><li><b>Ask Claude</b> (${KMOD}K, or the button next to Share) changes the document for you: “number the headings”, “make the table striped”, “add page numbers”. Each request is one Undo.</li><li><b>File</b> opens and saves Word documents (.docx). Documents are saved automatically on this computer; use Share or File → Export to send a copy.</li><li>The <b>mode menu</b> next to Share switches between Editing, Reviewing (every edit becomes a tracked change) and Viewing (read-only).</li><li>Right-click is your browser's menu; most Word shortcuts work as usual.</li></ul>`,`<h2>帮助</h2><p class="sub2">Word AI 替代按 Word 网页版的布局排列，并内置了 Claude。</p><ul class="helpl"><li>顶部的<b>搜索框</b>（${isMac?"⌥Q":"Alt+Q"}）可以找到任何命令；找不到的命令会变成“让 Claude 来做：…”。</li><li><b>问 Claude</b>（${KMOD}K，或“共享”旁边的按钮）会直接帮你改文档：“给标题编号”“把表格改成隔行底纹”“加页码”。每次请求只算一步撤消。</li><li><b>文件</b>用来打开和保存 Word 文档（.docx）。文档会自动保存在这台电脑上；要发给别人，用“共享”或“文件 → 导出”下载副本。</li><li>“共享”旁边的<b>模式菜单</b>可以在编辑、审阅（每处修改都变成修订）和查看（只读）之间切换。</li><li>右键是浏览器自己的菜单；常用的 Word 快捷键都能照常使用。</li></ul>`)+`<div class="foot"><button class="btn" id="hKeys">Keyboard shortcuts</button><button class="btn pri" data-close>Close</button></div>`);$("hKeys").onclick=keysDialog;}
function keysDialog(){const K=[["Everyday"],["Search for a command",isMac?"⌥Q":"Alt+Q"],["Ask Claude",KMOD+"K"],["New document",KMOD+"N"],["Open",KMOD+"O"],["Save",KMOD+"S"],["Find",KMOD+"F"],["Replace",isMac?"⌃H":"Ctrl+H"],["Undo / Redo",`${KMOD}Z / ${KMOD}Y`],["Select all",KMOD+"A"],["Formatting"],["Bold / Italic / Underline",`${KMOD}B / ${KMOD}I / ${KMOD}U`],["Strikethrough",KMOD+KSH+"X"],["Subscript / Superscript",`${KMOD}= / ${KMOD}${KSH}+`],["Bigger / smaller font",`${KMOD}${KSH}> / ${KMOD}${KSH}<`],["Change case",KSH+"F3"],["Clear formatting / Normal style",KMOD+KSH+"N"],["Heading 1 / 2 / 3",`${KMOD}${KALT}1 / 2 / 3`],["Align left / center / right / justify",`${KMOD}L / E / R / J`],["Line spacing 1 / 1.5 / 2",`${KMOD}1 / 5 / 2`],["Bullets",KMOD+KSH+"L"],["Indent / outdent",isMac?"⌃⇧M / ⌘⇧M":"Ctrl+M / Ctrl+Shift+M"],["Format Painter: copy / paste",`${KMOD}${KALT}C / ${KMOD}${KALT}V`],["Show/Hide ¶",isMac?"⌘8":"Ctrl+Shift+8"],["Insert"],["Page break",KMOD+"Enter"],["Link (text selected)",KMOD+"K"],["Comment",isMac?"⌘⌥A":"Ctrl+Alt+M"],["Footnote",KMOD+KALT+"F"],["Equation",KALT+"="],["Review"],["Track Changes",KMOD+KSH+"E"],["Editor (spelling and grammar)","F7"],["Word count",KMOD+KSH+"G"],["View"],["Zoom in / out / 100%",`${KMOD}+ / ${KMOD}- / ${KMOD}0`],["Navigation pane search","F5"]];
  openDlg(`<h2>Keyboard shortcuts</h2><div class="keys" id="kList"></div><div class="foot"><button class="btn pri" data-close>Close</button></div>`);const L=$("kList");for(const[a,b]of K){if(b==null){const h=document.createElement("div");h.className="h";h.textContent=trUI(a);L.append(h);continue;}const s=document.createElement("span");s.textContent=trUI(a);const k=document.createElement("b");k.textContent=b;k.dataset.noI18n="";L.append(s,k);}}
function a11yHelpDialog(){openDlg(wz(`<h2>Accessibility</h2><ul class="helpl"><li>Every command is reachable from the keyboard: press ${isMac?"Option+Q":"Alt+Q"} and type its name.</li><li>Tab moves through the title bar, tabs and ribbon; Enter or Space presses a button; Esc closes menus and dialogs.</li><li>Review → Check Accessibility finds pictures without alt text, skipped heading levels, tables without header rows and hard-to-read colors.</li><li>View → Immersive Reader shows larger, wider-spaced text; Read Aloud reads from the cursor when your Claude app has a voice.</li><li>Dark Mode and Switch Background are on the View tab; zoom is at the bottom right.</li></ul>`,`<h2>辅助功能</h2><ul class="helpl"><li>每个命令都能用键盘找到：按 ${isMac?"⌥Q":"Alt+Q"}，输入命令名称。</li><li>Tab 键依次经过标题栏、选项卡和功能区；回车或空格按下按钮；Esc 关闭菜单和对话框。</li><li>“审阅 → 检查辅助功能”会找出没有替代文字的图片、跳级的标题、没有标题行的表格和看不清的颜色。</li><li>“视图 → 沉浸式阅读器”显示更大、更宽松的文字；Claude 应用有语音时，“朗读”会从光标处开始读。</li><li>深色模式和切换背景在“视图”选项卡；缩放在右下角。</li></ul>`)+`<div class="foot"><button class="btn pri" data-close>Close</button></div>`);}
function whatsNewDialog(){openDlg(wz(`<h2>What's new</h2><ul class="helpl"><li>The window now follows Word for the web: File first, then Home, Insert, Layout, References, Review, View and Help, with the classic ribbon and group names.</li><li>Ribbon display options (classic, single line, tabs only) are at the right end of the ribbon.</li><li>The mode menu next to Share has Editing, Reviewing and Viewing.</li><li>Drawing, shapes and text boxes are under Insert → Drawing; document fonts and paragraph spacing are under Home → Styles options.</li><li>New: Emoji, Special Indent, text direction, a Font and a Paragraph dialog, Delete Comment, Dark Mode with a dark page.</li></ul>`,`<h2>新增功能</h2><ul class="helpl"><li>窗口改成了 Word 网页版的样子：先是“文件”，然后是开始、插入、布局、引用、审阅、视图和帮助，经典功能区带组名。</li><li>功能区显示选项（经典、单行、仅显示选项卡）在功能区最右端。</li><li>“共享”旁边的模式菜单有编辑、审阅和查看三种模式。</li><li>绘图、形状和文本框在“插入 → 绘图”里；文档字体和全文段落间距在“开始 → 样式选项”里。</li><li>新增：表情符号、特殊缩进、文字方向、字体和段落对话框、删除批注、带深色页面的深色模式。</li></ul>`)+`<div class="foot"><button class="btn pri" data-close>Close</button></div>`);}

/* ----- command search: everything on the ribbon, plus commands that live in menus ----- */
buildCmds=function(){const out=[];const seen=new Set();const tabName=rg=>document.querySelector(`[data-rt="${rg}"]`)?.textContent.trim()||"";
  const clean=s=>s.replace(/\s*\([^)]*\)\s*$/,"").replace(/[▾…]/g,"").replace(/:.*$/,"").replace(/：.*$/,"").replace(/\s+/g," ").trim();
  document.querySelectorAll("#ribbon button,#ribbon select,#ribbon .colorbtn").forEach(el=>{const rg=el.closest("[data-rg]")?.dataset.rg;if(!rg||el.closest(".sgal,#viewSeg,.vh")||el.classList.contains("vh")||el.hidden||el.closest("[hidden]:not([data-rg])"))return;const label=clean(el.getAttribute("title")||el.textContent||"");if(!label||label.length<2)return;const key=rg+"|"+label;if(seen.has(key))return;seen.add(key);
    out.push({label,where:tabName(rg),ai:!!el.closest(".ai-grp,.ai-btn"),run:()=>{document.querySelector(`[data-rt="${rg}"]`).click();const t=el.matches(".colorbtn")?el.querySelector("input"):el;if(t.matches("select,input")){t.focus();if(t.showPicker)try{t.showPicker();}catch{}}else t.click();}});});
  const H=tabName("home"),I=tabName("insert"),L=tabName("layout"),R=tabName("review"),V=tabName("view"),F=$("fileTab").textContent.trim();
  const S=trUI("Styles");for(const[k,n]of[["p","Normal"],["nospace","No Spacing"],["title","Title"],["subtitle","Subtitle"],["h1","Heading 1"],["h2","Heading 2"],["h3","Heading 3"],["blockquote","Quote"],["emph","Emphasis"],["pre","Code"]])out.push({label:trUI(n),where:S,run:()=>applyStyleKey(k)});
  const X=[["Sort A to Z",H,()=>EXTRA_CMDS.sortParas()],["Document font",H,()=>{const r=$("styleGal").getBoundingClientRect();showMenu(r.left,r.bottom+20,MENUS.docfonts());}],["Paragraph spacing for the whole document",H,()=>{const r=$("styleGal").getBoundingClientRect();showMenu(r.left,r.bottom+20,MENUS.paraspace());}],
    ["Blank Page",I,()=>EXTRA_CMDS.blankpage()],["Shapes",I,()=>shapeDialog()],["Text Box",I,()=>EXTRA_CMDS.textbox()],["Horizontal Line",I,()=>EXTRA_CMDS.hr()],["Date & Time",I,()=>EXTRA_CMDS.date()],["Insert Caption",I,()=>insertCaption()],["Draw with a Pen",I,()=>drawDialog("pen")],["Section Break",L,()=>insertSecBreak("nextPage")],["Page Setup",L,pageSetupDialog],
    ["Reviewing Pane",R,()=>openPanelTab("review")],["Accept All Changes",R,()=>resolveAll(true)],["Reject All Changes",R,()=>resolveAll(false)],["Delete All Comments",R,delAllComments],
    ["Print Layout",V,()=>{document.querySelector('#viewSeg [data-view="print"]').click();}],["Web Layout",V,()=>{document.querySelector('#viewSeg [data-view="web"]').click();}],["Focus",V,()=>EXTRA_CMDS.focus()],["Show Formatting Marks",H,()=>toggleMarks()],
    ["New Blank Document",F,newDoc],["New from Template",F,()=>{openFilePanel();openSub(fileEl.querySelector('[data-k="new"]'),FILE_ITEMS()[0]);}],["Open",F,()=>$("fileIn").click()],["Open Recent",F,showRecentPane],["Bring your Word documents",F,()=>bringDialog(false)],["Save",F,saveCmd],["Save a Copy as Word Document (.docx)",F,()=>exportAs("docx")],["Save as PDF",F,()=>exportAs("pdf")],["Export as Markdown (.md)",F,()=>exportAs("md")],["Print",F,printCmd],["Rename",F,()=>{$("title").focus();$("title").select();}],["Create a Copy",F,dupDoc],["Delete Document",F,deleteDocDialog],["Version History",F,()=>versionsDialog()],["Properties",F,propsDialog],["Options",F,()=>{const r=$("setBtn").getBoundingClientRect();settingsMenu(r.right-260,r.bottom+4);}],
    ["Editing mode",trUI("Mode"),()=>setMode("editing")],["Reviewing mode",trUI("Mode"),()=>setMode("reviewing")],["Viewing mode",trUI("Mode"),()=>setMode("viewing")],
    ["Classic ribbon",trUI("Ribbon"),()=>setRibbon("classic")],["Single line ribbon",trUI("Ribbon"),()=>setRibbon("single")],["Show tabs only",trUI("Ribbon"),()=>setRibbon("tabs")],["Select All",H,()=>EXTRA_CMDS.selectAll()],["Insert table",I,tableDialog],["Your name",trUI("Account"),nameDialog]];
  for(const[l,w,f]of X){const label=trUI(l);if(out.some(o=>o.label===label&&o.where===w))continue;out.push({label,where:w,run:f});}
  return out;};
$("tell").placeholder=trUI(isMac?"Search tools, help and more (Option+Q)":"Search tools, help and more (Alt+Q)");
{const _tr=tellRender;tellRender=function(){_tr();const L=$("tellList");if(L.hidden)return;const q=$("tell").value.trim();if(!q)return;
  // Word for the web also offers help: point at the Help dialog when the search looks like a question
  if(/^(help|how|what|why|帮助|怎么|如何|什么)/i.test(q)&&!L.querySelector(".helprow")){const b=document.createElement("button");b.className="mi helprow";b.dataset.noI18n="";b.textContent=wz("? Help: how this app works","? 帮助：这个应用怎么用");b.onmousedown=e=>e.preventDefault();b.onclick=()=>{tellClose();helpDialog();};const ask=L.querySelector(".askrow");L.insertBefore(b,ask);tellRows.splice(ask?tellRows.length-1:tellRows.length,0,{el:b,run:()=>{tellClose();helpDialog();}});}};}

/* ----- init ----- */
setRibbon(ribbonMode());applyTheme();syncAcct();syncEdSug();syncSepPages();setMarkup(document.body.dataset.markup||"all");
document.body.classList.toggle("hidehf",store.get("hidehf",false)===true);document.body.classList.toggle("hidenotes",store.get("hidenotes",false)===true);syncShow();
setMode(store.get("mode","editing"),true);syncCloud();
if(window.__ZH){const gp=$("glPages");if(gp)gp.textContent="页";}
</script>
