<script>
"use strict";
/* ============ Word AI Alt layer 4 (h), round 3 (2026-12-02): the Classic ribbon shrinks the way Word for the web does
   (bench/office-narrow/word, by eye). Never a scroll box, never "⋯" in Classic:
   1) small Clipboard buttons drop their captions and the Styles gallery shows one style,
   2) Paragraph collapses into one big group button (Home), 3) Font re-flows to three rows, 4) Font collapses,
   5) the other groups collapse from the right; Undo and Clipboard last, 6) group buttons drop their captions.
   A collapsed group opens its own controls in a flyout under the button (as 段落 at 920 in Word).
   Tabs that do not fit go into a chevron after the last visible tab. ============ */
(()=>{
  const rb=$("ribbon"),body=document.body;if(!rb)return;
  const STAGES=["w4n1","w4n2","w4n3","w4n4"];
  const classic=()=>(body.dataset.ribbon||"classic")==="classic";
  const pane=()=>rb.querySelector(".rg:not([hidden])");
  const over=()=>{const p=pane();return !!p&&(p.scrollWidth>rb.clientWidth+1||rb.scrollWidth>rb.clientWidth+1||p.getBoundingClientRect().right>rb.getBoundingClientRect().right+1);};
  let pop=null,busy=false;
  function iconFor(g){const own=g.querySelector(":scope>.gr svg");return own?own.cloneNode(true):null;}
  function gbtn(g){let b=g.querySelector(":scope>.w4gb");if(b)return b;const name=(g.querySelector(":scope>.gl")||{}).textContent||g.dataset.g||"";
    b=document.createElement("button");b.type="button";b.className="tb big w4gb";b.title=name;b.setAttribute("aria-label",name);b.setAttribute("aria-haspopup","true");b.setAttribute("aria-expanded","false");
    let ic=null;if(g.dataset.g==="Font"){ic=document.createElementNS("http://www.w3.org/2000/svg","svg");ic.setAttribute("viewBox","0 0 20 20");ic.setAttribute("class","i20");ic.innerHTML='<path d="M5.5 14.5L10 3.5l4.5 11M7.2 10.5h5.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><rect x="3" y="16" width="14" height="2.6" rx=".5" fill="#e04343"/>';}
    else if(g.dataset.g==="Paragraph"){ic=document.createElementNS("http://www.w3.org/2000/svg","svg");ic.setAttribute("viewBox","0 0 20 20");ic.setAttribute("class","i20");ic.innerHTML='<path d="M4 5h12M6 9h8M4 13h12M6 17h8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>';}
    else ic=iconFor(g);
    if(ic)b.append(ic);const lb=document.createElement("span");lb.className="lb";lb.textContent=name;b.append(lb);const ch=document.createElement("span");ch.className="chev";ch.textContent="▾";b.append(ch);
    b.addEventListener("click",e=>{e.stopPropagation();if(pop&&pop._g===g){closePop();return;}openGroup(g,b);});
    g.insertBefore(b,g.firstChild);return b;}
  function closePop(){if(!pop)return;const g=pop._g,gr=pop.querySelector(":scope>.gr");if(gr)g.insertBefore(gr,g.querySelector(":scope>.gl"));g.querySelector(":scope>.w4gb")?.setAttribute("aria-expanded","false");pop.remove();pop=null;}
  function openGroup(g,b){closePop();const gr=g.querySelector(":scope>.gr");if(!gr)return;
    pop=document.createElement("div");pop.className="w4gpop";pop._g=g;pop.setAttribute("role","group");pop.setAttribute("aria-label",b.title);
    pop.append(gr);const l=document.createElement("div");l.className="w4gpl";l.textContent=b.title;pop.append(l);
    pop.addEventListener("mousedown",e=>e.stopPropagation());g.append(pop);b.setAttribute("aria-expanded","true");
    const place=()=>{if(!pop)return;const r=b.getBoundingClientRect();const W=document.documentElement.clientWidth,H=document.documentElement.clientHeight;pop.style.maxWidth=(W-12)+"px";
      const w=pop.getBoundingClientRect().width,h=pop.getBoundingClientRect().height;let x=r.left;if(x+w>W-6)x=Math.max(6,W-6-w);
      pop.style.left=x+"px";pop.style.top=Math.min(r.bottom+4,Math.max(6,H-6-h))+"px";};
    place();requestAnimationFrame(place);}
  document.addEventListener("mousedown",e=>{if(pop&&!pop.contains(e.target)&&!e.target.closest?.(".w4gb")&&!e.target.closest?.(".w4menu,.float,.menu,.wmenu,[role=menu]"))closePop();},true);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pop&&!document.querySelector(".w4menu:not([hidden]),[role=menu]:not([hidden])"))closePop();});
  function reset(){body.classList.remove(...STAGES);rb.querySelectorAll(".grp.w4c").forEach(g=>g.classList.remove("w4c"));}
  function fit(){if(busy)return;busy=true;try{closePop();reset();if(!classic()||!pane()||rb.offsetParent===null){return;}
    if(!over())return;const p=pane();const gs=[...p.querySelectorAll(":scope>.grp")].filter(g=>getComputedStyle(g).display!=="none");const home=p.dataset.rg==="home";
    const col=g=>{if(!g||g.classList.contains("w4c"))return;gbtn(g);g.classList.add("w4c");};const G=n=>gs.find(g=>g.dataset.g===n);
    body.classList.add("w4n1");if(!over())return;
    if(home){col(G("Paragraph"));if(!over())return;body.classList.add("w4n2");if(!over())return;col(G("Font"));if(!over())return;}
    const prot=home?new Set(["Undo","Clipboard"]):new Set([gs[0]&&gs[0].dataset.g]);
    for(let i=gs.length-1;i>=0&&over();i--)if(!prot.has(gs[i].dataset.g))col(gs[i]);
    /* QA r4: Undo never collapses (its two small buttons are narrower than a group button); Clipboard comes back whenever it fits */
    for(let i=gs.length-1;i>=0&&over();i--)if(gs[i].dataset.g!=="Undo")col(gs[i]);
    if(over())body.classList.add("w4n3");
    if(over())body.classList.add("w4n4");
    {const cb=G("Clipboard");if(cb&&cb.classList.contains("w4c")){cb.classList.remove("w4c");if(over())cb.classList.add("w4c");}}
  }finally{busy=false;}}
  window.W4FIT={fit,closePop,open:g=>{const gg=typeof g==="string"?rb.querySelector(`.rg:not([hidden]) .grp[data-g="${g}"]`):g;if(gg&&gg.classList.contains("w4c"))openGroup(gg,gbtn(gg));}};
  let raf=0;const later=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{fit();fitTabs();});};
  try{new ResizeObserver(later).observe(rb.parentElement);}catch{}addEventListener("resize",later);
  document.querySelectorAll("[data-rt]").forEach(b=>b.addEventListener("click",()=>setTimeout(later,0)));
  new MutationObserver(later).observe(body,{attributes:true,attributeFilter:["data-ribbon"]});
  /* body classes that change the chrome (start page, tabs-only peek) without touching data-ribbon; fit() itself only changes w4n* */
  new MutationObserver(ms=>{if(busy)return;if(ms.some(m=>{const a=(m.oldValue||"").split(" ").filter(c=>!/^w4n/.test(c)).sort().join(" "),b=[...body.classList].filter(c=>!/^w4n/.test(c)).sort().join(" ");return a!==b;}))later();}).observe(body,{attributes:true,attributeFilter:["class"],attributeOldValue:true});
  new MutationObserver(m=>{if(m.some(x=>x.attributeName==="hidden"&&!x.target.closest?.(".w4gpop")))later();}).observe(rb,{attributes:true,subtree:true,attributeFilter:["hidden"]});
  document.fonts?.ready?.then(later);setTimeout(later,0);setTimeout(later,400);
  /* the selection is remembered when the page loses focus too, not only on the (asynchronous) selectionchange event:
     a ribbon box used right after selecting (Layout > Indent, Font Size) then always acts on that selection */
  try{const pg=$("page");pg&&pg.addEventListener("focusout",()=>{const s=getSelection();if(s.rangeCount&&pg.contains(s.anchorNode)){try{lastRange=s.getRangeAt(0).cloneRange();}catch{}}},true);}catch{}
  /* Help > Accessibility (restored 2026-12-02): the local accessibility notes, as before the layer-4 rebuild */
  try{EXTRA_CMDS.w4a11yHelp=()=>a11yHelpDialog();}catch{}
  /* a control reached from the search box or a shortcut inside a collapsed group: open its group first */
  rb.addEventListener("w4reveal",e=>{const g=e.target.closest?.(".grp.w4c");if(g&&!pop)openGroup(g,gbtn(g));},true);

  /* ---------- tabs that do not fit: chevron after the last visible tab ---------- */
  const rtl=document.querySelector(".rtl");let chev=null;
  function fitTabs(){if(!rtl)return;if(!chev){chev=document.createElement("button");chev.id="w4tabmore";chev.type="button";chev.className="w4tabmore";chev.setAttribute("aria-haspopup","menu");chev.title=trUI("More tabs");chev.setAttribute("aria-label",chev.title);chev.innerHTML='<span class="w4chv"></span>';rtl.append(chev);
      chev.onclick=e=>{e.stopImmediatePropagation();const hid=[...rtl.querySelectorAll("[data-rt].w4tabhid")];if(!hid.length)return;w4open(chev,hid.map(t=>({t:t.textContent.trim(),noI18n:true,fn:()=>{t.click();setTimeout(fitTabs,0);}})),{});};}
    const tabs=[...rtl.querySelectorAll("[data-rt]")];tabs.forEach(t=>{if(t.classList.contains("w4tabhid"))t.classList.remove("w4tabhid");});if(!chev.hidden)chev.hidden=true;
    if(rtl.scrollWidth<=rtl.clientWidth+1)return;chev.hidden=false;
    const vis=tabs.filter(t=>!t.hidden&&getComputedStyle(t).display!=="none");
    for(let i=vis.length-1;i>=0&&rtl.scrollWidth>rtl.clientWidth+1;i--){if(vis[i].classList.contains("on"))continue;vis[i].classList.add("w4tabhid");}}
  window.W4FIT.fitTabs=fitTabs;
  if(rtl){try{new ResizeObserver(()=>requestAnimationFrame(fitTabs)).observe(rtl);}catch{}new MutationObserver(m=>{if(m.some(x=>x.target!==chev&&x.attributeName==="hidden"))requestAnimationFrame(fitTabs);}).observe(rtl,{attributes:true,subtree:true,attributeFilter:["hidden"]});}
})();
</script>
