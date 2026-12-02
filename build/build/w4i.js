<script>
"use strict";
/* ============ Word AI Alt layer 4 (i): independent QA r4 (2026-12-02, after the ribbon rework) ============
   - Insert › Drawing: Word's Drawing dialog has Shapes and Text Box (bench/word/d-Drawing_dialog.jpg); Version 8 had both in its Drawing menu,
     the layer-4 canvas lost them. They are back as the Insert row of the canvas.
   - Search for tools: commands that still exist but have no ribbon slot in Word for the web (Font dialog, Page Setup, Horizontal Line,
     Date & Time, Blank Page, section breaks, captions, Next Footnote, Sort paragraphs, document font / spacing, Web Page and Plain Text export)
     are found by name, as Word's own search finds commands that are not on the ribbon.
   - ⌘⇧Y / Ctrl+Shift+Y from an open dialog closes the dialog first (the chat used to open under the dialog's backdrop).
   - The empty 16×6 px button left at the end of the mini toolbar (#bubAi, emptied in layer 4) is hidden.
   - Settings (theme, language, your name) stays reachable below 420 px (the gear was hidden there).
 */
(()=>{
  const Z=(a,b)=>{try{return zh(a,b);}catch{return a;}};
  try{const st=document.createElement("style");st.textContent="#bubAi{display:none!important}.dwIns{display:flex;gap:6px;align-items:center;margin:0 0 8px}.dwIns .lbl2{font-size:12px;color:var(--muted);margin-right:4px}@media (max-width:700px){.tso{display:grid!important}}body:not(.w4n4) .grp.copilot>.w4gb .lb{display:inline!important}@media (max-width:420px){#setBtn{display:inline-flex!important}}.w4gpl{position:relative}.w4gpl .w4gl2{position:absolute;right:0;top:1px;display:inline-flex!important;border:0;background:transparent;color:var(--muted);padding:0 2px;cursor:pointer}";document.head.append(st);}catch{}
  /* Drawing dialog: Insert row (Shapes, Text Box) */
  try{new MutationObserver(()=>{const dlg=$("dlg");if(!dlg||$("dlgBack").hidden)return;const cv=dlg.querySelector("#drawCv");if(!cv||dlg.querySelector(".dwIns"))return;
      const row=document.createElement("div");row.className="dwIns";row.setAttribute("role","group");row.setAttribute("aria-label",Z("Insert","插入"));
      const lb=document.createElement("span");lb.className="lbl2";lb.textContent=Z("Insert:","插入：");row.append(lb);
      const saved=(typeof lastRange!=="undefined"&&lastRange)?lastRange.cloneRange():null;
      const restore=()=>{try{if(saved){page.focus();const s=getSelection();s.removeAllRanges();s.addRange(saved);}}catch{}};
      for(const [t,z,fn] of [["Shapes","形状",()=>shapeDialog()],["Text Box","文本框",()=>EXTRA_CMDS.textbox()]]){const b=document.createElement("button");b.type="button";b.className="btn";b.textContent=Z(t,z);b.dataset.noI18n="";b.onclick=()=>{closeDlg();restore();setTimeout(fn,0);};row.append(b);}
      const bar=dlg.querySelector(".drawbar");(bar||cv).before(row);}).observe($("dlgBack"),{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});}catch{}
  /* Search for tools: commands without a ribbon slot in Word for the web */
  try{const _bc=buildCmds;buildCmds=function(){const out=_bc();const W=(e,z)=>Z(e,z);
      const add=(e,z,where,run)=>out.push({label:W(e,z),where,run});
      const H=W("Home","开始"),I=W("Insert","插入"),L=W("Layout","布局"),R=W("References","引用"),F=W("File","文件");
      add("Font…","字体…",H,()=>fontDialog());
      add("Change the document font","更改文档字体",H,()=>{const r=$("tell").getBoundingClientRect();showMenu(r.left,r.bottom+4,MENUS.docfonts());});
      add("Paragraph spacing for the whole document","全文段落间距",H,()=>{const r=$("tell").getBoundingClientRect();showMenu(r.left,r.bottom+4,MENUS.paraspace());});
      add("Sort paragraphs A to Z","段落排序（A 到 Z）",H,()=>EXTRA_CMDS.sortParas());
      add("Horizontal Line","水平线",H,()=>EXTRA_CMDS.hr());
      add("Shapes","形状",I,()=>shapeDialog());
      add("Text Box","文本框",I,()=>EXTRA_CMDS.textbox());
      add("Date & Time","日期和时间",I,()=>EXTRA_CMDS.date());
      add("Blank Page","空白页",I,()=>EXTRA_CMDS.blankpage());
      add("Section Break (Next Page)","分节符（下一页）",L,()=>{ensureFocus();insertSecBreak("nextPage");});
      add("Section Break (Continuous)","分节符（连续）",L,()=>{ensureFocus();insertSecBreak("continuous");});
      add("Page Setup","页面设置",L,()=>pageSetupDialog());
      add("Insert Caption","插入题注",R,()=>insertCaption());
      add("Next Footnote","下一条脚注",R,()=>EXTRA_CMDS.nextFootnote());
      add("Download as Web Page (.html)","下载为网页 (.html)",F,()=>exportAs("html"));
      add("Download as Plain Text (.txt)","下载为纯文本 (.txt)",F,()=>exportAs("txt"));
      return out;};}catch{}
  /* ⌘⇧Y / Ctrl+Shift+Y with a dialog open: close it, then open the chat */
  try{const _cp=EXTRA_CMDS.w4copilot;EXTRA_CMDS.w4copilot=function(){if(!$("dlgBack").hidden&&$("panel").hidden)closeDlg();return _cp.apply(this,arguments);};}catch{}
  /* undo: moving the caret ends a typing group, as in Word (typing in two places within 0.8 s used to be one undo step) */
  try{let tip=null;page.addEventListener("input",()=>{const s=getSelection();tip=s.rangeCount?{n:s.focusNode,o:s.focusOffset}:null;});
    document.addEventListener("selectionchange",()=>{if(typeof burstT==="undefined"||!burstT)return;const s=getSelection();if(!s.rangeCount||!page.contains(s.anchorNode))return;
      if(tip&&s.isCollapsed&&s.focusNode===tip.n&&s.focusOffset===tip.o)return;if(document.querySelector("#page :is(.ime,[data-composing])"))return;clearTimeout(burstT);burstT=null;});
    page.addEventListener("compositionstart",()=>{tip=null;});}catch{}
  /* any command checkpoint, undo or redo also ends the typing group (a ribbon command between two bursts of typing was merged into the typing undo step) */
  try{const brk=()=>{if(typeof burstT!=="undefined"&&burstT){clearTimeout(burstT);burstT=null;}};
    const _cp=cp;cp=function(){const r=_cp.apply(this,arguments);brk();return r;};
    const _u=undo;undo=function(){brk();return _u.apply(this,arguments);};const _r=redo;redo=function(){brk();return _r.apply(this,arguments);};}catch{}
  /* a collapsed group's flyout carries the group's dialog launcher (it stayed under the flyout, where a click hit the control above it) */
  try{new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(!(n instanceof HTMLElement)||!n.classList.contains("w4gpop"))continue;const g=n._g||n.parentElement;const la=g&&g.querySelector(":scope>.launch");const cap=n.querySelector(".w4gpl");
      if(!la||!cap||cap.querySelector(".w4gl2"))continue;const b=la.cloneNode(true);b.classList.remove("launch");b.classList.add("w4gl2");b.removeAttribute("id");b.removeAttribute("data-cmd");b.addEventListener("mousedown",e=>e.preventDefault());b.onclick=e=>{e.stopPropagation();try{W4FIT.closePop();}catch{}la.click();};cap.append(b);}})
    .observe($("ribbon"),{childList:true,subtree:true});}catch{}
  /* a collapsed group with no icon of its own (Styles) gets one, as Word draws it */
  try{const STY='<svg class="i20" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15l4-10 4 10M4.6 11.5h4.8"/><path class="acB" d="M12.5 14.5l4.5-4.5 1.5 1.5-4.5 4.5h-1.5z"/></svg>';
    const fix=()=>document.querySelectorAll("#ribbon .w4gb").forEach(b=>{if(!b.querySelector("svg")){b.insertAdjacentHTML("afterbegin",STY);}});new MutationObserver(fix).observe($("ribbon"),{childList:true,subtree:true});fix();}catch{}
  /* status bar Separate Pages is a toggle, as in Word (it re-selected the same view, so it did nothing once on) */
  try{const sb=document.querySelector('[data-sview="print"]');if(sb){sb.onclick=()=>{EXTRA_CMDS.sepPages();try{syncViewBtns();}catch{}sb.setAttribute("aria-pressed",String(sb.classList.contains("on")));};sb.setAttribute("aria-pressed",String(sb.classList.contains("on")));}}catch{}
})();
</script>
