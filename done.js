{
const host=document.getElementById("doneBox"),kick=document.getElementById("kick");
const es=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ov=document.createElement("div");ov.className="cel";ov.hidden=true;ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-label","완료 축하");document.body.appendChild(ov);
function words(){const D=window.LETTER_DATA;if(!D)return[];const n=parseInt((location.hash.match(/day(\d)/)||[])[1]||"1",10)-1;return (D[n]&&D[n].w||[]).slice(0,3)}
function msg(L){const s=LT.streak();return `[영어 레터] ${LT.label(L.date)} 완료!\n${L.title}\n읽기 녹음 ${LT.rec(L.href,"reading")?"O":"X"} · 미션 녹음 ${LT.rec(L.href,"mission")?"O":"X"}\n${s>=2?`${s}일 연속 공부 중!`:"오늘도 해냈어요!"}`}
async function tell(L,out){const text=msg(L);
  if(navigator.share){try{await navigator.share({text});out.textContent="엄마·아빠에게 보냈어요!";try{localStorage.setItem("told:"+L.href,"1")}catch(e){}return}catch(e){if(e.name==="AbortError")return}}
  try{await navigator.clipboard.writeText(text);out.textContent="복사했어요. 카톡에 붙여 넣어 보내 주세요."}catch(e){out.textContent=text}}
function celebrate(L){
  const [em,nm]=LT.sticker(L.href),s=LT.streak(),w=words();
  ov.innerHTML=`<div class="cel-in"><p class="cel-k">새 스티커를 받았어요!</p><div class="cel-st" aria-hidden="true">${em}</div><p class="cel-n">${es(nm)} 스티커</p><p class="cel-s">${s>=2?`${s}일 연속! 대단해요`:"오늘도 해냈어요"}${s>0&&s%7===0?" · 7일 연속 특별 스티커!":""}</p>${w.length?`<div class="cel-w"><p>오늘 배운 단어</p>${w.map(x=>`<span><b>${es(x[0])}</b> ${es(x[1].split(" (")[0])}</span>`).join("")}</div>`:""}<button type="button" class="donebtn" id="tellBtn">엄마·아빠에게 완료 알리기</button><p class="cel-m" id="tellMsg" aria-live="polite"></p><button type="button" class="cel-x" id="celX">닫기</button></div>`;
  ov.hidden=false;document.body.classList.add("noscroll");
  ov.querySelector("#tellBtn").onclick=()=>tell(L,ov.querySelector("#tellMsg"));
  ov.querySelector("#celX").onclick=()=>{ov.hidden=true;document.body.classList.remove("noscroll");upd()};
  ov.querySelector("#tellBtn").focus();
}
function upd(){
  const L=window.LT&&LT.current();
  document.querySelectorAll(".datechip").forEach(e=>e.remove());
  if(!L){host.innerHTML="";return}
  const chip=document.createElement("span");chip.className="datechip";
  chip.textContent=LT.label(L.date)+(L.date===LT.today()?" · 오늘":"");
  kick.parentNode.insertBefore(chip,kick);
  const done=LT.isDone(L.href);
  host.innerHTML=done?`<span class="gotst" aria-hidden="true">${LT.sticker(L.href)[0]}</span><button type="button" class="donebtn on" id="tell2">엄마·아빠에게 완료 알리기</button><button type="button" class="undo" id="undo">완료 취소</button><a class="homebtn" href="./?v=${window.ASSET_V||1}">레터 목록과 스티커 도감</a><p class="cel-m" id="tell2Msg" aria-live="polite"></p>`
    :`<button type="button" class="donebtn" id="doneBtn">오늘 레터 다 했어요</button><a class="homebtn" href="./?v=${window.ASSET_V||1}">레터 목록과 스티커 도감</a>`;
  const b=document.getElementById("doneBtn");if(b)b.onclick=()=>{LT.setDone(L.href,true);upd();celebrate(L)};
  const t2=document.getElementById("tell2");if(t2)t2.onclick=()=>tell(L,document.getElementById("tell2Msg"));
  const u=document.getElementById("undo");if(u)u.onclick=()=>{LT.setDone(L.href,false);upd()};
}
addEventListener("hashchange",upd);
addEventListener("keydown",e=>{if(e.key==="Escape"&&!ov.hidden)ov.querySelector("#celX").click()});
upd();
}
