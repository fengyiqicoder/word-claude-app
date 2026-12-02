<script>
"use strict";
/* ============ QA r2 (independent QA, 2026-12-01) ============ */
/* More Columns: per-column widths / spacings, line between and spacing are kept in the page and written to / read from .docx (w:cols) */
var qaColsEl=null;
function qaNums(v,n){const a=String(v||"").split(",").map(Number);return a.length===n&&a.every(x=>isFinite(x)&&x>=0&&x<=22)?a:null;}
function qaColsXml(n){const c=qaColsEl;const tw=x=>Math.max(0,Math.min(31680,Math.round(x*1440)));let sp=720;
  if(c){const g=parseFloat(c.style.columnGap);if(isFinite(g)&&g>=0)sp=Math.min(31680,Math.round(g*20));}
  const sep=c&&c.dataset.line?' w:sep="1"':"";let ws=c?qaNums(c.dataset.widths,n):null;const ss=c?qaNums(c.dataset.spaces,n-1):null;
  if(!ws&&c&&(c.dataset.side==="left"||c.dataset.side==="right")&&n===2){try{const g=pgOf();const cw=(g.w-g.l-g.r)/72,s=sp/1440,nar=(cw-s)/3;ws=c.dataset.side==="left"?[nar,cw-s-nar]:[cw-s-nar,nar];}catch{}}
  if(ws&&ws.every(v=>v>0))return`<w:cols w:num="${n}" w:space="${sp}"${sep} w:equalWidth="0">`+ws.map((w,i)=>`<w:col w:w="${tw(w)}"${i<n-1?` w:space="${ss?tw(ss[i]):sp}"`:""}/>`).join("")+"</w:cols>";
  return`<w:cols w:num="${n}" w:space="${sp}"${sep}/>`;}
function qaColsAttrs(sp){try{const c=kid(sp,"cols");if(!c)return"";let a="";const num=x=>{const v=parseFloat(x);return isFinite(v)&&v>=0&&v<=31680?v:null;};
  const s=num(wa(c,"space"));if(s!=null)a+=` style="column-gap:${(s/20).toFixed(1)}pt"`;if(/^(1|true|on)$/i.test(wa(c,"sep")||""))a+=' data-line="1"';
  const cols=[...c.children].filter(x=>x.localName==="col");if(cols.length>1&&/^(0|false|off)$/i.test(wa(c,"equalWidth")||"")){const w=cols.map(x=>num(wa(x,"w"))),g=cols.slice(0,-1).map(x=>num(wa(x,"space"))??(s??720));
    if(w.every(v=>v>0))a+=` data-widths="${w.map(v=>(v/1440).toFixed(3)).join(",")}" data-spaces="${g.map(v=>(v/1440).toFixed(3)).join(",")}"`;}
  return a;}catch{return"";}}
{const _co=OPS.columns;OPS.columns=function(o){const r=_co(o);const cs=[...page.querySelectorAll(".cols")];const c=cs[cs.length-1];
  if(c){const n=+c.dataset.cols||1;const w=Array.isArray(o.widths_in)?o.widths_in.map(Number):null;const s=Array.isArray(o.spacings_in)?o.spacings_in.map(Number):null;
    if(w&&w.length===n&&w.every(v=>isFinite(v)&&v>0&&v<=22)){c.dataset.widths=w.map(v=>v.toFixed(3)).join(",");c.dataset.spaces=(s&&s.length>=n-1&&s.slice(0,n-1).every(v=>isFinite(v)&&v>=0&&v<=22)?s.slice(0,n-1):Array(n-1).fill(+o.spacing_in||0.5)).map(v=>(+v).toFixed(3)).join(",");if(r&&typeof r==="object"){r.changed=1;r.msg=(r.msg||"")+T(" with set column widths"," 并设置了栏宽");}}
    else if(o.count!=null){delete c.dataset.widths;delete c.dataset.spaces;}}
  return r;};}
/* localStorage blocked or full while IndexedDB works: the document list (kept in localStorage) could not be written, so a document
   reported "Saved on this computer" was missing from the start page after reopening. The list now also comes from IndexedDB. */
function qaLsWritable(){try{localStorage.setItem("aidoc.__w","1");localStorage.removeItem("aidoc.__w");return true;}catch{return false;}}
let qaIdbIdx=[];
{const _sx=syncIndex;syncIndex=function(){if(qaLsWritable())return _sx.apply(this,arguments);const m=new Map();for(const d of [...qaIdbIdx,...index])if(d&&typeof d.id==="string"){const o=m.get(d.id);if(!o||(+d.updated||0)>=(+o.updated||0))m.set(d.id,d);}index=[...m.values()].sort((a,b)=>(+b.updated||0)-(+a.updated||0));};}
{const _dd=dbDel;dbDel=async function(id){qaIdbIdx=qaIdbIdx.filter(d=>d.id!==id);return _dd.apply(this,arguments);};}
(async()=>{if(qaLsWritable())return;try{await idbReady;if(!idb)return;const all=await new Promise(res=>{try{const r=idb.transaction("docs").objectStore("docs").getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>res([]);}catch{res([])}});
  qaIdbIdx=all.filter(d=>d&&typeof d.id==="string").map(d=>({id:d.id,title:String(d.title||"").slice(0,200),updated:+d.updated||0,words:0}));if(!qaIdbIdx.length)return;syncIndex();
  try{if(!$("startPage").hidden)spRender();}catch{}try{renderRecent();}catch{}}catch{}})();
/* Word for the web puts the primary button first: [OK] [Cancel], [Insert] [Cancel] — every dialog footer */
function qaFootOrder(root){for(const f of (root||document).querySelectorAll(".foot")){const c=[...f.children].find(b=>b.matches("[data-close]")||/^(stCancel|w4cancel)$/.test(b.id));const p=[...f.children].filter(b=>b.classList.contains("pri"));if(c&&p.length&&p.every(x=>x.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_PRECEDING))c.before(...p);}}
{const _od=openDlg;openDlg=function(){const r=_od.apply(this,arguments);try{qaFootOrder($("dlg"));}catch{}return r;};}
/* Navigation pane: Filter sits right after the search box (Word: search box, Clear, Filter ▾, then ↑ ↓) */
{const fx=()=>{const f=$("nfFilter"),pv=$("findPrev");if(f&&pv&&f.parentElement===pv.parentElement&&(pv.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_FOLLOWING))pv.before(f);};fx();new MutationObserver(fx).observe($("side"),{childList:true,subtree:true});}
/* zh: Word's own labels where one English word has different Chinese names by place (Review: 上一条/下一条, Header & Footer: 上一页/下一页) */
function qaZhNav(){if(!window.__ZH)return;const L={prevChange:"上一条",nextChange:"下一条",w4hfPrev:"上一页",w4hfNext:"下一页"};
  for(const[c,z]of Object.entries(L))document.querySelectorAll(`[data-cmd="${c}"]`).forEach(b=>{b.dataset.noI18n="";if(b.getAttribute("aria-label")!==z){b.title=z;b.setAttribute("aria-label",z);}const lb=b.querySelector(".lb");if(lb&&lb.textContent!==z)lb.textContent=z;});}
qaZhNav();setTimeout(qaZhNav,0);
/* Undo: text typed within 0.8 s after an Undo / Redo joined the "typing burst" whose checkpoint the Undo had just used, so it could never
   be undone. A restore, a click or a caret move now starts a new undo step (Word). */
{const reset=()=>{clearTimeout(burstT);burstT=null;};const _rs=restore;restore=function(){reset();const x=_rs.apply(this,arguments);reset();return x;};
  page.addEventListener("mousedown",reset,true);page.addEventListener("keydown",e=>{if(/^(Arrow|Home$|End$|Page)/.test(e.key))reset();},true);}
/* a click in the page margin (white paper around the text) puts the caret on the nearest line, as in Word; typing used to go nowhere */
document.addEventListener("mousedown",e=>{try{if(e.button!==0||e.detail>1||docMode==="viewing")return;const t=e.target;if(!(t instanceof Element))return;const sh=t.closest(".sheet");if(!sh||page.contains(t)||t.closest("button,input,select,textarea,a,[contenteditable],.pghf,.pgfnbox,.noteed,.bmflag,.vrl,.imgbar,#imgHandle,.lnlayer,#notes"))return;
  const pr=page.getBoundingClientRect();if(!pr.height)return;const x=Math.min(pr.right-2,Math.max(pr.left+2,e.clientX)),y=Math.min(pr.bottom-2,Math.max(pr.top+2,e.clientY));const r=document.caretRangeFromPoint?document.caretRangeFromPoint(x,y):null;
  if(r&&page.contains(r.startContainer)){e.preventDefault();page.focus({preventScroll:true});const s=getSelection();s.removeAllRanges();s.addRange(r);}}catch{}},true);
</script>
