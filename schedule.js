// Letter schedule: one entry per day. Dates are local (Korea) dates.
window.LETTERS=[
 {date:"2026-12-05",href:"week1.html#day1",title:"Every Animal Has a Home",topic:"동물과 서식지"},
 {date:"2026-12-06",href:"vocab-dec7.html#day1",title:"The Logger in the Wilderness",topic:"학원 단어 1"},
 {date:"2026-12-07",href:"vocab-dec7.html#day2",title:"Life Without Gravity",topic:"학원 단어 2 · 시험 날"},
 {date:"2026-12-08",href:"week1.html#day2",title:"Hunters and the Hidden",topic:"동물과 서식지"},
 {date:"2026-12-09",href:"week1.html#day3",title:"Clever Body Parts",topic:"동물과 서식지"}
];
window.LT={
 today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`},
 label(s){const [y,m,d]=s.split("-").map(Number);const w="일월화수목금토"[new Date(y,m-1,d).getDay()];return `${m}월 ${d}일 (${w})`},
 key(href){return "done:"+href},
 isDone(href){try{return !!localStorage.getItem(this.key(href))}catch(e){return false}},
 setDone(href,v){try{v?localStorage.setItem(this.key(href),"1"):localStorage.removeItem(this.key(href))}catch(e){}},
 current(){const f=location.pathname.split("/").pop()||"index.html";const h=location.hash||"#day1";return LETTERS.find(l=>l.href===f+h)}
};
