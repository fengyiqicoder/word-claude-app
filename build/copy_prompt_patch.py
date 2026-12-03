# Shared copy (2026-12-03): Claude is switched off for anyone who opens someone else's shared artifact.
# Inside a Claude window ((window.claude&&window.claude.use) exists), "Claude unavailable" (no sample, or a call rejected with not_granted)
# now opens the "Make your own copy first" dialog (window.AppStoreCopyPrompt, data/install-prompt.js) and says how to copy.
# Outside Claude (plain browser) the old wording stays. exec'd last by patch.py.
def CP(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: sys.exit(f"copy_prompt_patch: expected {n} of {a[:80]!r}, found {c}")
    s = s.replace(a, b)

CP('let sample=null, aiCtl=null;\n',
   'let sample=null, aiCtl=null;\n'
   '/* shared copy: inside a Claude window, Claude unavailable means someone else\'s shared artifact => offer "Make your own copy" */\n'
   'function COPY_OFF(){return window.__ZH?"这是别人分享的副本，里面的 Claude 是关着的。点右上角的「分享」，再选「创建副本」，在你自己的副本里就能用 Ask Claude。":"Claude is switched off in this shared copy. Click Share at the top right, then Create a copy. Ask Claude works in your own copy.";}\n'
   'function claudeOff(msg){if(!(window.claude&&window.claude.use))return msg;try{window.AppStoreCopyPrompt&&window.AppStoreCopyPrompt.show();}catch{}return COPY_OFF();}\n')
# every not_granted message shown (toast, chat reply, agent note, spelling card) goes through errText
CP('const errText=e=>ERR[e?.code]||', 'const errText=e=>(e?.code==="not_granted"&&(window.claude&&window.claude.use)?claudeOff(""):"")||ERR[e?.code]||')
# no sample: every Claude command's message
CP('toast("Claude features work when you open this app in Claude.")', 'toast(claudeOff("Claude features work when you open this app in Claude."))', 6)
CP('if(!sample){toast(ZZ(`${label||"This command"} is done by Claude. Open this app in Claude to use it.`,`“${trUI(label||"这个命令")}”由 Claude 完成。请在 Claude 里打开这个 app 再用。`),null,null,6500);return;}',
   'if(!sample){toast(claudeOff(ZZ(`${label||"This command"} is done by Claude. Open this app in Claude to use it.`,`“${trUI(label||"这个命令")}”由 Claude 完成。请在 Claude 里打开这个 app 再用。`)),null,null,6500);return;}')
CP('if(!sample){toast(ZZ("Editor checks are done by Claude. Open this app in Claude to use them.","编辑器检查由 Claude 完成。请在 Claude 里打开这个 app。"));return;}',
   'if(!sample){toast(claudeOff(ZZ("Editor checks are done by Claude. Open this app in Claude to use them.","编辑器检查由 Claude 完成。请在 Claude 里打开这个 app。")));return;}')
CP('if(!sample){toast(ZZ("Translation is done by Claude. Open this app in Claude to use it.","翻译由 Claude 完成。请在 Claude 里打开这个 app。"));return;}',
   'if(!sample){toast(claudeOff(ZZ("Translation is done by Claude. Open this app in Claude to use it.","翻译由 Claude 完成。请在 Claude 里打开这个 app。")));return;}', 2)
CP('if(!sample){toast(ZZ("Draft with Claude needs this app to be open in Claude.","用 Claude 起草需要在 Claude 里打开这个 app。"));return;}',
   'if(!sample){toast(claudeOff(ZZ("Draft with Claude needs this app to be open in Claude.","用 Claude 起草需要在 Claude 里打开这个 app。")));return;}')
CP('if(!sample){$("spCard").innerHTML=`<p class="sub2">${escH(ZZ("Spelling and grammar suggestions come from Claude. Open this app in Claude to check the document; the red underlines from the browser still work.","拼写和语法建议由 Claude 提供。请在 Claude 里打开这个 app 来检查文档；浏览器的红色下划线仍然可用。"))}</p>`;return;}',
   'if(!sample){$("spCard").innerHTML=`<p class="sub2">${escH(claudeOff(ZZ("Spelling and grammar suggestions come from Claude. Open this app in Claude to check the document; the red underlines from the browser still work.","拼写和语法建议由 Claude 提供。请在 Claude 里打开这个 app 来检查文档；浏览器的红色下划线仍然可用。")))}</p>`;return;}')
# Owner 2026-12-03: inside a Claude window keep every Claude entry point visible even without sample, so using one opens
# the copy dialog; outside Claude they stay hidden as before. AIUI() = show the Claude UI.
CP('function claudeOff(msg){', 'function AIUI(){return !!sample||!!(window.claude&&window.claude.use);}\nfunction claudeOff(msg){')
CP('function applyAiAvailability(){\n  const on=!!sample;', 'function applyAiAvailability(){\n  const on=AIUI();')
CP('$("bubAi").hidden=!sample;', '$("bubAi").hidden=!AIUI();')
CP('document.body.classList.toggle("noai",!sample&&capsKnown);', 'document.body.classList.toggle("noai",!AIUI()&&capsKnown);')
CP('if(!noai&&sample){const b=document.createElement("button");b.className="mi askrow";', 'if(!noai&&AIUI()){const b=document.createElement("button");b.className="mi askrow";')
CP('...(sample?[{label:trUI("Draft with Claude…"),run:()=>$("draftBtn").click()}]:[])', '...(AIUI()?[{label:trUI("Draft with Claude…"),run:()=>$("draftBtn").click()}]:[])')
CP('${sample?`<button class="btn" id="qaSeeSug">', '${AIUI()?`<button class="btn" id="qaSeeSug">')
