// Science letter schedule: Mon, Wed, Fri (Korea local dates). Add each new week's days at the bottom.
window.SCI_LETTERS=[
 {date:"2026-12-28",href:"week1.html#day1",title:"달은 왜 모양이 바뀔까?",topic:"밤하늘 관찰 · 달의 모양",st:["🌙","달"]},
 {date:"2026-12-30",href:"week1.html#day2",title:"별을 보고 북쪽을 찾는다고?",topic:"밤하늘 관찰 · 북극성과 별자리",st:["⭐","북극성"]},
 {date:"2027-01-01",href:"week1.html#day3",title:"콩은 언제 싹을 틔울까?",topic:"생물과 환경 · 생태계",st:["🌱","새싹"]}
];
window.SLT={
 ymd(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`},
 today(){return this.ymd(new Date())},
 label(s){const [y,m,d]=s.split("-").map(Number);const w="일월화수목금토"[new Date(y,m-1,d).getDay()];return `${m}월 ${d}일 (${w})`},
 url(href){return href.replace(/(#|$)/,"?v="+(window.ASSET_V||"1")+"$1")},
 log(){try{return JSON.parse(localStorage.getItem("sciLetterLog")||"{}")||{}}catch(e){return{}}},
 rec(date){const x=this.log()[date];return x&&typeof x==="object"?x:null},
 isDone(date){const x=this.rec(date);return !!(x&&x.done)},
 stars(date){const x=this.rec(date);if(!x)return 0;return (x.star?1:0)+(Array.isArray(x.q)?x.q.filter(v=>v===1).length:0)},
 streak(){const t=this.today();const past=SCI_LETTERS.filter(l=>l.date<=t).sort((a,b)=>a.date<b.date?1:-1);let n=0;for(const l of past){if(this.isDone(l.date))n++;else if(l.date===t)continue;else break}return n}
};
