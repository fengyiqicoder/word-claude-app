#!/usr/bin/env python3
# Builds test pages for Word AI Alt: www/t.html (no Claude), www/ts.html (scripted Claude + downloads stub)
import os
H = os.path.dirname(os.path.abspath(__file__))
APP = "$STORE_REPO/apps/document-editor/index.html"
os.makedirs(H + "/www", exist_ok=True)
app = open(APP, encoding="utf-8").read()
STUB = r"""<script>
window.__calls=[];window.__script=[];window.__saved=[];
(()=>{
  const wait=(ms,signal)=>new Promise((res,rej)=>{const t=setTimeout(res,ms);signal&&signal.addEventListener("abort",()=>{clearTimeout(t);rej({code:"cancelled",message:"cancelled"});});});
  const sample=Object.assign(async(input,o={})=>{
    const step=window.__script.shift()||{text:"OK"};window.__calls.push({input,opts:Object.keys(o),tools:(o.tools||[]).map(t=>t.name)});
    if(o.tools&&("cache" in o))throw{code:"invalid_request",message:"cache with tools"};
    if(step.delay)await wait(step.delay,o.signal);
    if(step.error&&!step.tools)throw{code:step.error,message:step.error};
    window.__toolResults=[];
    for(const tc of step.tools||[]){const t=(o.tools||[]).find(x=>x.name===tc.name);if(!t)throw{code:"tools_unavailable",message:"no tools"};let r;try{r=await t.execute(tc.input,{signal:o.signal||new AbortController().signal});}catch(e){r="Error: "+(e&&e.message||e);}window.__toolResults.push(r);}
    if(step.error)throw{code:step.error,message:step.error};
    const text=step.text==null?"Done.":step.text;o.onText&&o.onText({text,delta:text});return{text,truncated:!!step.truncated};
  },{json:async(input,o={})=>{const step=window.__script.shift()||{};window.__calls.push({json:true,input});if(step.delay)await wait(step.delay,o.signal);if(step.error)throw{code:step.error,message:step.error};return step.json;},
     limits:async()=>window.__limits||{maxPromptBytes:262144,tools:{maxTools:8}}});
  const downloads={save:async({filename,data})=>{window.__saved.push({filename,data});return{};}};
  const mode=new URLSearchParams(location.search).get("claude");const voice=new URLSearchParams(location.search).has("voice");
  const mk=()=>{const h={};const on=(k)=>cb=>{(h[k]=h[k]||[]).push(cb);};const emit=(k,v)=>(h[k]||[]).forEach(f=>f(v));return{h,on,emit};};
  const D=mk();let dActive=false;window.__dict={partial:t=>D.emit("partial",{text:t}),final:t=>D.emit("final",{text:t}),calls:[]};
  const dictation={start:async()=>{window.__dict.calls.push("start");dActive=true;D.emit("state",{state:"listening"});},stop:async()=>{window.__dict.calls.push("stop");dActive=false;D.emit("state",{state:"idle",reason:"stopped"});},active:()=>dActive,onState:D.on("state"),onPartial:D.on("partial"),onFinal:D.on("final")};
  const T=mk();window.__tts={calls:[]};
  const tts={speak:async l=>{window.__tts.calls.push(["speak",l.length,l[0]&&l[0].text]);T.emit("state",{state:"speaking"});},add:async l=>{window.__tts.calls.push(["add",l.length]);},stop:async()=>{window.__tts.calls.push(["stop"]);T.emit("state",{state:"idle",reason:"stopped"});},onState:T.on("state"),onLine:T.on("line")};
  window.claude={use:async n=>mode==="null"?null:n==="sample"?sample:n==="downloads"?downloads:voice&&n==="dictation"?dictation:voice&&n==="tts"?tts:null};
})();
</script>"""
wrap = lambda body: '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + body + "</body></html>"
open(H + "/www/t.html", "w", encoding="utf-8").write(wrap(app))
i = app.index("<script src=")
open(H + "/www/ts.html", "w", encoding="utf-8").write(wrap(app[:i] + STUB + app[i:]))
print("built", len(app))
