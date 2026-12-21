// Math letter schedule: one entry per day (Korea local dates). Add each new week's days at the bottom.
window.MATH_LETTERS=[
 {date:"2026-12-07",href:"week1.html#day1",title:"똑바로 만나는 두 선, 수직",topic:"사각형 · 수직과 수선",st:["📐","삼각자"]},
 {date:"2026-12-08",href:"week1.html#day2",title:"영원히 만나지 않는 선, 평행",topic:"사각형 · 평행선",st:["🛤️","기찻길"]},
 {date:"2026-12-09",href:"week1.html#day3",title:"평행선 사이의 거리",topic:"사각형 · 거리 재기",st:["📏","자"]},
 {date:"2026-12-10",href:"week1.html#day4",title:"평행한 변이 한 쌍이라도, 사다리꼴",topic:"사각형 · 사다리꼴",st:["🍿","팝콘 통"]},
 {date:"2026-12-11",href:"week1.html#day5",title:"두 쌍이 평행한 평행사변형",topic:"사각형 · 평행사변형",st:["🧈","버터"]},
 {date:"2026-12-12",href:"week1.html#day6",title:"네 변이 모두 같은 마름모",topic:"사각형 · 마름모",st:["🪁","연"]},
 {date:"2026-12-13",href:"week1.html#day7",title:"사각형 탐정, 이번 주 정리",topic:"사각형 · 정리",st:["🕵️","탐정"]},
 {date:"2026-12-14",href:"week2.html#day1",title:"네 각이 모두 직각, 직사각형",topic:"사각형 · 직사각형",st:["📓","공책"]},
 {date:"2026-12-15",href:"week2.html#day2",title:"네 변도 네 각도 같은 정사각형",topic:"사각형 · 정사각형",st:["🟨","색종이"]},
 {date:"2026-12-16",href:"week2.html#day3",title:"사각형 가족 관계도",topic:"사각형 · 사각형 사이의 관계",st:["👪","가족"]},
 {date:"2026-12-17",href:"week2.html#day4",title:"사각형 각도 탐정",topic:"사각형 · 단원 복습",st:["🔍","돋보기"]},
 {date:"2026-12-18",href:"week2.html#day5",title:"변화가 한눈에, 꺾은선그래프",topic:"꺾은선그래프 · 꺾은선그래프란",st:["📈","그래프"]},
 {date:"2026-12-19",href:"week2.html#day6",title:"물결선으로 쏙, 작은 변화 크게 보기",topic:"꺾은선그래프 · 물결선",st:["🌊","물결"]},
 {date:"2026-12-20",href:"week2.html#day7",title:"내가 그리는 꺾은선그래프",topic:"꺾은선그래프 · 그래프 그리기",st:["🪢","줄넘기"]},
 {date:"2026-12-21",href:"week3.html#day1",title:"막대그래프와 꺾은선그래프, 언제 쓸까?",topic:"꺾은선그래프 · 정리",st:["🌱","강낭콩"]},
 {date:"2026-12-22",href:"week3.html#day2",title:"다각형, 정다각형, 대각선",topic:"다각형 · 다각형과 대각선",st:["🔷","육각형"]},
 {date:"2026-12-23",href:"week3.html#day3",title:"조각으로 모양 채우기",topic:"다각형 · 모양 만들기와 채우기",st:["🧩","퍼즐"]},
 {date:"2026-12-24",href:"week3.html#day4",title:"만, 억, 조 한 번에 읽기",topic:"큰 수 · 만과 억과 조",st:["🌏","지구"]},
 {date:"2026-12-25",href:"week3.html#day5",title:"뛰어 세기와 크기 비교",topic:"큰 수 · 뛰어 세기와 비교",st:["🐸","개구리"]},
 {date:"2026-12-26",href:"week3.html#day6",title:"분모가 같은 분수의 덧셈과 뺄셈",topic:"분수 · 진분수의 덧셈과 뺄셈",st:["🍕","피자"]},
 {date:"2026-12-27",href:"week3.html#day7",title:"대분수의 덧셈과 받아올림",topic:"분수 · 대분수의 덧셈",st:["🍫","초콜릿"]}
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
