// Math letter schedule: one entry per day (Korea local dates). Add each new week's days at the bottom.
window.MATH_LETTERS=[
 {date:"2026-12-07",href:"week1.html#day1",title:"똑바로 만나는 두 선, 수직",topic:"사각형 · 수직과 수선",st:["📐","삼각자"]},
 {date:"2026-12-08",href:"week1.html#day2",title:"영원히 만나지 않는 선, 평행",topic:"사각형 · 평행선",st:["🛤️","기찻길"]},
 {date:"2026-12-09",href:"week1.html#day3",title:"평행선 사이의 거리",topic:"사각형 · 거리 재기",st:["📏","자"]},
 {date:"2026-12-10",href:"week1.html#day4",title:"평행한 변이 한 쌍이라도, 사다리꼴",topic:"사각형 · 사다리꼴",st:["🍿","팝콘 통"]},
 {date:"2026-12-11",href:"week1.html#day5",title:"두 쌍이 평행한 평행사변형",topic:"사각형 · 평행사변형",st:["🧈","버터"]},
 {date:"2026-12-12",href:"week1.html#day6",title:"네 변이 모두 같은 마름모",topic:"사각형 · 마름모",st:["🪁","연"]},
 {date:"2026-12-13",href:"week1.html#day7",title:"사각형 탐정, 이번 주 정리",topic:"사각형 · 정리",st:["🕵️","탐정"]}
];
window.MLT={
 ymd(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`},
 today(){return this.ymd(new Date())},
 label(s){const [y,m,d]=s.split("-").map(Number);const w="일월화수목금토"[new Date(y,m-1,d).getDay()];return `${m}월 ${d}일 (${w})`},
 url(href){return href.replace(/(#|$)/,"?v="+(window.ASSET_V||"1")+"$1")},
 log(){try{return JSON.parse(localStorage.getItem("mathLetterLog")||"{}")||{}}catch(e){return{}}},
 rec(date){const x=this.log()[date];return x&&typeof x==="object"?x:null},
 isDone(date){const x=this.rec(date);return !!(x&&x.done)},
 stars(date){const x=this.rec(date);if(!x)return 0;return (x.star?1:0)+(Array.isArray(x.q)?x.q.filter(v=>v===1).length:0)},
 streak(){const t=this.today();const past=MATH_LETTERS.filter(l=>l.date<=t).sort((a,b)=>a.date<b.date?1:-1);let n=0;for(const l of past){if(this.isDone(l.date))n++;else if(l.date===t)continue;else break}return n}
};
