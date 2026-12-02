<script>
"use strict";
/* ============ Word AI Alt layer 4 (f): document features behind the AI rows (page borders, line numbers, endnotes,
   bookmarks, table style options, distribute, pin rows, alt text, custom styles, page number format, columns spacing)
   as edit_document operations Claude can call, their rendering, and their .docx output ============ */

/* ---------- page borders ---------- */
function pgBorder(){const b=cur.pg&&cur.pg.border;if(!b||!b.sides||!b.sides.length)return null;return b;}
function renderPgBorders(){document.querySelectorAll(".pgbd").forEach(x=>x.remove());const b=pgBorder();if(!b||!paged)return;const pgs=[...$("pages").querySelectorAll(".pgx")];
  pgs.forEach((pg,i)=>{if(b.apply==="first"&&i>0)return;if(b.apply==="not_first"&&i===0)return;const d=document.createElement("div");d.className="pgbd";const px=Math.max(1,b.w*PX);const line=`${b.style==="double"?Math.max(3,px*3):px}px ${b.style} ${b.color}`;
    for(const s of b.sides)d.style["border"+s[0].toUpperCase()+s.slice(1)]=line;pg.append(d);});}
{const _pl=paginateLive;paginateLive=function(){_pl();try{renderPgBorders();renderLineNums();}catch(e){console.error(e);}};}

/* ---------- line numbers ---------- */
const lnLayer=document.createElement("div");lnLayer.id="lnLayer";lnLayer.setAttribute("aria-hidden","true");$("sheet").append(lnLayer);
function renderLineNums(){lnLayer.replaceChildren();const ln=cur.pg&&cur.pg.ln;if(!ln||!ln.mode||ln.mode==="none"){lnLayer.hidden=true;return;}lnLayer.hidden=false;
  const sr=$("sheet").getBoundingClientRect();const z=(sr.height/($("sheet").offsetHeight||1))||1;const pr=page.getBoundingClientRect();const by=Math.max(1,ln.by||1);let n=(ln.start||1)-1;let lastPage=-1;const frag=document.createDocumentFragment();
  for(const l of leaves()){if(l.dataset.noln||l.closest(".toc,table"))continue;const r=document.createRange();r.selectNodeContents(l);const tops=[];for(const rc of r.getClientRects()){if(rc.height<2)continue;const t=Math.round(rc.top);if(!tops.some(x=>Math.abs(x.t-t)<3))tops.push({t,h:rc.height});}
    for(const{t,h}of tops){const y=(t-sr.top)/z;if(ln.mode==="restart_page"&&paged){const pi=pageAtY(y);if(pi!==lastPage){n=(ln.start||1)-1;lastPage=pi;}}n++;if(n%by)continue;const s=document.createElement("span");s.textContent=n;s.style.top=y+"px";s.style.height=(h/z)+"px";s.style.left=((pr.left-sr.left)/z-28)+"px";frag.append(s);}}
  lnLayer.append(frag);}
addEventListener("resize",()=>{clearTimeout(W4.lnT);W4.lnT=setTimeout(renderLineNums,200);});

/* ---------- endnotes and bookmarks ---------- */
{const _rn=renderNotes;renderNotes=function(){_rn();const n=$("notes");const all=[...page.querySelectorAll("sup.fn")].filter(e=>!isTcDeleted(e));const fn=all.filter(e=>e.dataset.kind!=="end"),en=all.filter(e=>e.dataset.kind==="end");
  n.replaceChildren();n.hidden=!all.length;const add=(f,i,roman)=>{const d=document.createElement("div");d.dataset.n=roman?["i","ii","iii","iv","v","vi","vii","viii","ix","x"][i]||String(i+1):String(i+1);d.className=roman?"en":"fn";d.textContent=f.dataset.note||ZZ("(empty note — click to write it)","（空注释，点击填写）");d.onclick=()=>editNote(f);n.append(d);};
  fn.forEach((f,i)=>add(f,i,false));if(en.length){const h=document.createElement("div");h.className="enhd";h.textContent=ZZ("Endnotes","尾注");n.append(h);en.forEach((f,i)=>add(f,i,true));}};}
{const _ld=loadDoc;loadDoc=function(d){_ld(d);// Word bookmarks come in as empty anchors: show them as bookmark flags
  page.querySelectorAll("a[id]:not([href])").forEach(a=>{if(a.textContent.trim()||/^_/.test(a.id))return;const b=document.createElement("span");b.className="bm";b.contentEditable="false";b.dataset.name=a.id.slice(0,40);b.title=a.id.slice(0,40);a.replaceWith(b);});
  page.querySelectorAll("tr[data-pin]").forEach(r=>r.classList.add("pinned"));try{renderNotes();}catch{}setTimeout(()=>{renderPgBorders();renderLineNums();},300);};}

/* ---------- operations for Claude ---------- */
const PGB_STYLES=new Set(["solid","dashed","dotted","double"]);
const hexOk=v=>/^#?[0-9a-f]{6}$/i.test(String(v||""))?"#"+String(v).replace("#","").toUpperCase():null;
OPS.page_border=function(o){const was=JSON.stringify(cur.pg&&cur.pg.border||null);const b={...(cur.pg&&cur.pg.border||{w:1,style:"solid",color:"#000000",apply:"whole",sides:[]})};
  if(o.sides!=null){const s=String(o.sides).toLowerCase();if(s==="none"){cur.pg={...pgOf(),...(cur.pg||{}),border:null};markDirty();schedulePg();return{changed:was==="null"?0:1,msg:T("Removed the page border","移除了页面边框")};}
    const all=["top","bottom","left","right"];const add=s==="all"||s==="box"?all:all.includes(s)?[s]:null;if(!add)throw new Error("sides must be all, top, bottom, left, right or none");b.sides=s==="all"||s==="box"?all:[...new Set([...(b.sides||[]),...add])];}
  if(o.weight!=null){const w=+o.weight;if(!(w>0&&w<=6))throw new Error("weight must be 0.25–6 pt");b.w=w;}
  if(o.style!=null){if(!PGB_STYLES.has(String(o.style)))throw new Error("style must be solid, dashed, dotted or double");b.style=String(o.style);}
  if(o.color!=null){const c=hexOk(o.color);if(!c)throw new Error("color must be #rrggbb");b.color=c;}
  if(o.apply_to!=null){const a=String(o.apply_to);if(!["whole","first","not_first"].includes(a))throw new Error("apply_to must be whole, first or not_first");b.apply=a;}
  if(!b.sides||!b.sides.length)b.sides=["top","bottom","left","right"];
  cur.pg={...pgOf(),...(cur.pg||{}),border:b};markDirty();schedulePg();renderPgBorders();const now=JSON.stringify(b);return{changed:now===was?0:1,msg:T(`Page border: ${b.sides.join(", ")}, ${b.w} pt ${b.style} ${b.color}${b.apply!=="whole"?" ("+b.apply.replace("_"," ")+")":""}`,`页面边框：${b.sides.join("、")}，${b.w} 磅 ${b.style} ${b.color}`)};};
OPS.line_numbers=function(o){if(o.suppress!=null){const ls=o.target?targets(o.target):[];if(!ls.length)throw new Error("give a target for suppress");let n=0;for(const l of ls){const was=!!l.dataset.noln;if(o.suppress)l.dataset.noln="1";else delete l.dataset.noln;if(was!==!!o.suppress)n++;}markDirty();renderLineNums();return{changed:n,msg:T(`${o.suppress?"Suppressed":"Restored"} line numbers on ${n} paragraph${n===1?"":"s"}`,`${o.suppress?"禁止":"恢复"}了 ${n} 个段落的行号`)};}
  const was=JSON.stringify(cur.pg&&cur.pg.ln||null);const ln={...(cur.pg&&cur.pg.ln||{mode:"none",start:1,by:1,from:"Auto"})};
  if(o.mode!=null){const m=String(o.mode).toLowerCase();if(!["none","continuous","restart_page","restart_section"].includes(m))throw new Error("mode must be none, continuous, restart_page or restart_section");ln.mode=m;}
  if(o.start!=null){const v=Math.round(+o.start);if(!(v>=1&&v<=32767))throw new Error("start must be 1–32767");ln.start=v;}
  if(o.count_by!=null){const v=Math.round(+o.count_by);if(!(v>=1&&v<=100))throw new Error("count_by must be 1–100");ln.by=v;}
  if(o.from_text!=null)ln.from=String(o.from_text).slice(0,12);
  const eff=x=>!x||!x.mode||x.mode==="none"?"none":JSON.stringify(x);if(eff(ln)===eff(cur.pg&&cur.pg.ln))return{changed:0,msg:T("Line numbers were already like that","行号已经是这样")};cur.pg={...pgOf(),...(cur.pg||{}),ln};markDirty();renderLineNums();const now=JSON.stringify(ln);return{changed:now===was?0:1,msg:T(`Line numbers: ${ln.mode.replace("_"," ")}${ln.mode!=="none"?`, start ${ln.start}, every ${ln.by}`:""}`,`行号：${ln.mode}${ln.mode!=="none"?`，起始 ${ln.start}，间隔 ${ln.by}`:""}`)};};
{const _fn=OPS.footnote;OPS.footnote=function(o){const r=_fn(o);if(String(o.kind||"").toLowerCase()==="endnote"){const all=[...page.querySelectorAll("sup.fn")];const el=all.find(f=>f.dataset.note===String(o.text||"").trim().slice(0,4000)&&!f.dataset.kind);if(el){el.dataset.kind="end";r.msg=T("Added 1 endnote","添加了 1 条尾注");}}try{renderNotes();}catch{}return r;};}
{const _et=OPS.edit_table;OPS.edit_table=function(o){const act=String(o.action||"").toLowerCase();const tb=byId(String(o.table||"").replace(/^table:/,""));
  if(["style_options","distribute_rows","distribute_columns","pin_rows","unpin_rows","alt_text","style"].includes(act)){if(!tb||tb.tagName!=="TABLE")throw new Error("unknown table id");}
  if(act==="style_options"){const map={header_row:"header",total_row:"total",banded_rows:"banded",first_column:"first",last_column:"last",banded_columns:"bandedc"};let n=0;
    for(const[k,d]of Object.entries(map))if(o[k]!=null){const v=!!o[k];const was=tblOpts(tb)[d];tb.dataset["o"+d]=v?"1":"0";if(was!==v)n++;
      if(d==="header"){const first=tb.rows[0];const isTh=first&&[...first.cells].every(c=>c.tagName==="TH");if(v!==isTh&&first)for(const c of[...first.cells]){const x=document.createElement(v?"th":"td");x.innerHTML=c.innerHTML;x.style.cssText=c.style.cssText;if(c.colSpan>1)x.colSpan=c.colSpan;c.replaceWith(x);}}}
    applyTStyle(tb,tb.dataset.tstyle||"grid");return{changed:n,msg:T(`Table style options updated (${n})`,`更新了表格样式选项（${n} 项）`)};}
  if(act==="style"){const k=String(o.style||"");if(!TSTY[k])throw new Error("unknown table style; use one of "+Object.keys(TSTY).join(", "));applyTStyle(tb,k);return{changed:1,msg:T("Applied table style "+k,"应用了表格样式 "+k)};}
  if(act==="distribute_rows"){const rows=[...tb.rows];const h=Math.max(...rows.map(r=>r.offsetHeight))/PX;let n=0;for(const r of rows){const v=h.toFixed(1)+"pt";if(r.style.height!==v){r.style.height=v;n++;}}return{changed:n?1:0,msg:T(`Distributed ${rows.length} rows evenly`,`平均分布了 ${rows.length} 行`)};}
  if(act==="distribute_columns"){const nc=Math.max(...[...tb.rows].map(r=>r.cells.length));if(tb.querySelector("[colspan]:not([colspan='1'])"))throw new Error("this table has merged columns");const w=(100/nc).toFixed(2)+"%";let n=0;for(const r of tb.rows)for(const c of r.cells){if(c.style.width!==w){c.style.width=w;n++;}}tb.style.tableLayout="fixed";return{changed:n?1:0,msg:T(`Distributed ${nc} columns evenly`,`平均分布了 ${nc} 列`)};}
  if(act==="pin_rows"||act==="unpin_rows"){const upto=act==="pin_rows"?Math.max(1,Math.min(tb.rows.length,Math.round(+o.index||1))):0;let n=0;[...tb.rows].forEach((r,i)=>{const want=i<upto;if(!!r.dataset.pin!==want){if(want){r.dataset.pin="1";r.classList.add("pinned");}else{delete r.dataset.pin;r.classList.remove("pinned");}n++;}});
    return{changed:n?1:0,msg:act==="pin_rows"?T(`Pinned rows 1–${upto}: they repeat at the top of each page`,`固定了第 1–${upto} 行：在每页顶部重复`):T("Unpinned the table's rows","取消了表格的固定行")};}
  if(act==="alt_text"){const t=String(o.text||"").trim().slice(0,500),ti=String(o.title||"").trim().slice(0,120);if(!t&&!ti)throw new Error("give text or title");const was=(tb.getAttribute("aria-label")||"")+"|"+(tb.dataset.altTitle||"");if(t)tb.setAttribute("aria-label",t);if(ti)tb.dataset.altTitle=ti;return{changed:was===(tb.getAttribute("aria-label")||"")+"|"+(tb.dataset.altTitle||"")?0:1,msg:T("Set the table's alt text","设置了表格的替换文字")};}
  return _et(o);};}
OPS.create_style=function(o){const name=String(o.name||"").trim().slice(0,60);if(!name)throw new Error("name is empty");const l=byId(o.from_id)||selLeaves()[0];if(!l)throw new Error("unknown block id "+o.from_id);
  const cs=getComputedStyle(l);const css={color:l.style.color||"",fontFamily:l.style.fontFamily||"",fontSize:l.style.fontSize||"",fontWeight:/^(bold|[6-9]00)$/.test(cs.fontWeight)?"bold":"",fontStyle:cs.fontStyle==="italic"?"italic":"",textAlign:l.style.textAlign||"",lineHeight:l.style.lineHeight||"",marginTop:l.style.marginTop||"",marginBottom:l.style.marginBottom||"",backgroundColor:l.style.backgroundColor||""};
  const inner=l.querySelector("span[style],font,b,strong,i,em");if(inner){const ic=inner.style;if(ic.color&&!css.color)css.color=ic.color;if(ic.fontFamily&&!css.fontFamily)css.fontFamily=ic.fontFamily;if(ic.fontSize&&!css.fontSize)css.fontSize=ic.fontSize;}
  const list=(cur.pg&&Array.isArray(cur.pg.cstyles)?cur.pg.cstyles:[]).filter(x=>x&&x.name!==name);list.push({name,css});cur.pg={...pgOf(),...(cur.pg||{}),cstyles:list.slice(-50)};l.dataset.cstyle=name;markDirty();return{changed:1,msg:T(`Created the style “${name}”`,`新建了样式“${name}”`)};};
OPS.reset_styles=function(o){const ls=o.target?targets(o.target):leaves();let n=0;for(const l of ls){const before=l.getAttribute("style")||"";l.removeAttribute("style");delete l.dataset.cstyle;l.querySelectorAll("span[style],font").forEach(s=>{if(s.matches(".cmt,.tc,.eq,.bm"))return;s.removeAttribute("style");if(s.tagName==="FONT"||(s.tagName==="SPAN"&&!s.attributes.length))s.replaceWith(...s.childNodes);});if(before||l.querySelector("[style]"))n++;}return{changed:n,msg:T(`Reset ${n} paragraph${n===1?"":"s"} to the default styles`,`把 ${n} 个段落重置为默认样式`)};};
{const _hn=hfNorm;hfNorm=function(){const h=_hn();const c=cur.hf||{};if(c.pgFmt)h.pgFmt=c.pgFmt;if(c.pgStart)h.pgStart=c.pgStart;return h;};}
{const _hf=OPS.header_footer;OPS.header_footer=function(o){const rest={...o};delete rest.page_format;delete rest.page_start;let r={changed:0,msg:""};if(Object.keys(rest).some(k=>k!=="op"))r=_hf(rest);let extra=0;const h0=JSON.stringify(cur.hf||{});
  if(o.page_format!=null){const f=String(o.page_format);if(!["decimal","lower-roman","upper-roman","lower-alpha","upper-alpha"].includes(f))throw new Error("page_format must be decimal, lower-roman, upper-roman, lower-alpha or upper-alpha");cur.hf={...hfNorm(),...(cur.hf||{}),pgFmt:f};}
  if(o.page_start!=null){const s=Math.max(0,Math.min(9999,Math.round(+o.page_start)||0));cur.hf={...hfNorm(),...(cur.hf||{}),pgStart:s};}
  if(JSON.stringify(cur.hf||{})!==h0){extra=1;markDirty();schedulePg();}
  return{changed:(r.changed||0)+extra,msg:[r.msg,extra?T("Page number format set","设置了页码格式"):""].filter(Boolean).join("; ")};};}
{const _co=OPS.columns;OPS.columns=function(o){const r=_co({...o,count:Math.min(3,Math.max(1,+o.count||1))});const cs=[...page.querySelectorAll(".cols")];const c=cs[cs.length-1];if(c){if(o.side==="left"||o.side==="right")c.dataset.side=o.side;else delete c.dataset.side;if(o.spacing_in!=null){const v=Math.max(0,Math.min(5,+o.spacing_in));c.style.columnGap=(v*72).toFixed(1)+"pt";}if(o.line_between!=null){if(o.line_between)c.dataset.line="1";else delete c.dataset.line;}}return r;};}
// page number format in headers / footers
{const _hff=hfFill;hfFill=function(el,text,i,n){const h=cur.hf||{};const st=h.pgStart>0?h.pgStart:1;const fmt=h.pgFmt||"decimal";const f=v=>{if(fmt==="decimal")return String(v);if(/roman/.test(fmt)){const R=[[1000,"m"],[900,"cm"],[500,"d"],[400,"cd"],[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]];let s="",x=v;for(const[a,b]of R)while(x>=a){s+=b;x-=a;}return fmt==="upper-roman"?s.toUpperCase():s;}let s="",x=v;while(x>0){x--;s=String.fromCharCode(97+x%26)+s;x=Math.floor(x/26);}return fmt==="upper-alpha"?s.toUpperCase():s;};
  const t=text.replace(/\{page\}/g,f(i+st)).replace(/\{pages\}/g,String(n+st-1));return _hff(el,t,i,n);};}

/* ---------- tell Claude about the new operations ---------- */
const W4OPS=`
More operations (Word for the web features):
- {"op":"page_border","sides":"all|top|bottom|left|right|none","weight"?:pt 0.25–6,"style"?:"solid|dashed|dotted|double","color"?:"#rrggbb","apply_to"?:"whole|first|not_first"} page borders (omit sides to restyle the current border).
- {"op":"line_numbers","mode"?:"none|continuous|restart_page|restart_section","start"?:n,"count_by"?:n,"from_text"?:"Auto"} or {"op":"line_numbers","suppress":true|false,"target"} line numbers in the margin.
- {"op":"footnote",...,"kind":"endnote"} adds an endnote instead of a footnote.
- edit_table actions: "style" (with "style": grid-light|plain1..plain5|grid|gridt1..gridt7|listt1..listt7), "style_options" (header_row, total_row, banded_rows, first_column, last_column, banded_columns: true|false), "distribute_rows", "distribute_columns", "pin_rows" (with "index": last pinned row), "unpin_rows", "alt_text" (with "title", "text").
- {"op":"create_style","name","from_id"} saves a paragraph's formatting as a named style and applies it.
- {"op":"reset_styles","target"?} removes direct formatting (Word's default styles).
- header_footer also takes "page_format":"decimal|lower-roman|upper-roman|lower-alpha|upper-alpha" and "page_start":n (0 = continue).
- columns also takes "side":"left|right", "spacing_in":inches, "line_between":bool, "widths_in":[inches for each column] with "spacings_in":[inches after each column except the last] for unequal widths.`;
{const _ap=agentPrompt;agentPrompt=function(q){return _ap(q).replace("Not possible here:",W4OPS+"\nNot possible here:");};}

/* ---------- .docx output helpers (called from the exporter) ---------- */
const bdrXml=(side,css)=>{if(!css||/none/.test(css))return"";const m=String(css).match(/([\d.]+)px\s+(solid|dashed|dotted|double)\s+(.+)$/);if(!m)return"";const px=+m[1],st=m[2];const hex=cssColorHex(m[3])||"000000";const sz=Math.max(2,Math.min(96,Math.round((st==="double"?px/3:px)*0.75*8)));return`<w:${side} w:val="${st==="solid"?"single":st}" w:sz="${sz}" w:space="1" w:color="${hex}"/>`;};
window.w4pBdr=el=>{const s=el.style;if(!s||!(s.borderTop||s.borderBottom||s.borderLeft||s.borderRight))return false;const x=bdrXml("top",s.borderTop)+bdrXml("left",s.borderLeft)+bdrXml("bottom",s.borderBottom)+bdrXml("right",s.borderRight);return x?`<w:pBdr>${x}</w:pBdr>`:false;};
window.w4tcB=td=>{const s=td.style;const x=bdrXml("top",s.borderTop)+bdrXml("left",s.borderLeft)+bdrXml("bottom",s.borderBottom)+bdrXml("right",s.borderRight);const none=["Top","Left","Bottom","Right"].filter(k=>s["border"+k]==="none").map(k=>`<w:${k.toLowerCase()} w:val="nil"/>`).join("");return x||none?`<w:tcBorders>${x}${none}</w:tcBorders>`:"";};
window.w4tcV=td=>{const v=td.style.verticalAlign;return v==="middle"?'<w:vAlign w:val="center"/>':v==="bottom"?'<w:vAlign w:val="bottom"/>':"";};
window.w4tblCap=tbl=>{const t=tbl.dataset?.altTitle,d=tbl.getAttribute?.("aria-label");return(t?`<w:tblCaption w:val="${escH(t)}"/>`:"")+(d?`<w:tblDescription w:val="${escH(d)}"/>`:"");};
window.w4pgB=()=>{const b=pgBorder();if(!b)return[];const sz=Math.max(2,Math.min(96,Math.round(b.w*8)));const v=b.style==="solid"?"single":b.style;const hex=b.color.replace("#","");return[`<w:pgBorders w:offsetFrom="page"${b.apply==="first"?' w:display="firstPage"':b.apply==="not_first"?' w:display="notFirstPage"':""}>${["top","left","bottom","right"].filter(s=>b.sides.includes(s)).map(s=>`<w:${s} w:val="${v}" w:sz="${sz}" w:space="24" w:color="${hex}"/>`).join("")}</w:pgBorders>`];};
window.w4lnN=()=>{const ln=cur.pg&&cur.pg.ln;if(!ln||!ln.mode||ln.mode==="none")return[];return[`<w:lnNumType w:countBy="${ln.by||1}"${(ln.start||1)>1?` w:start="${(ln.start||1)-1}"`:""} w:restart="${ln.mode==="continuous"?"continuous":ln.mode==="restart_section"?"newSection":"newPage"}"${/^\d/.test(ln.from||"")?` w:distance="${Math.round(parseFloat(ln.from)*1440)}"`:""}/>`];};
window.w4pgN=()=>{const h=cur.hf||{};const f={"lower-roman":"lowerRoman","upper-roman":"upperRoman","lower-alpha":"lowerLetter","upper-alpha":"upperLetter"}[h.pgFmt];if(!f&&!(h.pgStart>0))return null;return[`<w:pgNumType${f?` w:fmt="${f}"`:""}${h.pgStart>0?` w:start="${h.pgStart}"`:""}/>`];};
</script>
<script>
"use strict";
/* ---------- .docx in: page borders, line numbers, page number format, table alt text, pinned rows, cell borders and
   vertical alignment (read from the file after the main importer) ---------- */
{const _di=docxImport;docxImport=async function(buf){const r=await _di(buf);try{
  const zip=await JSZip.loadAsync(buf);const f=zip.file("word/document.xml");if(!f)return r;const d=new DOMParser().parseFromString(await f.async("string"),"application/xml");
  const NSW="http://schemas.openxmlformats.org/wordprocessingml/2006/main";const k=(el,n)=>el?[...el.children].find(c=>c.localName===n):null;const a=(el,n)=>el?(el.getAttributeNS(NSW,n)||el.getAttribute("w:"+n)):null;
  const styleOf=v=>v==="double"?"double":/dash/i.test(v||"")?"dashed":/dot/i.test(v||"")?"dotted":"solid";const col=c=>/^[0-9A-F]{6}$/i.test(c||"")?"#"+c.toUpperCase():"#000000";
  const secs=d.getElementsByTagNameNS(NSW,"sectPr");const sp=secs[secs.length-1];
  if(sp){const pb=k(sp,"pgBorders");if(pb){const sides=["top","bottom","left","right"].filter(s=>{const e=k(pb,s);return e&&!/^(none|nil)$/.test(a(e,"val")||"");});if(sides.length){const e=k(pb,sides[0]);r.pg={...(r.pg||{}),border:{sides,w:Math.max(.25,Math.min(6,(+a(e,"sz")||4)/8)),style:styleOf(a(e,"val")),color:col(a(e,"color")),apply:a(pb,"display")==="firstPage"?"first":a(pb,"display")==="notFirstPage"?"not_first":"whole"}};}}
    const ln=k(sp,"lnNumType");if(ln){const rs=a(ln,"restart");r.pg={...(r.pg||{}),ln:{mode:rs==="continuous"?"continuous":rs==="newSection"?"restart_section":"restart_page",start:Math.max(1,(+a(ln,"start")||0)+1),by:Math.max(1,Math.min(100,+a(ln,"countBy")||1)),from:a(ln,"distance")?String((+a(ln,"distance")/1440).toFixed(2)):"Auto"}};}
    const pn=k(sp,"pgNumType");if(pn){const fm={lowerRoman:"lower-roman",upperRoman:"upper-roman",lowerLetter:"lower-alpha",upperLetter:"upper-alpha"}[a(pn,"fmt")];const st=Math.max(0,Math.min(9999,+a(pn,"start")||0));if(fm||st)r.hf={...(r.hf||{}),...(fm?{pgFmt:fm}:{}),...(st?{pgStart:st}:{})};}}
  const topT=[...d.getElementsByTagNameNS(NSW,"tbl")].filter(t=>{for(let p=t.parentNode;p;p=p.parentNode){if(p.localName==="tbl")return false;}return true;});
  if(topT.length&&r.html){const div=document.createElement("div");div.innerHTML=r.html;const htmlT=[...div.querySelectorAll("table")].filter(t=>!t.parentElement.closest("table"));
    topT.forEach((xt,i)=>{const ht=htmlT[i];if(!ht)return;const tp=k(xt,"tblPr");const cap=a(k(tp,"tblCaption"),"val"),desc=a(k(tp,"tblDescription"),"val");if(cap)ht.dataset.altTitle=cap.slice(0,120);if(desc)ht.setAttribute("aria-label",desc.slice(0,500));
      const xr=[...xt.children].filter(c=>c.localName==="tr");const hr=[...ht.rows];xr.forEach((tr,ri)=>{const row=hr[ri];if(!row)return;if(k(k(tr,"trPr"),"tblHeader")&&ri<hr.length-1){row.dataset.pin="1";row.classList.add("pinned");}
        const tcs=[...tr.children].filter(c=>c.localName==="tc"&&a(k(k(c,"tcPr"),"vMerge"),"val")!=="continue"&&!(k(k(c,"tcPr"),"vMerge")&&!a(k(k(c,"tcPr"),"vMerge"),"val")));
        tcs.forEach((tc,ci)=>{const cell=row.cells[ci];if(!cell)return;const pr=k(tc,"tcPr");const va=a(k(pr,"vAlign"),"val");if(va==="center")cell.style.verticalAlign="middle";else if(va==="bottom")cell.style.verticalAlign="bottom";
          const tb=k(pr,"tcBorders");if(tb)for(const s of["top","left","bottom","right"]){const e=k(tb,s);if(!e)continue;const v=a(e,"val");if(/^(none|nil)$/.test(v||"")){cell.style["border"+s[0].toUpperCase()+s.slice(1)]="none";continue;}const sz=(+a(e,"sz")||4)/8;cell.style["border"+s[0].toUpperCase()+s.slice(1)]=`${Math.max(1,(v==="double"?sz*3:sz)*96/72).toFixed(2)}px ${styleOf(v)} ${col(a(e,"color"))}`;}});});});
    r.html=div.innerHTML;}
}catch(e){console.warn(e);}return r;};}
</script>
