/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   지도는 아치섬 캠퍼스(tools/site.json). start 는 한림제 방파제 길이 섬에 닿는 정문 쪽, yaw 는 섬 안쪽(북동)을 본다. */
window.SCHOOL = {
 "id": "kmou",
 "short": [
  "해양대",
  "KMOU"
 ],
 "full": [
  "국립한국해양대학교",
  "Korea Maritime and Ocean University"
 ],
 "campus": [
  "아치섬 캠퍼스",
  "Achi Island campus"
 ],
 "start": [
  -168,
  168
 ],
 "yaw": 2.08,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "방파제 산책러",
   "Breakwater Stroller"
  ],
  [
   5,
   "아치섬 지도 장인",
   "Achi Island Cartographer"
  ],
  [
   8,
   "갈매기 친구",
   "Friend of the Gulls"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "실습선 승선 완료",
   "Training Ship Veteran"
  ],
  [
   25,
   "아치섬 항해사",
   "Achi Island Navigator"
  ],
  [
   30,
   "해양대 전설",
   "KMOU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "도서관 찾아가기",
    "Visit the library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "sea",
   "t": [
    "해사대학관과 해사대학신관 둘러보기",
    "Tour the two maritime college buildings"
   ],
   "rx": "해사대학",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "eng",
   "t": [
    "공대1호관, 공대2호관, 기술대학관 들르기",
    "Drop by Engineering Bldg 1, 2 and the Technology Building"
   ],
   "rx": "공대|기술대학관",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "hq",
   "t": [
    "대학본부와 국제대학관 찾기",
    "Find the Administration Building and International College"
   ],
   "rx": "대학본부|국제대학관",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "lab",
   "t": [
    "연구 시설 세 곳 둘러보기",
    "Visit three research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "food",
   "t": [
    "다솜회관에서 밥 먹을 곳 찾기",
    "Find a place to eat at Dasom Hall"
   ],
   "kind": "food",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "club",
   "t": [
    "학생회관, 체육관, 대강당 중 두 곳 들르기",
    "Visit two of the Student Center, gym and auditorium"
   ],
   "kind": "club",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms on the island"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "west",
   "t": [
    "방파제 건너 혁신지구캠퍼스(승선생활관, 혜초관) 가 보기",
    "Cross the breakwater to the Innovation Campus (Cadet Dorm, Hyecho Hall)"
   ],
   "rx": "승선생활관|혜초관|산학협력관",
   "goal": 2,
   "xp": 90
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#003876");
document.documentElement.style.setProperty("--c2", "#00a0c6");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#00468b",
  "accent": "#7fd3ff"
 },
 "mascot": {
  "kind": "blob",
  "shape": "drop",
  "hat": "none",
  "body": "#3a8fe0",
  "belly": "#dff1ff",
  "name": [
   "해양이",
   "Haeyangi"
  ],
  "about": [
   "해양대 마스코트 해양이는 바다 물방울을 닮았어요. 2023년 전국 공모에서 뽑혔어요.",
   "Haeyangi, KMOU's mascot, is shaped like a drop of seawater and was picked in a 2023 national contest."
  ],
  "source": "https://www.metroseoul.co.kr/article/20230403500175",
  "emoji": "💧"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-212, 194], "name": ["한국해양대학교 정문", "KMOU Main Gate"], "plate": ["국립한국해양대학교", "KOREA MARITIME & OCEAN UNIVERSITY"], "about": ["방파제길 끝 아치섬 입구에 선 흰 조형 정문이에요. 분리대 기둥 위로 얇은 흰 판들이 비스듬히 쌓여 돛이나 파도처럼 솟고, 흰 가로보가 왼쪽 경비동까지 길을 건너요.", "A white sculpture gate at the end of the causeway onto Achiseom. Thin white slats stack up at a slant from the median column like a sail or a wave, and a white beam crosses the road to the guard house."], "w": 26, "parts": [{"t": "box", "s": [1.2, 0.75, 1.4], "p": [0, 0.4, 0], "c": "#f2f3f1"}, {"t": "box", "s": [1.5, 0.75, 1.5499999999999998], "p": [0, 1.25, 0], "c": "#f2f3f1"}, {"t": "box", "s": [1.7999999999999998, 0.75, 1.7], "p": [0, 2.1, 0], "c": "#f2f3f1"}, {"t": "box", "s": [2.0999999999999996, 0.75, 1.8499999999999999], "p": [0, 2.9499999999999997, 0], "c": "#f2f3f1"}, {"t": "box", "s": [2.4, 0.75, 2.0], "p": [0, 3.8, 0], "c": "#f2f3f1"}, {"t": "box", "s": [2.7, 0.75, 2.15], "p": [0, 4.65, 0], "c": "#f2f3f1"}, {"t": "box", "s": [3.0, 0.75, 2.3], "p": [0, 5.5, 0], "c": "#f2f3f1"}, {"t": "box", "s": [3.3, 0.75, 2.45], "p": [0, 6.3500000000000005, 0], "c": "#f2f3f1"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [0.0, 7.6, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [0.55, 8.75, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [1.1, 9.899999999999999, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [1.6500000000000001, 11.049999999999999, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [2.2, 12.2, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [2.75, 13.35, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [3.3000000000000003, 14.5, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [3.8500000000000005, 15.649999999999999, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [4.4, 16.799999999999997, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [4.95, 17.95, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [5.5, 19.1, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [6.050000000000001, 20.25, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [6.6000000000000005, 21.4, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [7.15, 22.549999999999997, 0], "c": "#f4f5f3"}, {"t": "box", "s": [6.5, 0.32, 2.2], "p": [7.700000000000001, 23.699999999999996, 0], "c": "#f4f5f3"}, {"t": "box", "s": [25, 1.3, 1.5], "p": [-12.5, 7.3, 0], "c": "#eeefed"}, {"t": "plate", "s": [12, 0.7], "p": [-12.5, 7.3, 0.77], "bg": "#eeefed", "fg": "#1d4f8a"}, {"t": "box", "s": [6, 3.2, 5], "p": [-27, 1.6, 1], "c": "#f1f1ef"}, {"t": "box", "s": [6.8, 0.35, 5.6], "p": [-27, 3.35, 1], "c": "#d7d8d6"}, {"t": "box", "s": [9, 0.4, 0.6], "p": [-36, 0.2, 7], "c": "#e0e0dd"}, {"t": "plate", "s": [8, 2.2], "p": [-36, 1.5, 7.32], "text": ["KMOU", "KMOU"], "bg": "#ffffff", "fg": "#1d4f8a"}]},
 {"id": "ship", "kind": "ship", "at": [102.5, 338.6], "name": ["실습선", "Training Ship"], "about": ["바다 위 캠퍼스답게 부두에 실습선이 들어와 있어요. 해양대생은 이런 배에서 항해를 배워요.", "Fitting for an island campus, a training ship is in port. Students learn seamanship on ships like this."], "rot": 113, "model": "models/landmarks/ship.json", "ml": 100, "mrot": -90},
 {"id": "anchor", "kind": "anchor", "at": [0, 175], "name": ["닻 조형물", "Anchor Monument"], "about": ["바다로 나가는 학교를 상징하는 닻. 게임에서 세운 조형물이에요.", "An anchor for a school that sails out to sea. A monument made for the game."]},
 {"id": "pier_stele", "kind": "stele", "at": [-52, -76], "rot": 20, "w": 2.6, "h": 3.0, "color": "#26384d", "name": ["실습선 부두", "Training Ship Pier"], "plate": ["실습선 부두", "TRAINING SHIP PIER"], "about": ["한바다호·한나라호 등 한국해양대 실습선이 정박하는 부두 앞 표지석이에요. 물가로 내려가면 작은 배를 타거나 낚시를 즐길 수 있어요.", "A marker overlooking the pier where KMOU's training ships Hanbada and Hannara berth. Walk to the shoreline to board a small boat or go fishing."]},
 {"id": "achi_beach", "kind": "rock", "at": [280, 92], "rot": 115, "w": 5.5, "h": 2.4, "name": ["아치해변", "Achi Beach"], "plate": ["아치해변", "ACHI BEACH"], "about": ["아치섬 동쪽 바닷가 아치해변 표지석이에요. 잔잔한 파도 소리와 부산항을 오가는 배들을 바라보며 쉬어 가는 명소예요.", "A stone marker at Achi Beach on the eastern shore of Achi Island, a favorite spot to listen to the waves and watch ships entering Busan Port."]},
 {"id": "achi_lighthouse", "kind": "lighthouse", "at": [260, 140], "h": 13, "r": 1.7, "color": "#f4f5f3", "accent": "#c8302c", "name": ["아치섬 해안 등대", "Achi Island Lighthouse"], "about": ["부산항과 아치섬 앞바다를 비추는 빨간 띠 해안 등대예요. 아치해변과 남쪽 바다에서 한눈에 보여요.", "A red-and-white coastal lighthouse watching over Busan Port and Achi Island's waters, visible from Achi Beach and the southern sea."]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ loop: "east", name: ["교내 순환 셔틀", "Campus loop shuttle"], stops: [
    ["union", "학생회관", "Student Center", "학생회관", null, 3.5],
    ["hq", "대학본부", "Administration Building", "대학본부", null, 3.5],
    ["gym", "실내체육관", "Indoor Gym", "한국해양대학교 실내체육관", null, 3.5],
    ["hall50", "개교50주년 기념회관", "50th Anniversary Hall", "개교50주년 기념회관", null, 3.5],
    ["res", "종합연구관", "Research Building", "종합연구관", null, 3.5],
    ["eng2", "공대2호관", "Engineering Bldg 2", "공대2호관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["돼지국밥", "Pork and rice soup", "🍲", 1.14, 190], ["고등어구이 정식", "Grilled mackerel set", "🐟", 1.13, 170]];

/* 화면(공용 갈래 줄 campus-dock.js): 학교 대표 기능을 아래 줄에 바로 꺼내 둔다 */
window.SCHOOL.ui = Object.assign({ pin: ["fishing"] }, window.SCHOOL.ui || {});
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 나무위키 캠퍼스 문서에 혜초관은 2인실 기숙사, 도서관은 개교 80주년 증축관이 2025년 개관이라고 나옴. 외벽 재료를 적은 공개 자료는 찾지 못해 섞기는 70년대 섬 캠퍼스의 밝은 콘크리트 위주로 둠 로드뷰(2026-12-04): 공과대학 1호관은 흰 판넬 5층에 가로 띠창, 파란 유리 세로 띠, 옥상 위 철골 차양 틀.
window.SCHOOL.facades = { mix: {ribbon:.5, stone:.25, glass:.15, brick:.1}, names: [["^공대[12]호관$", "ribbon", "", {"eave": 1.2}], ["혜초관|승선생활관|아라관|가온관|아치관|누리관", "dorm"], ["도서관 신관|해사대학신관", "glass"], ["대학본부|해사대학관", "stone"]], tint: {ribbon:"#f3f4f5", stone:"#eceef0"} };
