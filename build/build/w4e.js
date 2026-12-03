<script>
"use strict";
/* ============ Word AI Alt layer 4 (e): start page (launch state), App launcher, File menu, context menus, mini toolbar,
   Claude where Word puts Copilot, shortcuts ============ */

/* ---------- extra bundled templates (our own text) ---------- */
Object.assign(TEMPLATES,window.__ZH?{
  invoice:{n:"发票",d:"商品明细与合计",make:()=>({title:"发票",pg:{w:595.3,h:841.9,t:54,b:54,l:54,r:54,hd:30,fd:30},hf:null,html:`<h1 data-style="Title">发票</h1><p>发票编号：INV-0001　开票日期：${new Date().toLocaleDateString("zh-CN")}</p><p><b>开票方：</b>你的公司名称，地址，电话</p><p><b>收票方：</b>客户名称，地址</p><table><tbody><tr><th>项目</th><th>数量</th><th>单价</th><th>金额</th></tr><tr><td>服务或商品说明</td><td>1</td><td>¥0.00</td><td>¥0.00</td></tr><tr><td><br></td><td><br></td><td><br></td><td><br></td></tr><tr><td><b>合计</b></td><td><br></td><td><br></td><td><b>¥0.00</b></td></tr></tbody></table><p>付款方式：银行转账。请在 30 天内付款。</p>`})},
  paper:{n:"论文",d:"标题、摘要、正文、参考文献",make:()=>({title:"论文",pg:{w:595.3,h:841.9,t:72,b:72,l:90,r:90,hd:36,fd:36},hf:{header:"",footer:"{page}",hAlign:"left",fAlign:"center"},html:`<h1 data-style="Title" style="text-align:center">论文题目</h1><p style="text-align:center">作者姓名　·　单位</p><h2>摘要</h2><p>用 200 字左右概括研究问题、方法和结论。</p><h2>1　引言</h2><p>说明研究背景和意义。</p><h2>2　方法</h2><p>描述研究方法。</p><h2>3　结果与讨论</h2><p>呈现结果并讨论。</p><h2>参考文献</h2><p>[1] 作者. 题名[J]. 刊名, 年, 卷(期): 页码.</p>`})},
  flyer:{n:"传单",d:"醒目的标题和要点",make:()=>({title:"传单",pg:{w:595.3,h:841.9,t:54,b:54,l:54,r:54,hd:30,fd:30},hf:null,html:`<h1 data-style="Title" style="text-align:center;font-size:40pt;color:#156082">活动名称</h1><p style="text-align:center;font-size:18pt">日期 · 时间 · 地点</p><p style="text-align:center"><br></p><ul><li>亮点一</li><li>亮点二</li><li>亮点三</li></ul><p style="text-align:center;font-size:16pt"><b>欢迎参加！</b> 联系方式：xxx</p>`})}}:{
  invoice:{n:"Invoice",d:"Line items and a total",make:()=>({title:"Invoice",pg:{w:612,h:792,t:54,b:54,l:54,r:54,hd:30,fd:30},hf:null,html:`<h1 data-style="Title">Invoice</h1><p>Invoice no. INV-0001 · Date: ${new Date().toLocaleDateString("en-US")}</p><p><b>From:</b> Your Company, address, phone</p><p><b>Bill to:</b> Client name, address</p><table><tbody><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr><tr><td>Service or product</td><td>1</td><td>$0.00</td><td>$0.00</td></tr><tr><td><br></td><td><br></td><td><br></td><td><br></td></tr><tr><td><b>Total</b></td><td><br></td><td><br></td><td><b>$0.00</b></td></tr></tbody></table><p>Payment terms: due within 30 days. Thank you for your business.</p>`})},
  paper:{n:"Research paper",d:"Title, abstract, sections, references",make:()=>({title:"Research paper",pg:{w:612,h:792,t:72,b:72,l:72,r:72,hd:36,fd:36},hf:{header:"Short title","footer":"",hAlign:"right",fAlign:"center"},html:`<h1 data-style="Title" style="text-align:center">Title of the Paper</h1><p style="text-align:center">Author Name · Institution</p><h2>Abstract</h2><p>Summarize the question, method and findings in about 150 words.</p><h2>Introduction</h2><p>Background and why it matters.</p><h2>Method</h2><p>How the work was done.</p><h2>Results and Discussion</h2><p>What you found and what it means.</p><h2>References</h2><p>Author, A. (Year). Title. <i>Journal</i>, volume(issue), pages.</p>`})},
  flyer:{n:"Flyer",d:"Big headline and highlights",make:()=>({title:"Flyer",pg:{w:612,h:792,t:54,b:54,l:54,r:54,hd:30,fd:30},hf:null,html:`<h1 data-style="Title" style="text-align:center;font-size:40pt;color:#156082">Event Name</h1><p style="text-align:center;font-size:18pt">Date · Time · Place</p><p style="text-align:center"><br></p><ul><li>Highlight one</li><li>Highlight two</li><li>Highlight three</li></ul><p style="text-align:center;font-size:16pt"><b>Everyone welcome!</b> Contact: you@example.com</p>`})}});
const TCATS=[["suggested","Suggested","建议",["resume","letter","report","notes","invoice","paper","flyer"]],["resumes","Resumes","简历",["resume","letter"]],["invoices","Invoices","发票",["invoice"]],["papers","Papers and reports","论文和报告",["paper","report"]],["flyers","Flyers","传单",["flyer"]],["meeting","Meeting notes","会议笔记",["notes"]],["letters","Letters","信函",["letter"]]];

/* ---------- start page ---------- */
const SP=document.createElement("div");SP.id="startPage";SP.hidden=true;SP.setAttribute("role","main");document.body.append(SP);
W4.favs=()=>{const f=store.get("w4fav",[]);return Array.isArray(f)?f.filter(x=>typeof x==="string"):[];};
function spRender(){syncIndex();const name=($("myName").value||"").trim();const ini=name?[...name][0].toUpperCase():"";
  const inst=$("installSlot").querySelector("button");
  SP.innerHTML=`<header class="sptop"><button class="ic waffle" id="spWaffle" title="${escH(trUI("App launcher"))}" aria-label="${escH(trUI("App launcher"))}">${$("waffleBtn").innerHTML}</button><span class="spname">${$("homeLink")?$("homeLink").innerHTML:""}<b>${escH(ZZ("Word AI Alt","Word AI 替代"))}</b></span><span class="grow"></span><button class="ic" id="spSet" title="${escH(trUI("Settings"))}" aria-label="${escH(trUI("Settings"))}">${$("setBtn").innerHTML}</button><button class="ic acct" id="spAcct" title="${escH(trUI("Account manager"))}" aria-label="${escH(trUI("Account manager"))}">${escH(ini)||$("acctIn").innerHTML}</button></header>
  <div class="spbody"><h1 class="sph1" data-no-i18n></h1>
   <div class="spbig"><button class="spb" id="spBlank"><span class="spbi">＋</span><span>${escH(ZZ("Create blank document","创建空白文档"))}</span></button><button class="spb" id="spOpen"><span class="spbi">⇪</span><span>${escH(ZZ("Open from this device","从此设备打开"))}</span></button></div>
   <section id="spJump"></section>
   <section><h2>${escH(ZZ("Create with a template","使用模板创建"))}</h2><div class="spchips" role="tablist">${TCATS.map(([k,n,z],i)=>`<button data-tc="${k}" class="${i?"":"on"}" role="tab">${escH(ZZ(n,z))}</button>`).join("")}<span class="grow"></span><input id="spTq" type="search" placeholder="${escH(ZZ("Search templates","搜索模板"))}" aria-label="${escH(ZZ("Search templates","搜索模板"))}"></div>
    <div class="spcar"><button class="ic spnav" id="spPrev" title="${escH(ZZ("Previous","上一个"))}" aria-label="${escH(ZZ("Previous","上一个"))}">‹</button><div class="spcards" id="spCards"></div><button class="ic spnav" id="spNext" title="${escH(ZZ("Next","下一个"))}" aria-label="${escH(ZZ("Next","下一个"))}">›</button></div></section>
   <section><h2>${escH(ZZ("My documents","我的文档"))}</h2><div class="sptabs"><button data-dt="recent" class="on">${escH(ZZ("Recent","最近"))}</button><button data-dt="fav">${escH(ZZ("Favorites","收藏夹"))}</button><span class="grow"></span><input id="spFq" type="search" placeholder="${escH(ZZ("Filter by name","按名称筛选"))}" aria-label="${escH(ZZ("Filter by name","按名称筛选"))}"></div>
    <table class="spdocs"><thead><tr><th>${escH(ZZ("Name","姓名"))}</th><th><button id="spSort">${escH(ZZ("Opened","已打开"))} ▾</button></th><th>${escH(ZZ("Owner","所有者"))}</th><th></th></tr></thead><tbody id="spRows"></tbody></table><button class="btn link" id="spAll">${escH(ZZ("Show all documents","显示所有文档"))}</button></section>
   <footer class="spfoot">${inst?`<button class="btn link" id="spInst">${escH(ZZ("Install as app","安装为 app"))}</button>`:""}<span class="grow"></span><span class="sub2">${escH(ZZ("Everything here is stored on this computer.","这里的一切都保存在这台电脑上。"))}</span></footer></div>`;
  SP.querySelector(".sph1").textContent=name?ZZ(`Welcome, ${name}!`,`欢迎，${name}！`):ZZ("Welcome!","欢迎！");
  // jump back in
  const last=index[0];const J=$("spJump");if(last){J.innerHTML=`<h2>${escH(ZZ("Jump back in","跳转回"))}</h2><div class="spjump"><span class="spdi">W</span><div class="t"><b data-no-i18n></b><small></small></div><button class="btn pri" id="spJOpen">${escH(ZZ("Open","打开"))}</button></div>`;J.querySelector("b").textContent=last.title||UNTITLED;J.querySelector("small").textContent=ZZ("You opened this ","你于 ")+ago(last.updated)+ZZ(""," 打开过");$("spJOpen").onclick=()=>spOpenDoc(last.id);}
  // templates
  let cat="suggested",off=0;const cards=()=>{const q=$("spTq").value.trim().toLowerCase();let keys=TCATS.find(c=>c[0]===cat)[3];if(q)keys=Object.keys(TEMPLATES).filter(k=>(TEMPLATES[k].n+" "+TEMPLATES[k].d).toLowerCase().includes(q));
    const C=$("spCards");C.replaceChildren();const all=[...(cat==="suggested"&&!q?["__draft"]:[]),...keys.filter(k=>TEMPLATES[k])];const per=Math.max(1,Math.floor((C.clientWidth||900)/178));off=Math.max(0,Math.min(off,all.length-per));
    for(const k of all.slice(off,off+per)){const b=document.createElement("button");b.className="spcard";if(k==="__draft"){b.classList.add("ai");b.innerHTML=`<span class="thumb"><span class="g">✦</span></span><b>${escH(ZZ("Draft with Claude","用 Claude 起草"))}</b><small>${escH(ZZ("Describe it; Claude writes the first draft","描述需求，Claude 写出初稿"))}</small>`;b.onclick=()=>{spLeave();newDoc().then(()=>setTimeout(()=>W4.draftBar(true),150));};}
      else{const t=TEMPLATES[k];b.innerHTML=`<span class="thumb tpl-${k}"><i></i><i></i><i></i><i></i></span><b></b><small></small>`;b.querySelector("b").textContent=t.n;b.querySelector("small").textContent=t.d;b.onclick=()=>{spLeave();newFromTemplate(k);};}C.append(b);}
    if(!all.length){const p=document.createElement("p");p.className="sub2";p.textContent=ZZ("No templates match.","没有匹配的模板。");C.append(p);}
    $("spPrev").style.visibility=off>0?"visible":"hidden";$("spNext").style.visibility=off+per<all.length?"visible":"hidden";};
  SP.querySelectorAll("[data-tc]").forEach(b=>b.onclick=()=>{cat=b.dataset.tc;off=0;SP.querySelectorAll("[data-tc]").forEach(x=>x.classList.toggle("on",x===b));cards();});
  $("spTq").oninput=()=>{off=0;cards();};$("spPrev").onclick=()=>{off-=3;cards();};$("spNext").onclick=()=>{off+=3;cards();};requestAnimationFrame(cards);
  // documents
  let dtab="recent",asc=false,all=false;const rows=()=>{const q=$("spFq").value.trim().toLowerCase();const fav=W4.favs();let list=index.slice();if(dtab==="fav")list=list.filter(d=>fav.includes(d.id));if(q)list=list.filter(d=>(d.title||"").toLowerCase().includes(q));list.sort((a,b)=>asc?a.updated-b.updated:b.updated-a.updated);
    const R=$("spRows");R.replaceChildren();const shown=all?list:list.slice(0,8);$("spAll").hidden=all||list.length<=8;
    if(!shown.length){const tr=document.createElement("tr");tr.className="empty";const td=document.createElement("td");td.colSpan=4;td.textContent=dtab==="fav"?ZZ("Documents you mark with ☆ appear here.","用 ☆ 标记的文档会显示在这里。"):ZZ("Documents you create or open appear here.","你新建或打开的文档会显示在这里。");tr.append(td);R.append(tr);}
    for(const d of shown){const tr=document.createElement("tr");tr.tabIndex=0;tr.innerHTML=`<td class="nm"><span class="spdi">W</span><span data-no-i18n></span></td><td class="op"></td><td class="ow" data-no-i18n></td><td class="ac"><button class="ic fav${fav.includes(d.id)?" on":""}" title="${escH(ZZ("Favorite","收藏"))}" aria-label="${escH(ZZ("Favorite","收藏"))}">${fav.includes(d.id)?"★":"☆"}</button><button class="ic more" title="${escH(ZZ("More actions","更多操作"))}" aria-label="${escH(ZZ("More actions","更多操作"))}">…</button></td>`;
      tr.querySelector(".nm span:last-child").textContent=d.title||UNTITLED;tr.querySelector(".op").textContent=ago(d.updated);tr.querySelector(".ow").textContent=name||ZZ("Me","我");
      tr.onclick=e=>{if(e.target.closest(".ac"))return;spOpenDoc(d.id);};tr.onkeydown=e=>{if(e.key==="Enter"&&e.target===tr)spOpenDoc(d.id);};
      tr.querySelector(".fav").onclick=()=>{const f=W4.favs();store.set("w4fav",f.includes(d.id)?f.filter(x=>x!==d.id):[...f,d.id]);rows();};
      tr.querySelector(".more").onclick=e=>w4open(e.currentTarget,[{t:"Open",fn:()=>spOpenDoc(d.id)},{t:"Rename",fn:()=>spRename(d)},{t:"Download a copy",fn:async()=>{await spOpenDoc(d.id);exportAs("docx");}},{t:"Delete",fn:()=>spDelete(d)}]);R.append(tr);}};
  SP.querySelectorAll("[data-dt]").forEach(b=>b.onclick=()=>{dtab=b.dataset.dt;SP.querySelectorAll("[data-dt]").forEach(x=>x.classList.toggle("on",x===b));rows();});
  $("spFq").oninput=rows;$("spSort").onclick=()=>{asc=!asc;$("spSort").textContent=ZZ("Opened","已打开")+(asc?" ▴":" ▾");rows();};$("spAll").onclick=()=>{all=true;rows();};rows();
  $("spBlank").onclick=()=>{spLeave();newDoc();};$("spOpen").onclick=()=>$("fileIn").click();
  $("spWaffle").onclick=e=>launcher(e.currentTarget);$("spSet").onclick=()=>{spLeave();$("setBtn").click();};$("spAcct").onclick=e=>acctCard(e.currentTarget);
  if($("spInst"))$("spInst").onclick=()=>$("installSlot").querySelector("button")?.click();}
async function spOpenDoc(id){spLeave();if(id===cur.id){page.focus();return;}await openRecent(id);}
function spRename(d){w4dlg(ZZ("Rename","重命名"),[{id:"rnT",label:ZZ("Name","名称"),value:d.title||""}],async o=>{const t=String(o.rnT||"").trim().slice(0,200);if(!t)return;if(d.id===cur.id){setTitle(t);markDirty();await saveNow();}else{const rec=await dbGet(d.id);if(rec){rec.title=t;await dbPut(rec);}}syncIndex();const m=index.find(x=>x.id===d.id);if(m){m.title=t;saveIndex();}spRender();});}
function spDelete(d){openDlg(`<h2>${escH(ZZ("Delete this document?","删除这个文档？"))}</h2><p class="sub2"></p><div class="foot"><button class="btn" data-close>${escH(ZZ("Cancel","取消"))}</button><button class="btn pri danger" id="spDel">${escH(ZZ("Delete","删除"))}</button></div>`);$("dlg").querySelector(".sub2").textContent=ZZ(`“${d.title}” will be removed from this computer. You can undo this right after.`,`“${d.title}”会从这台电脑上删除，删除后可以马上撤销。`);
  $("spDel").onclick=async()=>{closeDlg();const rec=await dbGet(d.id);syncIndex();index=index.filter(x=>x.id!==d.id);saveIndex();await dbDel(d.id);if(d.id===cur.id){dirty=false;loadDoc({});}spRender();toast(ZZ(`Deleted “${d.title}”.`,`已删除“${d.title}”。`),ZZ("Undo","撤销"),async()=>{if(rec){await dbPut(rec);syncIndex();index.unshift({id:rec.id,title:rec.title,updated:rec.updated,words:d.words||0});saveIndex();spRender();}},8000);};}
function spShow(){closeFloats();w4close(0);try{closeFilePanel();}catch{}spRender();SP.hidden=false;document.body.classList.add("onstart");
  // first run: the "Bring your Word documents" step sits on the start page (skippable; later in File › Open)
  if(!store.get("welcomed",false)&&!index.length){try{bringCard();}catch{}const c=$("bringCard");if(c)SP.querySelector(".sph1").after(c);}
  $("spBlank")?.focus();}
function spLeave(){SP.hidden=true;document.body.classList.remove("onstart");try{sessionStorage.setItem("aidoc.inEditor","1");}catch{}}
W4.showStart=spShow;W4.leaveStart=spLeave;
showRecentPane=function(){spShow();};
{const _nd=newDoc;newDoc=async function(){spLeave();return _nd.apply(this,arguments);};const _nt=newFromTemplate;newFromTemplate=async function(k){spLeave();return _nt(k);};}
{const _im=importMany;importMany=async function(fs){spLeave();return _im(fs);};}
// launch state: Word for the web opens on its start page; a reload of the editor stays in the editor
(()=>{let inEd=false;try{inEd=sessionStorage.getItem("aidoc.inEditor")==="1";}catch{}if(!inEd)setTimeout(spShow,0);})();
// a file opened from anywhere leaves the start page
{const _of=openFile;openFile=async function(f){spLeave();return _of(f);};}
addEventListener("drop",()=>{if(!SP.hidden)spLeave();},true);
$("homeLink").onclick=spShow;$("tell").placeholder=trUI(isMac?"Search for tools, help, and more (Option + Q)":"Search for tools, help, and more (Alt + Q)");$("tell").setAttribute("aria-label",$("tell").placeholder);$("homeLink").onkeydown=e=>{if(e.key==="Enter")spShow();};

/* ---------- App launcher (local: this app's Home and Create ▸ Document) ---------- */
function launcher(anchor){w4open(anchor,[{hd:ZZ("Apps","应用")},{t:ZZ("Word AI Alt","Word AI 替代"),d:"  "+ZZ("Home","主页"),fn:spShow},{sep:1},{hd:ZZ("Create","创建")},{t:"Document",fn:()=>{spLeave();newDoc();}}]);}
$("waffleBtn").onclick=e=>{e.stopImmediatePropagation();launcher(e.currentTarget);};
function acctCard(anchor){const n=($("myName").value||"").trim();w4open(anchor,[{hd:(n||trUI("You"))+ZZ(" · local profile"," · 本机资料")},{t:"Change your name…",fn:nameDialog},{t:ZZ("No account: documents stay on this computer","无需账户：文档只保存在这台电脑上"),fn:()=>{}}],{alignRight:true});}
$("acctBtn").onclick=e=>{e.stopImmediatePropagation();acctCard(e.currentTarget);};

/* ---------- saved status (cloud icon slot): Saved on this device ---------- */
$("savedBtn").onclick=e=>{e.stopImmediatePropagation();const t=$("saved").textContent;w4open(e.currentTarget,[{hd:(/Saved|已保存/.test(t)?ZZ("Saved on this device","已保存在此设备上"):t)+(lastSaveAt?" · "+new Date(lastSaveAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"")},{t:ZZ("Location: This computer › Word AI Alt library","位置：这台电脑 › Word AI 替代文档库"),fn:spShow},{t:"Version History",fn:()=>versionsDialog()}]);};

/* ---------- File menu (Word for the web's drop-down with fly-outs) ---------- */
openFilePanel=function(){const r=$("fileTab");$("fileTab").classList.add("open");
  const recent=()=>{syncIndex();return index.slice(0,6).map(d=>({t:d.title||UNTITLED,noI18n:true,d:"  "+ago(d.updated),fn:()=>spOpenDoc(d.id)}));};
  const st=$("saved").textContent;
  w4open(r,[{t:/Saved|已保存/.test(st)?ZZ("Saved on this device","已保存在此设备上"):st,cls:"fstat",sub:()=>[{hd:ZZ("Location","位置")},{t:ZZ("This computer › Word AI Alt library","这台电脑 › Word AI 替代文档库"),fn:spShow}]},{sep:1},
    {t:"New",sub:()=>[{t:"Blank document",fn:()=>{spLeave();newDoc();}},{t:"Browse templates",fn:spShow}]},
    {t:"Open",sub:()=>[...recent(),{sep:1},{t:"View all files",fn:spShow},{t:"Open files from this device",k:"⌘O",fn:()=>$("fileIn").click()},{t:"Bring your Word documents…",fn:()=>bringDialog(false)}]},
    {t:"Share",sub:()=>[{t:"Share",fn:shareDlg}]},
    {t:"Create a Copy",sub:()=>[{t:"Create a copy",d:"  "+ZZ("in this computer's library","保存在这台电脑的文档库"),fn:()=>dupDoc()},{t:"Download a copy",fn:()=>exportAs("docx")}]},
    {t:"Export",sub:()=>[{t:"Download as PDF",fn:()=>exportAs("pdf")},{t:"Download as PDF with comments",fn:()=>W4.pdfWithComments()},{t:"Download as Markdown",fn:()=>exportAs("md")}]},
    {t:"Print",k:"⌘P",fn:printCmd},{sep:1},
    {t:"Rename",fn:()=>{const t=$("title");t.focus();t.select();}},{t:"Version History",fn:()=>versionsDialog()},{t:"Delete",fn:deleteDocDialog},
    {t:"Info",sub:()=>[{t:ZZ("Location: This computer › Documents","位置：这台电脑 › 文档"),fn:spShow},{t:ZZ("Build ","内部版本 ")+"2026.11.30",fn:()=>{}},{t:"Third-party notices",fn:thirdParty},{t:"Privacy",fn:privacyDlg},{sep:1},
      {t:"Always open view-only",on:!!(cur.id&&(store.get("w4viewOnly",[])||[]).includes(cur.id)),fn:()=>{if(!cur.id){toast(ZZ("Start writing first.","请先开始写作。"));return;}const a=store.get("w4viewOnly",[])||[];store.set("w4viewOnly",a.includes(cur.id)?a.filter(x=>x!==cur.id):[...a,cur.id]);toast(a.includes(cur.id)?ZZ("This document opens for editing again.","这个文档将恢复为可编辑打开。"):ZZ("This document will open in Viewing mode.","这个文档将以查看模式打开。"));}},
      {t:"Properties",fn:propsDialog}]}],{kbd:true});
  const unw=new MutationObserver(()=>{if(!W4M.stack.length){$("fileTab").classList.remove("open");unw.disconnect();}});unw.observe(document.body,{childList:true});};
closeFilePanel=function(){if(W4M.stack[0]&&W4M.stack[0].anchor===$("fileTab"))w4close(0);$("fileTab").classList.remove("open");};
$("fileTab").onclick=e=>{e.stopImmediatePropagation();if(W4M.stack[0]&&W4M.stack[0].anchor===$("fileTab")){w4close(0);return;}openFilePanel();};
{const _ld=loadDoc;loadDoc=function(d){_ld(d);try{if(d&&d.id&&(store.get("w4viewOnly",[])||[]).includes(d.id)&&docMode!=="viewing")setMode("viewing",true);}catch{}};}
function shareDlg(){const n=groups().length;openDlg(`<h2>${escH(ZZ("Share","共享"))}</h2><p class="sub2">${escH(ZZ("Documents here live only on this computer, so sharing means sending a copy: download it and attach it to an email or message.","这里的文档只保存在这台电脑上，共享即发送一份副本：下载后作为附件发送。"))}</p><div class="sharel"><button class="btn" id="shDocx">${escH(ZZ("Download a copy (.docx)","下载副本 (.docx)"))}</button><button class="btn" id="shPdf">${escH(ZZ("Download as PDF","以 PDF 格式下载"))}</button><button class="btn" id="shCopy">${escH(ZZ("Copy contents","复制内容"))}</button></div>${n?`<p class="sub2">${escH(ZZ(`The .docx keeps ${n} pending change${n>1?"s":""} as Word tracked changes.`,`.docx 会把 ${n} 处待定修改保留为 Word 修订。`))}</p>`:""}<div class="foot"><button class="btn pri" data-close>${escH(ZZ("Close","关闭"))}</button></div>`);
  $("shDocx").onclick=()=>{closeDlg();exportAs("docx");};$("shPdf").onclick=()=>{closeDlg();exportAs("pdf");};$("shCopy").onclick=()=>{const r=document.createRange();r.selectNodeContents(page);const s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand("copy");}catch{}s.removeAllRanges();closeDlg();toast(ZZ("Copied the document. Paste it into an email or message.","已复制文档内容，可粘贴到邮件或消息中。"));};}
$("shareBtn").onclick=e=>{e.stopImmediatePropagation();const r=e.currentTarget.getBoundingClientRect();const onArrow=e.clientX>r.right-22;if(onArrow)w4open(e.currentTarget,[{t:"Share",fn:shareDlg}],{alignRight:true});else shareDlg();};
function thirdParty(){openDlg(`<h2>${escH(ZZ("Third-party notices","第三方通知"))}</h2><p class="sub2">${escH(ZZ("This app bundles these open-source libraries, each under its own licence:","本 app 使用了以下开源库，各自遵循其许可证："))}</p><ul class="helpl" data-no-i18n><li>JSZip 3.10.1 (MIT or GPLv3)</li><li>marked 12.0.2 (MIT)</li><li>Turndown 7.1.2 and turndown-plugin-gfm 1.0.2 (MIT)</li><li>DOMPurify 3.0.9 (Apache-2.0 or MPL-2.0)</li><li>jsdiff 5.2.0 (BSD-3-Clause)</li><li>KaTeX, pdf.js, pdf-lib when used (MIT, Apache-2.0)</li></ul><div class="foot"><button class="btn pri" data-close>OK</button></div>`);}
function privacyDlg(){openDlg(`<h2>${escH(ZZ("Privacy","隐私"))}</h2><p class="sub2">${escH(ZZ("Your documents, versions, comments and settings are stored only on this computer. Nothing is uploaded. When you use Claude (the Claude button, Editor, Translate, Draft and other ✦ commands), the text the command needs is sent to Claude to answer that request.","你的文档、版本、批注和设置只保存在这台电脑上，不会上传。使用 Claude（Claude 按钮、编辑器、翻译、起草等 ✦ 命令）时，只会把该命令需要的文字发送给 Claude 来完成请求。"))}</p><div class="foot"><button class="btn pri" data-close>OK</button></div>`);}
// PDF with comments: comments are listed after the document text, numbered like the marks
W4.pdfWithComments=async()=>{const ids=liveComments();if(!ids.length){toast(ZZ("This document has no comments; downloading the PDF without them.","文档没有批注，将下载不含批注的 PDF。"));return exportAs("pdf");}
  const snapH=page.innerHTML;const marks=[];ids.forEach((id,i)=>{const sp=page.querySelector(`.cmt[data-cid="${CSS.escape(id)}"]`);if(sp){const s=document.createElement("sup");s.className="w4cref";s.textContent="["+(i+1)+"]";sp.after(s);marks.push(s);}});
  const sec=document.createElement("div");sec.className="w4cmts";sec.innerHTML=`<h2>${escH(ZZ("Comments","批注"))}</h2>`;ids.forEach((id,i)=>{const c=cur.comments[id]||{};const p=document.createElement("p");p.textContent=`[${i+1}] ${c.author||""}: ${c.text||""}`;sec.append(p);(c.replies||[]).forEach(r=>{const q=document.createElement("p");q.style.marginLeft="18pt";q.textContent=`↳ ${r.author||""}: ${r.text||""}`;sec.append(q);});});page.append(sec);
  try{await exportAs("pdf");}finally{marks.forEach(m=>m.remove());sec.remove();if(page.innerHTML!==snapH)page.innerHTML=snapH;}};

/* ---------- context menus (text, selection, misspelled word, table, picture) ---------- */
function ctxPasteBlock(){return[{t:"Paste",k:"⌘V",fn:()=>w4paste()},{t:"Paste Text Only",k:"⌘⇧V",fn:()=>w4paste("text")},{t:"Paste With Merge Formatting",k:"⌥V",fn:()=>w4paste("merge")},{t:"Paste from Markdown",fn:()=>w4paste("md")}];}
function wordAt(x,y){let r=null;try{if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);}catch{}if(!r||r.startContainer.nodeType!==3)return null;const t=r.startContainer.data;let a=r.startOffset,b=r.startOffset;while(a>0&&/[\p{L}\p{N}'’-]/u.test(t[a-1]))a--;while(b<t.length&&/[\p{L}\p{N}'’-]/u.test(t[b]))b++;if(b<=a)return null;const rr=document.createRange();rr.setStart(r.startContainer,a);rr.setEnd(r.startContainer,b);return{range:rr,word:t.slice(a,b)};}
async function spellSuggest(w){const ig=(store.get("w4dict",[])||[]);if(ig.includes(w.word))return[{t:ZZ("In your personal dictionary","在个人字典中"),fn:()=>{}}];
  const base=[{sep:1},{t:"Ignore All",fn:()=>{const a=store.get("w4dict",[])||[];a.push(w.word);store.set("w4dict",a.slice(-500));toast(ZZ(`“${w.word}” will not be flagged again.`,`“${w.word}”不会再被标记。`));}},{t:"Add to Dictionary",fn:()=>{const a=store.get("w4dict",[])||[];a.push(w.word);store.set("w4dict",a.slice(-500));}}];
  if(!sample)return[{t:ZZ("Suggestions come from Claude. Shift+right-click shows the browser's own spelling menu.","拼写建议由 Claude 提供。按住 Shift 右键可显示浏览器自带的拼写菜单。"),fn:()=>{}},...base];
  try{const ctl=new AbortController();W4.spCtl=ctl;const res=await sample.json(`Is the word "${w.word.slice(0,60)}" misspelled in this context: "${(w.range.startContainer.data||"").slice(0,300)}"? Reply with only JSON {"misspelled":true|false,"suggestions":["..."]} with up to 4 suggestions, best first.`,{signal:ctl.signal,modelTier:"default",cache:true});
    const sug=res&&Array.isArray(res.suggestions)?res.suggestions.filter(s=>typeof s==="string"&&s&&s!==w.word).slice(0,4):[];
    if(!sug.length||res.misspelled===false)return[{t:ZZ("No spelling suggestions","没有拼写建议"),fn:()=>{}},...base];
    return[...sug.map(s=>({t:s,noI18n:true,cls:"sug",fn:()=>{if(docMode==="viewing"){viewBlock();return;}const s2=getSelection();s2.removeAllRanges();s2.addRange(w.range);cp();document.execCommand("insertText",false,s);afterChange();}})),...base];}
  catch(e){return[{t:trUI(errText(e)),fn:()=>{}},...base];}}
function spellingSub(w){return()=>{const ph=[{t:ZZ("Checking…","正在检查…"),fn:()=>{}}];spellSuggest(w).then(items=>{const lv=W4M.stack.findIndex(s=>s.anchor&&s.anchor.dataset&&s.anchor.dataset.spell==="1");if(lv>0){const a=W4M.stack[lv].anchor;const r=a.getBoundingClientRect();w4open(a,items,{level:lv,x:r.right-2,y:r.top-4,side:true});}});return ph;};}
page.addEventListener("contextmenu",e=>{if(e.shiftKey)return;if(!SP.hidden)return;e.preventDefault();const s=getSelection();const hasSel=s.rangeCount&&!s.isCollapsed&&page.contains(s.anchorNode);
  const img=e.target.closest("img");const cell=e.target.closest("td,th");let w=null;
  if(img){try{selImg=img;placeImgUi();}catch{}}
  if(!hasSel&&!img){w=wordAt(e.clientX,e.clientY);if(w){const s2=getSelection();const rr=w.range.cloneRange();rr.collapse(true);s2.removeAllRanges();s2.addRange(rr);}}
  else if(!hasSel){const r=document.caretRangeFromPoint?.(e.clientX,e.clientY);if(r){s.removeAllRanges();s.addRange(r);}}
  const clip=[{t:"Cut",k:"⌘X",cls:hasSel||img?"":"dim",fn:()=>{if(img&&!hasSel){const r=document.createRange();r.selectNode(img);s.removeAllRanges();s.addRange(r);}EXTRA_CMDS.cut();}},{t:"Copy",k:"⌘C",cls:hasSel||img?"":"dim",fn:()=>{if(img&&!hasSel){const r=document.createRange();r.selectNode(img);s.removeAllRanges();s.addRange(r);}document.execCommand("copy");}},{t:"Copy as Markdown",cls:hasSel?"":"dim",fn:copyAsMarkdown},...ctxPasteBlock()];
  const items=[];
  if(w&&!cell&&!img){const it={t:"Spelling",sub:spellingSub(w)};items.push(it,{t:"Open Suggestion",k:isMac?"⌥↓":"Alt+Down",fn:()=>openSuggestion(w)},{sep:1});}
  items.push(...clip,{sep:1});
  if(cell)items.push({t:"Insert",sub:W4MENUS.tinsert},{t:"Delete",sub:W4MENUS.tdelete},{t:"Split",fn:EXTRA_CMDS.w4split},{t:"Sort",sub:()=>[{t:"Sort Ascending",fn:()=>w4sortTable(false)},{t:"Sort Descending",fn:()=>w4sortTable(true)}]},{t:"Pin Rows",fn:EXTRA_CMDS.w4pinRows},{t:"Distribute",sub:()=>[{t:"Distribute Rows",fn:EXTRA_CMDS.w4distRows},{t:"Distribute Columns",fn:EXTRA_CMDS.w4distCols}]},{sep:1});
  if(img)items.push({t:"Alt Text",fn:EXTRA_CMDS.w4altText},{t:"Wrap Text",sub:W4MENUS.wrap},{t:"Reset Picture",fn:EXTRA_CMDS.w4resetPic},{sep:1});
  items.push({t:"Translate",sub:()=>[{t:"Translate Selection",fn:()=>W4.transPane("sel")},{t:"Translate Document",fn:()=>W4.transPane("doc")}]},{sep:1},{t:"Set Proofing Language",fn:W4.langDlg},{t:"Paragraph Options",fn:paraDialog},{sep:1},{t:"Link",sub:W4MENUS.link},{t:"New Comment",k:"⌘⌥M",fn:()=>runCmd("comment")});
  const m=w4open(null,items,{x:e.clientX,y:e.clientY});m.classList.add("ctx");const sp=m.querySelector("button.mi");if(w&&sp)sp.dataset.spell="1";
  m.querySelectorAll(".dim").forEach(b=>b.setAttribute("aria-disabled","true"));});
function openSuggestion(w){w=w||(()=>{const s=getSelection();if(!s.rangeCount)return null;const r=s.getRangeAt(0).getBoundingClientRect();return wordAt(r.left+1,r.top+r.height/2);})();if(!w)return;const r=w.range.getBoundingClientRect();
  const m=w4open(null,[{hd:w.word},{t:ZZ("Checking…","正在检查…"),fn:()=>{}}],{x:r.left,y:r.bottom+4});spellSuggest(w).then(items=>{if(W4M.stack[0]&&W4M.stack[0].el===m)w4open(null,[{hd:w.word},...items],{x:r.left,y:r.bottom+4});});}
addEventListener("keydown",e=>{if(e.altKey&&e.key==="ArrowDown"&&!e.metaKey&&!e.ctrlKey&&(document.activeElement===page||page.contains(document.activeElement))){e.preventDefault();openSuggestion();}},true);

/* ---------- mini toolbar (Word's floating toolbar on a selection) ---------- */
(()=>{const b=$("bubble");b.innerHTML=`<select id="mtFont" title="Font Name" aria-label="Font Name"></select><select id="mtSize" title="Font Size" aria-label="Font Size"></select>
  <button class="ic" data-mt="bold" title="Bold (⌘B)" aria-label="Bold"><b>B</b></button><button class="ic" data-mt="italic" title="Italic (⌘I)" aria-label="Italic"><i style="font-family:Georgia,serif">I</i></button><button class="ic" data-mt="underline" title="Underline (⌘U)" aria-label="Underline"><u>U</u></button>
  <span class="split"><button class="ic" id="mtFc" title="Font Color" aria-label="Font Color">${$("fcApply").innerHTML}</button><button class="ic dd" data-wm="fc" title="Font Color: more options" aria-label="Font Color: more options">▾</button></span>
  <span class="split"><button class="ic" id="mtHl" title="Text Highlight Color" aria-label="Text Highlight Color">${$("hlApply").innerHTML}</button><button class="ic dd" data-wm="hl" title="Text Highlight Color: more options" aria-label="Text Highlight Color: more options">▾</button></span>
  <button class="ic" id="mtPaint" title="Format Painter" aria-label="Format Painter">${$("painterBtn").querySelector("svg").outerHTML}</button>
  <span class="split"><button class="ic" data-mt="insertUnorderedList" title="Bullets" aria-label="Bullets">${document.querySelector('#ribbon [data-cmd="insertUnorderedList"] svg').outerHTML}</button><button class="ic dd" data-wm="bullets" title="Bullets: more options" aria-label="Bullets: more options">▾</button></span>
  <button class="ic wide" data-wm="styles" title="Headings and Other Styles" aria-label="Headings and Other Styles">${escH(ZZ("Styles","样式"))} ▾</button>
  <button class="ic" data-mt="comment" title="New Comment" aria-label="New Comment">${document.querySelector('#ribbon [data-cmd="comment"] svg').outerHTML}</button>
  <span class="mtt"><button class="ic wide" data-wm="tinsert" title="Insert" aria-label="Insert">${escH(ZZ("Insert","插入"))} ▾</button><button class="ic wide" data-wm="tdelete" title="Delete" aria-label="Delete">${escH(ZZ("Delete","删除"))} ▾</button></span>
  <button id="bubAi" hidden></button>`;
  if(!isMac)b.querySelectorAll("[title]").forEach(x=>x.title=W4K(x.title));
  const mf=$("mtFont"),ms=$("mtSize");mf.innerHTML=$("fontSel").innerHTML;ms.innerHTML=$("sizeSel").innerHTML;
  mf.onchange=()=>{$("fontSel").value=mf.value;$("fontSel").dispatchEvent(new Event("change"));};ms.onchange=()=>{$("sizeSel").value=ms.value;$("sizeSel").dispatchEvent(new Event("change"));};
  b.querySelectorAll("[data-mt]").forEach(x=>{x.onmousedown=e=>e.preventDefault();x.onclick=()=>runCmd(x.dataset.mt);});
  $("mtFc").onmousedown=e=>e.preventDefault();$("mtFc").onclick=()=>w4fontColor(W4.fc);$("mtHl").onmousedown=e=>e.preventDefault();$("mtHl").onclick=()=>w4highlight(W4.hl);$("mtPaint").onmousedown=e=>e.preventDefault();$("mtPaint").onclick=()=>$("painterBtn").click();
  b.addEventListener("mousedown",e=>{if(e.target.tagName!=="SELECT")e.preventDefault();});
  const sync=()=>{if(b.hidden)return;mf.innerHTML=$("fontSel").innerHTML;mf.value=$("fontSel").value;ms.value=$("sizeSel").value;b.classList.toggle("intable",!!curCell());for(const c of["bold","italic","underline"]){let on=false;try{on=document.queryCommandState(c);}catch{}b.querySelector(`[data-mt="${c}"]`).classList.toggle("on",on);}};
  new MutationObserver(sync).observe(b,{attributes:true,attributeFilter:["hidden","style"]});})();
// right-click shows the mini toolbar too (Word)
page.addEventListener("contextmenu",e=>{if(e.shiftKey)return;const s=getSelection();if(s.rangeCount&&!s.isCollapsed&&page.contains(s.anchorNode)){const r=s.getRangeAt(0).getBoundingClientRect();placeFloat($("bubble"),r.left+r.width/2-160,r.top-46<60?r.bottom+8:r.top-46);}});

/* ---------- Claude where Word puts Copilot (from Microsoft's documentation; not visible on the owner's free account) ---------- */
EXTRA_CMDS.w4copilot=()=>{if(!$("panel").hidden&&!$("pChat").hidden){$("panel").hidden=true;store.set("panel",false);W4.sync();return;}openAsk();};
EXTRA_CMDS.askClaude=EXTRA_CMDS.w4copilot;
// 1) "Draft with Claude" on an empty line / new document: an inline prompt bar inside the page
const dChip=document.createElement("button");dChip.id="draftChip";dChip.hidden=true;dChip.className="draftchip";dChip.innerHTML='<span class="g">✦</span>';dChip.title=trUI("Draft with Claude");dChip.setAttribute("aria-label",trUI("Draft with Claude"));$("canvas").append(dChip);
const dBar=document.createElement("div");dBar.id="draftBar";dBar.hidden=true;dBar.className="draftbar";dBar.innerHTML=`<span class="g">✦</span><input id="dbIn" type="text" autocomplete="off" placeholder="${escH(ZZ("Describe what you'd like to draft…","描述你想起草的内容……"))}" aria-label="${escH(ZZ("Draft with Claude","用 Claude 起草"))}"><button class="btn pri" id="dbGo">${escH(ZZ("Generate","生成"))}</button><button class="ic" id="dbX" title="${escH(ZZ("Close","关闭"))}" aria-label="${escH(ZZ("Close","关闭"))}">✕</button>`;$("canvas").append(dBar);
function emptyLeaf(){const s=getSelection();if(!s.rangeCount||!s.isCollapsed||!page.contains(s.anchorNode))return null;let n=s.anchorNode;if(n===page)n=page.childNodes[Math.min(s.anchorOffset,page.childNodes.length-1)]||page.lastChild;const l=n&&(leafOf(n)||(n.nodeType===1&&/^(P|H[1-6])$/.test(n.tagName)?n:null));if(!l||ownText(l).trim()||l.closest("td,th,li")||l.querySelector("img,.eq"))return null;return l;}
function placeAt(el,l,dx){const cr=$("canvas").getBoundingClientRect(),lr=l.getBoundingClientRect();el.style.top=(lr.top-cr.top+$("canvas").scrollTop+(lr.height-24)/2)+"px";el.style.left=(lr.left-cr.left+(dx||0))+"px";}
function chipSync(){if(!sample||docMode==="viewing"||!dBar.hidden||!SP.hidden){dChip.hidden=true;return;}const l=emptyLeaf();if(!l){dChip.hidden=true;return;}dChip.hidden=false;placeAt(dChip,l,-34);}
document.addEventListener("selectionchange",()=>{clearTimeout(W4.chT);W4.chT=setTimeout(chipSync,80);});page.addEventListener("click",()=>setTimeout(chipSync,90));page.addEventListener("focus",()=>setTimeout(chipSync,90));{const _ld=loadDoc;loadDoc=function(d){_ld(d);setTimeout(chipSync,200);};}$("canvas").addEventListener("scroll",()=>{if(!dChip.hidden)chipSync();if(!dBar.hidden&&W4.dLeaf)placeAt(dBar,W4.dLeaf,0);},{passive:true});
dChip.onmousedown=e=>e.preventDefault();dChip.onclick=()=>W4.draftBar(true);
W4.draftBar=function(on){if(!on){dBar.hidden=true;W4.dLeaf=null;chipSync();return;}if(!sample){toast(ZZ("Draft with Claude needs this app to be open in Claude.","用 Claude 起草需要在 Claude 里打开这个 app。"));return;}let l=emptyLeaf();if(!l){page.focus();const last=page.lastElementChild;if(last&&!ownText(last).trim())placeCaret(last,true);else{cp();const p=document.createElement("p");p.innerHTML="<br>";page.append(p);placeCaret(p,true);}l=emptyLeaf();}if(!l)return;
  W4.dLeaf=l;W4.dRange=getSelection().getRangeAt(0).cloneRange();dChip.hidden=true;dBar.hidden=false;placeAt(dBar,l,0);dBar.style.width=Math.max(260,l.getBoundingClientRect().width)+"px";$("dbIn").value="";$("dbIn").focus();};
const dGo=()=>{const v=$("dbIn").value.trim();if(!v)return;dBar.hidden=true;const s=getSelection();s.removeAllRanges();if(W4.dRange)s.addRange(W4.dRange);lastRange=W4.dRange;page.focus();writeAtCursor("custom",v);};
$("dbGo").onclick=dGo;$("dbX").onclick=()=>W4.draftBar(false);
$("dbIn").addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;if(e.key==="Enter"){e.preventDefault();dGo();}if(e.key==="Escape"){e.preventDefault();W4.draftBar(false);page.focus();}});
// Alt+I / ⌥I on an empty line opens the draft bar (Word: Alt+I opens Draft with Copilot)
addEventListener("keydown",e=>{if(e.altKey&&!e.metaKey&&!e.ctrlKey&&e.code==="KeyI"&&(document.activeElement===page||page.contains(document.activeElement))){if(emptyLeaf()){e.preventDefault();e.stopImmediatePropagation();W4.draftBar(true);}}},true);
// 2) on a selection: a Claude icon in the left margin with Auto rewrite / Visualise as a table
const mIcon=document.createElement("button");mIcon.id="selAi";mIcon.hidden=true;mIcon.className="draftchip";mIcon.innerHTML='<span class="g">✦</span>';mIcon.title=trUI("Claude: rewrite or visualise the selection");mIcon.setAttribute("aria-label",trUI("Claude: rewrite or visualise the selection"));$("canvas").append(mIcon);
function selIconSync(){const s=getSelection();if(!sample||docMode==="viewing"||!s.rangeCount||s.isCollapsed||!page.contains(s.anchorNode)||!s.toString().trim()){if(!W4M.stack.some(x=>x.anchor===mIcon))mIcon.hidden=true;return;}const r=s.getRangeAt(0).getBoundingClientRect();const cr=$("canvas").getBoundingClientRect();const pr=page.getBoundingClientRect();mIcon.hidden=false;mIcon.style.top=(r.top-cr.top+$("canvas").scrollTop)+"px";mIcon.style.left=(pr.left-cr.left-40)+"px";}
document.addEventListener("selectionchange",()=>{clearTimeout(W4.siT);W4.siT=setTimeout(selIconSync,120);});
mIcon.onmousedown=e=>e.preventDefault();
mIcon.onclick=()=>{aiTarget=captureTarget();if(!aiTarget||aiTarget.collapsed)return;w4open(mIcon,[{t:"Auto rewrite",ic:"✦",fn:()=>editSelection({act:"improve"})},{t:"Visualize as a table",ic:"▦",fn:()=>selectionToTable()},{sep:1},{t:"Make shorter",fn:()=>editSelection({act:"shorten"})},{t:"Make longer",fn:()=>editSelection({act:"expand"})},{t:"Change tone",sub:()=>TONES.map(t=>({t,fn:()=>editSelection({tone:t})}))},{sep:1},{t:"Ask Claude about this",fn:()=>openAI()}]);};

/* ---------- shortcuts: ⌘J / Ctrl+J justify (as Word), ⌘⇧Y / Ctrl+Shift+Y Ask Claude (owner, 2026-12-02), ⌘⌥M comment, ⌘⌥E endnote, Ctrl+F3 ribbon ---------- */
addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229)return;const mod=isMac?e.metaKey:e.ctrlKey;const k=(e.key||"").toLowerCase();
  if(mod&&!e.altKey&&!e.shiftKey&&e.code==="KeyJ"){e.preventDefault();e.stopImmediatePropagation();if(docMode==="viewing"){viewBlock();return;}exec("justifyFull");return;}
  if(mod&&!e.altKey&&e.shiftKey&&e.code==="KeyY"){e.preventDefault();e.stopImmediatePropagation();EXTRA_CMDS.w4copilot();return;}
  if(mod&&e.altKey&&e.code==="KeyM"){e.preventDefault();e.stopImmediatePropagation();runCmd("comment");return;}
  if(mod&&e.altKey&&e.code==="KeyE"&&!e.shiftKey){e.preventDefault();e.stopImmediatePropagation();EXTRA_CMDS.w4endnote();return;}
  if((isMac?(e.metaKey&&!e.shiftKey):(e.ctrlKey&&e.shiftKey))&&!e.altKey&&e.code==="Digit8"){e.preventDefault();e.stopImmediatePropagation();toggleMarks();return;}
  if(e.ctrlKey&&e.key==="F3"){e.preventDefault();setRibbon(ribbonMode()==="tabs"?"classic":"tabs");return;}
  if(mod&&!e.altKey&&!e.shiftKey&&k==="k"&&(document.activeElement===page||page.contains(document.activeElement))){e.preventDefault();e.stopImmediatePropagation();runCmd("link");return;}
  if(mod&&!e.altKey&&!e.shiftKey&&(e.key==="."||e.code==="Period")&&(document.activeElement===page||page.contains(document.activeElement))){e.preventDefault();e.stopImmediatePropagation();runCmd("insertUnorderedList");return;}
  if(mod&&!e.altKey&&!e.shiftKey&&(e.key==="/"||e.code==="Slash")&&(document.activeElement===page||page.contains(document.activeElement))){e.preventDefault();e.stopImmediatePropagation();runCmd("insertOrderedList");return;}
  if(e.key==="Escape"&&!SP.hidden&&$("dlgBack").hidden&&!W4M.stack.length&&index.length){spLeave();page.focus();}
},true);

/* ---------- Ribbon Display Options (Classic / Single Line; Always show / Show tabs only / Adjust automatically) ---------- */
$("ribbonOpt").onclick=e=>{e.stopImmediatePropagation();const m=ribbonMode();const show=store.get("w4ribShow","auto");
  w4open(e.currentTarget,[{hd:ZZ("Layout","布局")},{t:"Classic Ribbon",on:m!=="single",fn:()=>{setRibbon(show==="tabs"?"tabs":"classic");store.set("w4ribLayout","classic");}},{t:"Single Line Ribbon",on:m==="single"||(m==="tabs"&&store.get("w4ribLayout","classic")==="single"),fn:()=>{store.set("w4ribLayout","single");setRibbon(show==="tabs"?"tabs":"single");}},
    {sep:1},{hd:ZZ("Show ribbon","显示功能区")},{t:"Always show ribbon",on:show==="always",fn:()=>{store.set("w4ribShow","always");setRibbon(store.get("w4ribLayout","classic"));}},{t:"Show tabs only",on:show==="tabs",fn:()=>{store.set("w4ribShow","tabs");setRibbon("tabs");}},{t:"Adjust automatically",on:show==="auto",fn:()=>{store.set("w4ribShow","auto");setRibbon(store.get("w4ribLayout","classic"));W4.autoRib();}}],{alignRight:true});};
W4.autoRib=()=>{if(store.get("w4ribShow","auto")!=="auto")return;const lay=store.get("w4ribLayout",null)||(ribbonMode()==="single"?"single":"classic");const want=innerHeight<560?"tabs":lay;if(ribbonMode()!==want)setRibbon(want);};
addEventListener("resize",()=>{clearTimeout(W4.arT);W4.arT=setTimeout(W4.autoRib,150);});setTimeout(W4.autoRib,200);
</script>
<script>
"use strict";
/* ---------- ribbon overflow (Word folds what doesn't fit into "More options ⋯") ---------- */
(()=>{const rb=$("ribbon");const more=document.createElement("button");more.className="ic";more.id="ribMore";more.title=trUI("More Options");more.setAttribute("aria-label",trUI("More Options"));more.textContent="⋯";more.hidden=true;$("ribbonOpt").before(more);
  const hiddenCtl=()=>{const rr=rb.getBoundingClientRect();const rg=rb.querySelector(".rg:not([hidden])");if(!rg)return[];const out=[];
    rg.querySelectorAll(".grp").forEach(g=>{const gr=g.getBoundingClientRect();if(gr.right<=rr.right+1)return;const items=[];
      g.querySelectorAll("button,select,input,label.chk").forEach(el=>{if(el.closest("label.chk")&&el.tagName!=="LABEL")return;if(el.closest("[hidden]")||el.classList.contains("launch")&&false)return;const r=el.getBoundingClientRect();if(r.right<=rr.right+1||!r.width)return;
        const lab=el.tagName==="LABEL"?el.textContent.trim():el.getAttribute("aria-label")||el.title||el.textContent.trim();if(!lab)return;if(el.classList.contains("dd")&&el.previousElementSibling&&el.previousElementSibling.getBoundingClientRect().right>rr.right+1)return;
        items.push({t:lab,noI18n:true,fn:()=>{rb.scrollLeft=0;if(el.tagName==="SELECT"||el.tagName==="INPUT"){el.scrollIntoView({inline:"end",block:"nearest"});el.focus();try{el.showPicker&&el.tagName==="SELECT"&&el.showPicker();}catch{}}else if(el.tagName==="LABEL"){el.querySelector("input").click();}else{el.scrollIntoView({inline:"center",block:"nearest"});setTimeout(()=>el.click(),60);}}});});
      if(items.length)out.push({t:g.querySelector(".gl")?.textContent||"",noI18n:true,sub:()=>items});});return out;};
  const sync=()=>{more.hidden=!(rb.scrollWidth>rb.clientWidth+4);};
  more.onclick=e=>{e.stopImmediatePropagation();const it=hiddenCtl();if(!it.length){more.hidden=true;return;}w4open(more,it,{alignRight:true});};
  new ResizeObserver(sync).observe(rb);document.querySelectorAll("[data-rt]").forEach(b=>b.addEventListener("click",()=>setTimeout(sync,30)));new MutationObserver(()=>setTimeout(sync,30)).observe(document.body,{attributes:true,attributeFilter:["data-ribbon"]});setTimeout(sync,300);})();
</script>
<script>
"use strict";
/* Editing ▾ mode menu with Word for the web's wording */
$("modeBtn").onclick=e=>{e.stopImmediatePropagation();const it=(k,n,d)=>({t:n,d:"  "+trUI(d),on:docMode===k,fn:()=>setMode(k)});w4open(e.currentTarget,[it("editing","Editing","Make any changes"),it("reviewing","Reviewing","Add comments and suggest changes"),it("viewing","Viewing","View the file, but make no changes")],{alignRight:true});};
</script>
<script>
"use strict";
/* Search box (Option+Q): Word's suggested actions when empty; "Show matching text results" and "Open Search Pane" when typing */
{const _tr=tellRender;const row=(L,label,run,cls)=>{const b=document.createElement("button");b.className="mi "+(cls||"");b.textContent=trUI(label);b.onmousedown=e=>e.preventDefault();const go=()=>{tellClose();run();};b.onclick=go;return{el:b,run:go};};
 const findText=q=>{W4.navTab("find");$("findIn").value=q;$("findIn").dispatchEvent(new Event("input"));};
 tellRender=function(){const q=$("tell").value.trim();const L=$("tellList");
  if(!q){if(document.activeElement!==$("tell")){L.hidden=true;return;}L.replaceChildren();tellRows=[];const h=document.createElement("div");h.className="note";h.textContent=trUI("Suggested actions");L.append(h);
    for(const[l,f]of[["Download a copy",()=>exportAs("docx")],["Download as PDF",()=>exportAs("pdf")],["Select All",()=>{page.focus();document.execCommand("selectAll");}]]){const r=row(L,l,f);L.append(r.el);tellRows.push(r);}
    tellSel=0;tellRows.forEach((r,i)=>r.el.classList.toggle("hl",i===tellSel));L.hidden=false;return;}
  _tr();if(L.hidden)return;const ask=L.querySelector(".askrow");const n=(()=>{let c=0;const lq=q.toLowerCase();for(const l of leaves()){const t=ownText(l).toLowerCase();let i=-1;while((i=t.indexOf(lq,i+1))>=0&&c<999)c++;}return c;})();
  const r1=row(L,"Show matching text results",()=>findText(q),"txrow");r1.el.append(Object.assign(document.createElement("span"),{className:"k",textContent:String(n)}));
  const r2=row(L,"Open Search Pane",()=>findText(q));
  const hasCmd=tellRows.some(r=>r.el!==ask&&!r.el.classList.contains("helprow"));L.querySelector(".note")?.remove();
  if(hasCmd||!ask){const at=ask?tellRows.findIndex(r=>r.el===ask):tellRows.length;L.insertBefore(r1.el,ask||null);L.insertBefore(r2.el,ask||null);tellRows.splice(at<0?tellRows.length:at,0,r1,r2);}
  else{L.append(r1.el,r2.el);tellRows.push(r1,r2);} // nothing matched: "Ask Claude to: …" stays first (Enter runs it), the text results follow
  tellRows.forEach((r,i)=>r.el.classList.toggle("hl",i===tellSel));};
 $("tell").addEventListener("focus",()=>setTimeout(tellRender,0));}
</script>
