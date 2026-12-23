// cloud.js: 기록을 Firebase(구글 로그인 + Firestore)에 저장하고 기기끼리 맞춰 줘요.
// 페이지 코드는 그대로 localStorage와 IndexedDB("letter-rec")를 쓰고,
// 이 파일이 그 변경을 가로채 계정에 올리고, 계정의 새 기록을 기기로 내려받아요.
// 저장 위치: families/{로그인 uid}/kids/{아이 id}/kv/{키}, .../rec/{녹음 키}(+ c/{조각})
(function(){
"use strict";
// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)의 firebaseConfig. null이면 이 파일은 아무것도 하지 않아요.
var CFG={apiKey:"AIzaSyBKe_CdRRBGUrjifAkLykfasx0NBHtrwsg",authDomain:"studyletter-naeun.firebaseapp.com",projectId:"studyletter-naeun",storageBucket:"studyletter-naeun.firebasestorage.app",messagingSenderId:"139023780949",appId:"1:139023780949:web:c95e644e23385c643b98dc"};
var SDK="https://www.gstatic.com/firebasejs/13.4.0/";
var TEST=window.__cloudTest;if(TEST){CFG=TEST.cfg;SDK=TEST.sdk}
var LS;try{LS=window.localStorage;LS.getItem("x")}catch(e){return}
if(window.__cloudLoaded)return;window.__cloudLoaded=1;
var P=Storage.prototype,oGet=P.getItem,oSet=P.setItem,oRem=P.removeItem;
var SKIP=/^(firebase|cloud:|_)/;
var REC_DB="letter-rec",REC_ST="r",CHUNK=700000,MAXREC=8e6; // 녹음 1개 최대 8MB(3분이면 보통 1~3MB)
var T0=Date.now(),applying=0,applyingRec=0;
var kid=oGet.call(LS,"cloud:kid")||"kid1";
var base=null,user=null,unsub=[],timer=0,state="off",changed=0,recBusy=0;

// ---------- 키별 수정 시각(meta) ----------
var meta;try{meta=JSON.parse(oGet.call(LS,"cloud:meta")||"{}")||{}}catch(e){meta={}}
function saveMeta(){try{oSet.call(LS,"cloud:meta",JSON.stringify(meta))}catch(e){}}
// 처음 켜질 때 이미 있던 기록은 시각 1로 둬요. 계정에 같은 키가 있으면 계정 쪽을, 없으면 기기 쪽을 올려요.
(function(){var add=0;for(var i=0;i<LS.length;i++){var k=LS.key(i);if(k&&!SKIP.test(k)&&!meta[k]){meta[k]=1;add=1}}if(add)saveMeta()})();

// ---------- localStorage 가로채기 ----------
var dirty={};
function touched(k){if(applying||SKIP.test(k))return;meta[k]=Date.now();saveMeta();dirty[k]=1;schedule()}
P.setItem=function(k,v){oSet.call(this,k,v);if(this===LS)touched(String(k))};
P.removeItem=function(k){oRem.call(this,k);if(this===LS)touched(String(k))};
function schedule(){clearTimeout(timer);timer=setTimeout(flush,400)}
function id(k){return encodeURIComponent(k).replace(/\./g,"%2E")}
function flush(){if(!base)return;var ks=Object.keys(dirty);dirty={};if(!ks.length)return;
  var b=base.firestore.batch();ks.forEach(function(k){var v=oGet.call(LS,k);
    b.set(base.kv.doc(id(k)),{k:k,v:v===null?null:v,del:v===null,t:meta[k]||Date.now()})});
  setState("saving");
  b.commit().then(function(){setState("ok")},function(e){ks.forEach(function(k){dirty[k]=1});setState(e&&e.code==="permission-denied"?"err":"offline");setTimeout(schedule,15000)})}

// 수학·과학 레터 기록은 날짜별로 더 최근 것을 골라 합쳐요(두 기기에서 다른 날을 했을 때 둘 다 남게).
var MERGE={mathLetterLog:function(a,b){var x,y;try{x=JSON.parse(a)||{};y=JSON.parse(b)||{}}catch(e){return null}
  var o={},k;for(k in x)o[k]=x[k];for(k in y)if(!o[k]||((y[k]&&y[k].t)||0)>((o[k]&&o[k].t)||0))o[k]=y[k];return JSON.stringify(o)}};
MERGE.sciLetterLog=MERGE.mathLetterLog; // 과학 레터도 같은 방식으로 합쳐요.

function put(k,v){applying=1;try{v===null?oRem.call(LS,k):oSet.call(LS,k,v)}catch(e){}applying=0}
function onKv(snap){var seen={};
  snap.docs.forEach(function(d){var r=d.data();if(!r||typeof r.k!=="string"||SKIP.test(r.k))return;var k=r.k;seen[k]=1;
    var rv=r.del?null:(typeof r.v==="string"?r.v:null),lt=meta[k]||0,lv=oGet.call(LS,k),rt=+r.t||0;
    if(MERGE[k]&&rv!==null&&lv!==null&&rv!==lv){var m=MERGE[k](lv,rv);if(m!==null){if(m!==lv){put(k,m);changed=1}
      if(m!==rv){meta[k]=Math.max(Date.now(),rt+1);dirty[k]=1}else meta[k]=rt;return}}
    if(rt>lt){if(rv!==lv){put(k,rv);changed=1}meta[k]=rt}
    else if(lt>rt&&!(rv===lv))dirty[k]=1});
  if(!snap.metadata.fromCache){for(var k in meta)if(!seen[k]&&!SKIP.test(k)&&oGet.call(LS,k)!==null)dirty[k]=1}
  saveMeta();schedule();if(!snap.metadata.fromCache&&state!=="saving")setState("ok");afterSync()}

// ---------- 녹음(IndexedDB) ----------
var idb=window.indexedDB&&IDBObjectStore.prototype,oPut=idb&&idb.put;
var recQ;try{recQ=JSON.parse(oGet.call(LS,"cloud:recq")||"[]")||[]}catch(e){recQ=[]}
function saveQ(){try{oSet.call(LS,"cloud:recq",JSON.stringify(recQ))}catch(e){}}
if(oPut)idb.put=function(v,k){var r=oPut.apply(this,arguments);
  try{if(!applyingRec&&this.name===REC_ST&&this.transaction.db.name===REC_DB&&typeof k==="string"){if(recQ.indexOf(k)<0){recQ.push(k);saveQ()}
    this.transaction.addEventListener("complete",function(){setTimeout(pumpRec,300)})}}catch(e){}
  return r};
function recDb(){return new Promise(function(ok,no){try{var r=indexedDB.open(REC_DB,1);r.onupgradeneeded=function(){r.result.createObjectStore(REC_ST)};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}}catch(e){no(e)}})}
function recTx(mode,f){return recDb().then(function(db){return new Promise(function(ok,no){var t=db.transaction(REC_ST,mode),q=f(t.objectStore(REC_ST));t.oncomplete=function(){ok(q&&q.result)};t.onerror=function(){no(t.error)}})})}
function recGet(k){return recTx("readonly",function(s){return s.get(k)})}
function recKeys(){return recTx("readonly",function(s){return s.getAllKeys()}).catch(function(){return[]})}
function recSet(k,v){applyingRec=1;var p;try{p=recTx("readwrite",function(s){return s.put(v,k)})}finally{applyingRec=0}return p}
var remoteRec={};
function upRec(k){return recGet(k).then(function(v){if(!v||!v.blob)return;
  var at=+v.at||Date.now();if(remoteRec[k]&&remoteRec[k].at>=at)return;if(v.blob.size>MAXREC)return;
  var doc=base.rec.doc(id(k)),old=0;
  return doc.get().then(function(d){var m=d.data();old=m&&+m.n||0;return v.blob.arrayBuffer()}).then(function(buf){var u=new Uint8Array(buf),n=Math.max(1,Math.ceil(u.length/CHUNK)),ps=[];
    for(var i=0;i<n;i++)ps.push(doc.collection("c").doc(String(i)).set({d:firebase.firestore.Blob.fromUint8Array(u.subarray(i*CHUNK,(i+1)*CHUNK)),at:at}));
    return Promise.all(ps).then(function(){return doc.set({k:k,at:at,sec:+v.sec||0,type:v.blob.type||"audio/webm",n:n,size:u.length})}).then(function(){
      // 다시 녹음해서 짧아졌으면 남은 옛 조각을 지워요.
      remoteRec[k]={k:k,at:at,n:n};var ds=[];for(var j=n;j<old;j++)ds.push(doc.collection("c").doc(String(j)).delete());return Promise.all(ds)})})})}
function pumpRec(){if(!base||recBusy||!recQ.length)return;recBusy=1;setState("saving");var k=recQ[0];
  upRec(k).then(function(){recQ=recQ.filter(function(x){return x!==k});saveQ();recBusy=0;if(recQ.length)pumpRec();else setState("ok")},
    function(){recBusy=0;setState("offline");setTimeout(pumpRec,20000)})}
function downRec(m){var doc=base.rec.doc(id(m.k)),ps=[];for(var i=0;i<m.n;i++)ps.push(doc.collection("c").doc(String(i)).get());
  return Promise.all(ps).then(function(ds){var parts=[];for(var i=0;i<ds.length;i++){var x=ds[i].data();if(!x||!x.d||x.at!==m.at)return;parts.push(x.d.toUint8Array())}
    return recSet(m.k,{blob:new Blob(parts,{type:m.type}),sec:m.sec,at:m.at}).then(function(){changed=1})})}
// 녹음한 지 90일이 지난 녹음은 이 기기에서도 지워요(Firebase 쪽은 매일 저녁 작업이 지워요). 분석 결과는 남아요.
var KEEP=90*864e5;
function purgeOld(){var cut=Date.now()-KEEP;recDb().then(function(db){var t=db.transaction(REC_ST,"readwrite"),st=t.objectStore(REC_ST),q=st.openCursor();
  q.onsuccess=function(){var c=q.result;if(!c)return;var v=c.value;if(v&&v.at&&+v.at<cut){c.delete();recQ=recQ.filter(function(x){return x!==c.key})}c.continue()};
  t.oncomplete=function(){saveQ()}}).catch(function(){})}
setTimeout(purgeOld,3000);
var recFirst=1;
function onRec(snap){if(snap.metadata.fromCache)return;var metas=[];
  // n이 0인 문서는 오래돼서 지운 녹음 표시예요. 기기에 남은 같은 녹음을 다시 올리지 않게 기억만 해요.
  snap.docs.forEach(function(d){var m=d.data();if(m&&typeof m.k==="string"){remoteRec[m.k]=m;if(m.n>0)metas.push(m)}});
  var jobs=metas.map(function(m){return recGet(m.k).then(function(v){if(!v||!v.at||m.at>v.at)return downRec(m)}).catch(function(){})});
  if(recFirst){recFirst=0;jobs.push(recKeys().then(function(ks){ks.forEach(function(k){if(typeof k==="string"&&recQ.indexOf(k)<0&&!remoteRec[k])recQ.push(k)});saveQ()}))}
  Promise.all(jobs).then(function(){pumpRec();afterSync()})}

// ---------- 새 기록을 받았을 때 ----------
var shown=0;
function recording(){var r=false;document.querySelectorAll(".rec-go.stop").forEach(function(){r=true});return r}
function afterSync(){if(!changed)return;changed=0;
  try{window.dispatchEvent(new Event("cloudsync"))}catch(e){}
  // 페이지를 연 직후라면 한 번 새로고침해서 받은 기록을 화면에 보여 줘요.
  var last=+(sessionStorage.getItem("cloud:reload")||0);
  if(Date.now()-T0<8000&&Date.now()-last>20000&&!recording()){try{sessionStorage.setItem("cloud:reload",String(Date.now()))}catch(e){}location.reload();return}
  toast()}
function toast(){if(shown)return;shown=1;var d=document.createElement("div");d.className="cloud-toast";
  d.innerHTML='다른 기기에서 한 기록을 받았어요. <button type="button">새로고침</button>';d.querySelector("button").onclick=function(){location.reload()};document.body.appendChild(d)}

// ---------- 로그인 배지 ----------
var badge=null;
var TXT={off:"",login:"☁️ 로그인하고 기록 저장",saving:"☁️ 저장 중…",ok:"☁️ 저장됨",offline:"☁️ 기기에 저장, 연결되면 올려요",err:"☁️ 저장 안 됨, 눌러서 확인"};
function setState(s){state=s;if(!badge)return;badge.textContent=TXT[s]||"";badge.className="cloud-badge "+s;badge.hidden=!TXT[s]}
function ui(){var st=document.createElement("style");
  st.textContent=".cloud-badge{position:fixed;top:8px;right:8px;z-index:40;font:600 12px/1.2 system-ui,sans-serif;padding:6px 10px;border-radius:999px;border:1px solid #d6d3cc;background:rgba(255,255,255,.92);color:#57534e;cursor:pointer}.cloud-badge.login,.cloud-badge.err{background:#fff7ed;border-color:#fdba74;color:#9a3412}.cloud-badge.ok{opacity:.75}.cloud-menu{position:fixed;top:40px;right:8px;z-index:41;background:#fff;border:1px solid #d6d3cc;border-radius:12px;padding:12px;font:14px/1.5 system-ui,sans-serif;color:#292524;box-shadow:0 6px 20px rgba(0,0,0,.12);max-width:260px}.cloud-menu button{margin-top:8px;font:inherit;padding:6px 12px;border-radius:8px;border:1px solid #d6d3cc;background:#fafaf9;cursor:pointer}.cloud-toast{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:41;background:#292524;color:#fff;padding:10px 14px;border-radius:12px;font:14px/1.4 system-ui,sans-serif}.cloud-toast button{margin-left:8px;font:inherit;border:0;border-radius:8px;padding:4px 10px;cursor:pointer}";
  document.head.appendChild(st);badge=document.createElement("button");badge.type="button";badge.hidden=true;document.body.appendChild(badge);badge.onclick=menu;setState(state)}
function menu(){var old=document.querySelector(".cloud-menu");if(old){old.remove();return}
  if(!user){login();return}
  var m=document.createElement("div");m.className="cloud-menu";
  m.innerHTML='<div></div><div class="cloud-s"></div><button type="button">로그아웃</button>';
  m.firstChild.textContent=(user.email||"")+" 계정에 저장돼요.";
  m.children[1].textContent=state==="err"?"저장 권한이 없어요. Firestore 보안 규칙을 확인해 주세요.":state==="offline"?"인터넷이 연결되면 자동으로 올려요.":"";
  m.querySelector("button").onclick=function(){m.remove();firebase.auth().signOut()};document.body.appendChild(m)}
function login(){var a=firebase.auth(),p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});
  a.signInWithPopup(p).catch(function(e){if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"))a.signInWithRedirect(p);
    else if(e&&e.code!=="auth/popup-closed-by-user"&&e.code!=="auth/cancelled-popup-request")alert("로그인하지 못했어요: "+(e.code||e.message))})}

// ---------- 시작 ----------
function load(src){return new Promise(function(ok,no){var s=document.createElement("script");s.src=SDK+src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function start(){
  if(document.body)ui();else document.addEventListener("DOMContentLoaded",ui);
  load("firebase-app-compat.js").then(function(){return Promise.all([load("firebase-auth-compat.js"),load("firebase-firestore-compat.js")])}).then(function(){
    if(!firebase.apps.length){firebase.initializeApp(CFG);if(TEST){firebase.auth().useEmulator(TEST.auth);firebase.firestore().useEmulator("127.0.0.1",TEST.fs)}}
    firebase.auth().onAuthStateChanged(function(u){unsub.forEach(function(f){f()});unsub=[];base=null;user=u;
      if(!u){setState("login");return}
      var fs=firebase.firestore(),kd=fs.collection("families").doc(u.uid).collection("kids").doc(kid);
      base={firestore:fs,kv:kd.collection("kv"),rec:kd.collection("rec")};setState("saving");
      kd.set({name:kid,updated:Date.now()},{merge:true}).catch(function(e){if(e&&e.code==="permission-denied")setState("err")});
      unsub.push(base.kv.onSnapshot({includeMetadataChanges:false},onKv,function(e){setState(e&&e.code==="permission-denied"?"err":"offline")}));
      unsub.push(base.rec.onSnapshot(onRec,function(){}));
    });
  }).catch(function(){setState("offline")});
}
window.Cloud={kid:function(){return kid},state:function(){return state}};
if(CFG)start();
})();
