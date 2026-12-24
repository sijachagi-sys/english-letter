window.ASSET_V="12242140";
// Letter schedule: one entry per day. Dates are local (Korea) dates.
// Weekly rule (from 12월 2주차): 학원 단어 목록이 오면 vocab-<시험일>.html 하나에 4일치를 만든다.
//   화·목·토 = 단어 레터(20개면 7/7/6개씩 나눔), 일 = 20개 전체 복습(시험 전날), 월·수·금 = 자유 주제 레터.
//   시험 날(보통 월) 레터는 짧게: 자유 주제, 새 단어 3개, 짧은 이야기 + 미션 한 문장.
//   새 단어 세트는 words.js(WORDSETS)와 testwords.js(TESTSETS) 맨 위에도 추가한다.
window.LETTERS=[
 {date:"2026-12-05",href:"week1.html#day1",title:"Every Animal Has a Home",topic:"동물과 서식지"},
 {date:"2026-12-06",href:"vocab-dec7.html#day1",title:"The Logger in the Wilderness",topic:"학원 단어 1"},
 {date:"2026-12-07",href:"vocab-dec7.html#day2",title:"Life Without Gravity",topic:"학원 단어 2 · 시험 날"},
 {date:"2026-12-08",href:"vocab-dec14.html#day1",title:"The Museum Trip",topic:"학원 단어 1"},
 {date:"2026-12-09",href:"week1.html#day2",title:"Hunters and the Hidden",topic:"동물과 서식지"},
 {date:"2026-12-10",href:"vocab-dec14.html#day2",title:"Teaching Coco",topic:"학원 단어 2"},
 {date:"2026-12-11",href:"week1.html#day3",title:"Clever Body Parts",topic:"동물과 서식지"},
 {date:"2026-12-12",href:"vocab-dec14.html#day3",title:"Ben's Volcano",topic:"학원 단어 3"},
 {date:"2026-12-13",href:"vocab-dec14.html#day4",title:"Yuna's Test Day Plan",topic:"학원 단어 전체 복습 · 시험 전날"},
 {date:"2026-12-14",href:"week1.html#day4",title:"How Animals Get Through Winter",topic:"동물과 서식지 · 단어 시험 날"},
 {date:"2026-12-15",href:"vocab-dec21.html#day1",title:"The Robot Bakery",topic:"학원 단어 1"},
 {date:"2026-12-16",href:"week1.html#day5",title:"Animals Work Together",topic:"동물과 서식지"},
 {date:"2026-12-17",href:"vocab-dec21.html#day2",title:"Aunt's Cookie Business",topic:"학원 단어 2"},
 {date:"2026-12-18",href:"week1.html#day6",title:"Animals of the Night",topic:"동물과 서식지"},
 {date:"2026-12-19",href:"vocab-dec21.html#day3",title:"The Smart Greenhouse",topic:"학원 단어 3"},
 {date:"2026-12-20",href:"vocab-dec21.html#day4",title:"Robot Day at School",topic:"학원 단어 전체 복습 · 시험 전날"},
 {date:"2026-12-22",href:"vocab-jan6.html#day1",title:"Grandma's Birthday Show",topic:"학원 단어 1"},
 {date:"2026-12-23",href:"week1.html#day7",title:"Animal Builders",topic:"동물과 서식지"},
 {date:"2026-12-24",href:"vocab-jan6.html#day2",title:"A Night at the Cinema",topic:"학원 단어 2"},
 {date:"2026-12-25",href:"week1.html#day8",title:"Reindeer of the Far North",topic:"동물과 서식지 · 크리스마스"},
 {date:"2026-12-26",href:"vocab-jan6.html#day3",title:"Winter Thunder in the Countryside",topic:"학원 단어 3"},
 {date:"2026-12-27",href:"vocab-jan6.html#day4",title:"Our Family Film",topic:"학원 단어 전체 복습"},
 {date:"2026-12-28",href:"free2.html#day1",title:"Life on a Coral Reef",topic:"동물과 서식지"},
 {date:"2026-12-29",href:"vocab-jan6r.html#day1",title:"The Lost Purse",topic:"학원 단어 복습 1"},
 {date:"2026-12-30",href:"free2.html#day2",title:"Birds on a Long Trip",topic:"동물과 서식지"},
 {date:"2026-12-31",href:"vocab-jan6r.html#day2",title:"Our Class Movie",topic:"학원 단어 복습 2"},
 {date:"2027-01-01",href:"free2.html#day3",title:"A Year of the Sheep",topic:"동물과 서식지 · 새해"},
 {date:"2027-01-02",href:"vocab-jan6r.html#day3",title:"Snow Camp",topic:"학원 단어 복습 3"},
 {date:"2027-01-03",href:"vocab-jan6r.html#day4",title:"The New Year Talent Night",topic:"학원 단어 전체 복습"},
 {date:"2027-01-04",href:"free2.html#day4",title:"Surviving in the Desert",topic:"동물과 서식지"},
 {date:"2027-01-05",href:"vocab-jan6r.html#day5",title:"Ready for Test Day",topic:"학원 단어 전체 복습 · 시험 전날"},
 {date:"2027-01-06",href:"free2.html#day5",title:"Penguin Dads",topic:"동물과 서식지 · 단어 시험 날"}
];
// Sticker book: one sticker per letter, in schedule order.
window.STICKERS=[["🐻‍❄️","북극곰"],["🌲","전나무"],["🚀","로켓"],["🦉","부엉이"],["🦆","오리"],["🐙","문어"],["🐝","꿀벌"],["🐢","거북이"],["🦋","제왕나비"],["🐧","펭귄"],["🌋","화산"],["🐬","돌고래"],["🦒","기린"],["🐋","고래"],["🌵","선인장"],["🦊","여우"],["🪐","토성"],["🐸","개구리"],["🦔","고슴도치"],["🌈","무지개"],["🦈","상어"],["🐿️","다람쥐"],["🌻","해바라기"],["🦜","앵무새"],["🐊","악어"],["🦀","게"],["🐞","무당벌레"],["🦚","공작"],["🐠","열대어"],["🦀","게"],["🐦","철새"],["🐑","양"],["🐪","낙타"],["🌵","선인장"],["🐧","펭귄"],["👛","지갑"],["🎬","영화"],["⛄","눈사람"],["🎆","불꽃놀이"],["🏆","트로피"]];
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
