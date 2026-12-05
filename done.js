{
const host=document.getElementById("doneBox"),kick=document.getElementById("kick");
function upd(){
  const L=window.LT&&LT.current();
  document.querySelectorAll(".datechip").forEach(e=>e.remove());
  if(!L){host.innerHTML="";return}
  const chip=document.createElement("span");chip.className="datechip";
  const t=LT.today();chip.textContent=LT.label(L.date)+(L.date===t?" · 오늘":"");
  kick.parentNode.insertBefore(chip,kick);
  const done=LT.isDone(L.href);
  host.innerHTML=`<button type="button" class="donebtn${done?" on":""}" id="doneBtn">${done?"완료했어요! (누르면 취소)":"오늘 레터 다 했어요"}</button><a class="homebtn" href="./">레터 목록으로</a>`;
  document.getElementById("doneBtn").onclick=()=>{LT.setDone(L.href,!LT.isDone(L.href));upd()};
}
addEventListener("hashchange",upd);upd();
}
