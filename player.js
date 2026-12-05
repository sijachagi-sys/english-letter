// Story player: reads the story sentence by sentence so it can pause, resume and stop
// reliably (iPhone Safari's own pause/resume is unreliable).
{
const box=document.getElementById("readAll")&&document.getElementById("readAll").parentNode;
const SP=window.SP={sents:[],i:0,state:"idle",tok:0,
  load(text){this.stop();this.sents=(text.match(/[^.!?]+[.!?]+["”']?/g)||[text]).map(s=>s.trim()).filter(Boolean);ui()},
  speak(){const t=++this.tok;if(this.i>=this.sents.length){this.stop();return}
    try{const u=new SpeechSynthesisUtterance(this.sents[this.i]);u.lang="en-US";u.rate=.85;
      u.onend=()=>{if(t!==this.tok||this.state!=="playing")return;this.i++;this.speak()};
      u.onerror=ev=>{if(t!==this.tok)return;if(ev&&(ev.error==="interrupted"||ev.error==="canceled"))return;this.halt()};
      this.u=u; // keep a reference: Chrome can drop onend for garbage-collected utterances
      setTimeout(()=>{if(t===this.tok){try{speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){this.stop()}}},60); // Chrome ignores speak() right after cancel()
    }catch(e){this.stop()}
    ui()},
  play(){try{speechSynthesis.cancel()}catch(e){}this.state="playing";this.speak()},
  halt(){if(this.state!=="playing")return;this.tok++;this.state="paused";try{speechSynthesis.cancel()}catch(e){}ui()},
  stop(){this.tok++;this.state="idle";this.i=0;try{speechSynthesis.cancel()}catch(e){}ui()}
};
function ui(){if(!box)return;
  const main=document.getElementById("readAll");let st=document.getElementById("readStop");
  if(!st){st=document.createElement("button");st.type="button";st.id="readStop";st.className="btn alt";st.textContent="멈추기";st.onclick=()=>SP.stop();box.appendChild(st)}
  let pr=document.getElementById("readProg");
  if(!pr){pr=document.createElement("span");pr.id="readProg";pr.className="readprog";pr.setAttribute("aria-live","off");box.appendChild(pr)}
  main.textContent=SP.state==="playing"?"일시정지":SP.state==="paused"?"이어 듣기":"이야기 전체 듣기";
  main.setAttribute("aria-pressed",String(SP.state==="playing"));
  st.hidden=SP.state==="idle";
  pr.textContent=SP.state==="idle"?"":`${Math.min(SP.i+1,SP.sents.length)} / ${SP.sents.length} 문장`;
  document.querySelectorAll(".passage .cur").forEach(()=>{});
}
if(box)document.getElementById("readAll").addEventListener("click",()=>{SP.state==="playing"?SP.halt():SP.play()});
addEventListener("hashchange",()=>SP.stop());
addEventListener("pagehide",()=>SP.stop());
if(window.STORY_TEXT)SP.load(window.STORY_TEXT);else ui();
}
