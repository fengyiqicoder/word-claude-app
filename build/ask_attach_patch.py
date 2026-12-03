# Attach files to Ask Claude + the one Ask Claude entry + clay panel (2026-12-03, apps/ASK_ATTACH.md). exec'd last by patch.py.
# build/ask_attach.* and build/ask-entry.* are byte copies of scratchpad/ask-attach-shared; below is the Word adapter.
import re as _re
def R(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit(f"ask_attach_patch: expected {n} of {a[:80]!r}, found {c}")
    s = s.replace(a, b)
AA_JS, AA_CSS, AE_JS, AE_CSS = B("ask_attach.js"), B("ask_attach.css"), B("ask-entry.js"), B("ask-entry.css")
ICON = _re.search(r"const ICON='([^']+)'", AE_JS).group(1)
WCSS = r'''
/* Word AI Alt: Ask Claude entry = last control of the title row (after Share), clay pill; icon only at Word's narrow step (≤820 px) */
.rtabs .tabacts #askBtn.ask-entry{order:9!important;height:28px!important;padding:0 12px 0 10px!important;border:0!important;border-radius:14px!important;font:600 13px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Segoe UI",system-ui,sans-serif!important;background:var(--ask-clay-bg)!important;color:var(--ask-clay-fg)!important;gap:6px!important;margin-left:2px}
.rtabs .tabacts #askBtn.ask-entry:hover{background:var(--ask-clay-hover)!important}
.rtabs .tabacts #askBtn.ask-entry.is-open{background:var(--ask-clay-solid)!important;color:#fff!important}
.rtabs .tabacts #askBtn.ask-entry .ask-entry-label{display:inline!important}
@media (max-width:820px){.rtabs .tabacts #askBtn.ask-entry{width:28px;padding:0!important;justify-content:center}.rtabs .tabacts #askBtn.ask-entry .ask-entry-label{display:none!important}}
/* the Claude icon wherever the app drew ✦ (menus, quick actions, rail, buttons) */
.ai-ic{display:inline-flex;vertical-align:-3px;color:var(--ask-clay-fg)}.ai-ic .ask-entry-ic{width:16px;height:16px}
.btn.pri .ai-ic,.ask-clay-send .ai-ic,.ask-entry.is-open .ai-ic{color:inherit}
/* inside the Ask Claude pane everything of Ask Claude's own is clay */
#pChat{--accent:#D97757;--accent-fg:#fff;--accent-soft:rgba(217,119,87,.12)}
#pChat .hello h3{color:var(--ask-clay-fg)}
#pChat .msg.user{background:rgba(217,119,87,.12)}
#pChat .cbox:focus-within{border-color:#D97757;box-shadow:0 0 0 1px #D97757}
#panel .tabs.rail>button[data-pt="chat"],#panel .tabs.rail>button[data-pt="chat"] .ri{color:var(--ask-clay-fg)}
#panel .tabs.rail>button[data-pt="chat"].on{background:var(--ask-clay-bg);color:var(--ask-clay-fg)}
.rg [data-cmd="w4copilot"] svg{color:var(--ask-clay-fg)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #pChat{--accent-soft:rgba(217,119,87,.20)}:root:not([data-theme="light"]) #pChat .msg.user{background:rgba(217,119,87,.20)}}
:root[data-theme="dark"] #pChat{--accent-soft:rgba(217,119,87,.20)}:root[data-theme="dark"] #pChat .msg.user{background:rgba(217,119,87,.20)}
'''
i = s.index("</style>"); s = s[:i] + AA_CSS + "\n" + AE_CSS + "\n" + WCSS + s[i:]
# entry
R('<button class="btn askc" id="askBtn" title="Ask Claude about this document (⌘⇧Y)"><span class="g">✦</span><span class="lbl">Ask Claude</span></button>',
  '<button class="ask-entry" id="askBtn" title="Ask Claude about this document (⌘⇧Y)" aria-label="Ask Claude" aria-pressed="false">' + ICON + '<span class="ask-entry-label">Ask Claude</span></button>')
# ribbon Claude button: the shared icon
s = _re.sub(r'(<button class="tb big" data-cmd="w4copilot"[^>]*>)<svg class="i20".*?</svg>', lambda m: m.group(1) + ICON.replace('class="ask-entry-ic"', 'class="i20 ask-entry-ic"').replace('width="16" height="16"', 'width="20" height="20"'), s, count=1)
# Ask flow
R('async function askClaude(q){\n  q=String(q||"").trim();if(!q)return;',
  'async function askClaude(q){\n  q=String(q||"").trim();const AA=!!(ASKATT&&ASKATT.count());if(!q&&!AA)return;if(AA&&ASKATT.busy()){ASKATT.note(ASKATT.T("waitRead"));return;}')
R('const ctl=beginAi(zh("Claude is working on it…","Claude 正在处理…"));if(!ctl)return;\n  const user={role:"user",content:q,show:q.length>300?q.slice(0,300)+"…":q};cur.chat.push(user);addMsg(user);',
  'const ctl=beginAi(zh("Claude is working on it…","Claude 正在处理…"));if(!ctl)return;\n  const AT=ASKATT?ASKATT.take():null;if(ASKATT&&!AT)ASKATT.clear();if(!q){if(!AT){endAi();return;}q=AT.question;}\n  const user={role:"user",content:q,show:q.length>300?q.slice(0,300)+"…":q};if(AT){user.files=AT.names;ATTX.set(user,AT.block);}cur.chat.push(user);addMsg(user);')
# Word has no "New chat": earlier attachments stay in the history while they fit the 150 KiB budget together with the new ones
# (newest first); older ones are replaced by a one-line note, so new files always get the whole budget.
R('const history=[];for(const m of cur.chat.slice(-9,-1)){', 'const ATOK=new Set();{let left=153600-(AT?AT.bytes:0);for(const m of cur.chat.slice(-9,-1).reverse()){if(!ATTX.has(m))continue;const b=new TextEncoder().encode(ATTX.get(m)).length;if(b<=left){ATOK.add(m);left-=b;}}}\n  const history=[];for(const m of cur.chat.slice(-9,-1)){')
R('const c=((m.acts&&m.acts.length?m.acts.map(a=>a.msg).join("; ")+"\\n":"")+(m.content||"")).trim().slice(0,3000)||"(done)";',
  'const c=(ATOK.has(m)?ATTX.get(m)+"\\n\\nRequest: ":Array.isArray(m.files)&&m.files.length?"[Files attached earlier ("+m.files.map(f=>f.name).join(", ")+") are no longer included in this conversation.]\\n\\n":"")+(((m.acts&&m.acts.length?m.acts.map(a=>a.msg).join("; ")+"\\n":"")+(m.content||"")).trim().slice(0,3000)||"(done)");')
R('...history,{role:"user",content:q}],{signal:ctl.signal,modelTier:"default",tools,', '...history,{role:"user",content:AT?AT.block+"\\n\\nRequest: "+q:q}],{signal:ctl.signal,modelTier:"default",tools,...(AT&&AT.images.length?{images:AT.images}:{}),')
R('...history,{role:"user",content:q}],{signal:ctl.signal,modelTier:"default",cache:false});', '...history,{role:"user",content:AT?AT.block+"\\n\\nRequest: "+q:q}],{signal:ctl.signal,modelTier:"default",cache:false,...(AT&&AT.images.length?{images:AT.images}:{})});')
R('let note="";if(err){note=err.code==="cancelled"', 'let note="";if(err&&err.code==="images_unavailable")ASKATT?.imagesUnavailable();if(err){note=err.code==="cancelled"')
R('const ERR={', 'const ERR={images_unavailable:"Claude can\'t see images here. Remove the images and ask again.",image_rejected:"Claude couldn\'t use one of the images. Remove it or try a different file.",')
R('send=function(){const q=$("ask").value.trim();if(!q||aiCtl)return;', 'send=function(){const q=$("ask").value.trim();if((!q&&!(ASKATT&&ASKATT.count()))||aiCtl)return;')
# adapter (after the composer is wired)
R('$("sendBtn").onclick=()=>send();\n$("ask").placeholder=', '$("sendBtn").onclick=()=>send();\n' + AA_JS + '\n' + AE_JS + r'''
/* ---------- Ask Claude: attach files (AskAttach adapter for Word AI Alt) ---------- */
// attached text lives only in memory (ATTX, per chat message); the saved chat keeps the file names (msg.files)
var ATTX=new WeakMap(),ASKATT=null;
try{ASKATT=AskAttach.mount({panel:$("panel"),isActive:()=>!$("panel").hidden&&!$("pChat").hidden,
  composer:document.querySelector("#pChat .cbox"),chipsBefore:document.querySelector("#pChat .cbox"),input:$("ask"),sendButton:$("sendBtn"),
  lang:()=>window.__ZH?"zh":"en",getSample:()=>sample,buttonClass:"ask-clay-icon",
  onDragInside:()=>{dragN=0;$("drop").hidden=true;}});}catch(e){console.warn("AskAttach",e);}
$("sendBtn").classList.add("ask-clay-send");
{const _a2=addMsg;addMsg=function(msg,scroll=true){const d=_a2(msg,scroll);if(d&&msg&&msg.role==="user"&&Array.isArray(msg.files)&&msg.files.length&&ASKATT)d.prepend(ASKATT.sentChips(msg.files));return d;};}
/* the entry's open state follows the pane; one icon for every Claude entry point: any ✦ the app draws becomes the shared icon */
{const sync=()=>{const b=$("askBtn");if(!b)return;const on=!$("panel").hidden&&!$("pChat").hidden;if(b.classList.contains("is-open")!==on)AskEntry.setOpen(b,on);const lb=b.querySelector(".ask-entry-label");const L=window.__t?__t("Ask Claude","问 Claude"):"Ask Claude";if(lb&&lb.textContent!==L)lb.textContent=L;};
  try{new MutationObserver(sync).observe($("panel"),{attributes:true,subtree:true,attributeFilter:["hidden"]});}catch{}sync();
  const SKIP="#page,textarea,input,[contenteditable=\"true\"],.msg.user,script,style,#tellList .askrow .q";
  const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.includes("✦")&&!(n.parentElement&&n.parentElement.closest(SKIP))?1:2});const hits=[];let n;while((n=w.nextNode()))hits.push(n);
    for(const t of hits){const parts=t.nodeValue.split("✦");const f=document.createDocumentFragment();parts.forEach((p,i)=>{if(i){const sp=document.createElement("span");sp.className="ai-ic";sp.innerHTML=AskEntry.ICON;f.append(sp);p=p.replace(/^ /," ")}if(p)f.append(p)});t.replaceWith(f);}};
  fix(document.body);try{new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData"){if(m.target.isConnected&&m.target.nodeValue.includes("✦"))fix(m.target.parentNode||document.body)}else m.addedNodes.forEach(x=>{if(x.nodeType===3){if(x.isConnected&&x.nodeValue.includes("✦")&&x.parentNode)fix(x.parentNode)}else if(x.nodeType===1)fix(x)})}}).observe(document.body,{subtree:true,childList:true,characterData:true});}catch{}}
$("ask").placeholder=''')
