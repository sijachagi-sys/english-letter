window.ASSET_V="12061200";
// Letter schedule: one entry per day. Dates are local (Korea) dates.
window.LETTERS=[
 {date:"2026-12-05",href:"week1.html#day1",title:"Every Animal Has a Home",topic:"동물과 서식지"},
 {date:"2026-12-06",href:"vocab-dec7.html#day1",title:"The Logger in the Wilderness",topic:"학원 단어 1"},
 {date:"2026-12-07",href:"vocab-dec7.html#day2",title:"Life Without Gravity",topic:"학원 단어 2 · 시험 날"},
 {date:"2026-12-08",href:"week1.html#day2",title:"Hunters and the Hidden",topic:"동물과 서식지"},
 {date:"2026-12-09",href:"week1.html#day3",title:"Clever Body Parts",topic:"동물과 서식지"}
];
// Sticker book: one sticker per letter, in schedule order.
window.STICKERS=[["🐻‍❄️","북극곰"],["🌲","전나무"],["🚀","로켓"],["🦉","부엉이"],["🦆","오리"],["🐙","문어"],["🐝","꿀벌"],["🐢","거북이"],["🦋","제왕나비"],["🐧","펭귄"],["🌋","화산"],["🐬","돌고래"],["🦒","기린"],["🐋","고래"],["🌵","선인장"],["🦊","여우"],["🪐","토성"],["🐸","개구리"],["🦔","고슴도치"],["🌈","무지개"],["🦈","상어"],["🐿️","다람쥐"],["🌻","해바라기"],["🦜","앵무새"],["🐊","악어"],["🦀","게"],["🐞","무당벌레"],["🦚","공작"]];
window.LT={
 ymd(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`},
 today(){return this.ymd(new Date())},
 label(s){const [y,m,d]=s.split("-").map(Number);const w="일월화수목금토"[new Date(y,m-1,d).getDay()];return `${m}월 ${d}일 (${w})`},
 url(href){return href.replace(/(#|$)/,"?v="+window.ASSET_V+"$1")},
 key(href){return "done:"+href},
 isDone(href){try{return !!localStorage.getItem(this.key(href))}catch(e){return false}},
 setDone(href,v){try{v?localStorage.setItem(this.key(href),this.today()):localStorage.removeItem(this.key(href))}catch(e){}},
 current(){const f=location.pathname.split("/").pop()||"index.html";const h=location.hash||"#day1";return LETTERS.find(l=>l.href===f+h)},
 sticker(href){const i=LETTERS.findIndex(l=>l.href===href);return STICKERS[(i<0?0:i)%STICKERS.length]},
 // streak: consecutive scheduled letters done, counting back from today (today may still be open)
 streak(){const t=this.today();const past=LETTERS.filter(l=>l.date<=t).sort((a,b)=>a.date<b.date?1:-1);let n=0;for(const l of past){if(this.isDone(l.href))n++;else if(l.date===t)continue;else break}return n},
 doneCount(){return LETTERS.filter(l=>this.isDone(l.href)).length},
 rec(href,kind){try{return !!localStorage.getItem("rec:"+href+":"+kind)}catch(e){return false}}
};
