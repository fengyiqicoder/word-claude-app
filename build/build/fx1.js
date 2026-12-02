<script>
"use strict";
/* ============ File exchange r1 (real Word for the web, 2026-12-01) ============ */
/* Line numbers like Word: one number per visual line at that line's own position. Runs of different size on one line
   (bold, sub/superscript, emoji) are one line; a display equation is one line; the table of contents is numbered
   (Contents, each entry, and the field-end paragraph Word keeps after it); an empty paragraph is one line; tables are not numbered. */
function fxLines(el){const r=document.createRange();r.selectNodeContents(el);const rs=[...r.getClientRects()].filter(x=>x.height>=2).sort((a,b)=>a.top-b.top);const L=[];
  for(const x of rs){const ln=L.find(l=>{const ov=Math.min(l.b,x.bottom)-Math.max(l.t,x.top);return ov>=0.5*Math.min(l.b-l.t,x.height);});if(ln){ln.t=Math.min(ln.t,x.top);ln.b=Math.max(ln.b,x.bottom);}else L.push({t:x.top,b:x.bottom});}
  L.sort((a,b)=>a.t-b.t);
  if(!L.length){const b=el.getBoundingClientRect();if(!b.height)return[];const cs=getComputedStyle(el);const lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.2||18;const pt=parseFloat(cs.paddingTop)||0,bt=parseFloat(cs.borderTopWidth)||0;return[{t:b.top+pt+bt,b:b.top+pt+bt+Math.min(lh,b.height)}];}
  return L;}
/* the last <br> of a paragraph only holds the line open in the browser; Word would show it as an extra empty line */
function fxTrailingBr(br){let n=br;while(n&&n!==page){for(let s=n.nextSibling;s;s=s.nextSibling){if(s.nodeType===1)return false;if(s.nodeType===3&&s.data.replace(/[\s\u200b]/g,""))return false;}n=n.parentNode;if(!n||n.nodeType!==1||/^(P|LI|H[1-6]|TD|TH|DIV|BLOCKQUOTE|PRE|FIGCAPTION|BODY)$/.test(n.tagName))break;}return true;}
renderLineNums=function(){lnLayer.replaceChildren();const ln=cur.pg&&cur.pg.ln;if(!ln||!ln.mode||ln.mode==="none"){lnLayer.hidden=true;return;}lnLayer.hidden=false;
  const sr=$("sheet").getBoundingClientRect();const z=(sr.height/($("sheet").offsetHeight||1))||1;const pr=page.getBoundingClientRect();const by=Math.max(1,ln.by||1);let n=(ln.start||1)-1;let lastPage=-1;const frag=document.createDocumentFragment();
  const items=[...leaves().filter(l=>!l.dataset.noln&&!l.closest(".toc,table")),...page.querySelectorAll(".toc")].sort((a,b)=>a===b?0:a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  for(const el of items){let lines;
    if(el.classList.contains("toc")){lines=[];for(const c of el.querySelectorAll(".toc-h,.toc-e,h1,h2,h3,h4,p,div:not(:has(*))")){if(c.closest(".toc")!==el)continue;for(const x of fxLines(c))if(!lines.some(l=>Math.abs(l.t-x.t)<3))lines.push(x);}
      if(!lines.length)lines=fxLines(el);lines.sort((a,b)=>a.t-b.t);const last=lines[lines.length-1];if(last){const h=last.b-last.t;lines.push({t:last.b,b:last.b+h});}}
    else if(el.querySelector(".eq[data-display]")&&!el.textContent.replace(/\s/g,"").replace((el.querySelector(".eq")?.textContent||"").replace(/\s/g,""),"")){const b=el.getBoundingClientRect();lines=[{t:b.top,b:b.bottom}];}
    else lines=fxLines(el);
    for(const{t,b}of lines){const y=(t-sr.top)/z;if(ln.mode==="restart_page"&&paged){const pi=pageAtY(y);if(pi!==lastPage){n=(ln.start||1)-1;lastPage=pi;}}n++;if(n%by)continue;const s=document.createElement("span");s.textContent=n;s.style.top=y+"px";s.style.height=((b-t)/z)+"px";s.style.left=((pr.left-sr.left)/z-28)+"px";frag.append(s);}}
  lnLayer.append(frag);};
</script>
