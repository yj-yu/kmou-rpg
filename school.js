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
 {"id": "gate", "kind": "gate", "style": "arch", "at": [-168, 168], "name": ["한국해양대학교 정문", "KMOU Main Gate"], "plate": ["국립한국해양대학교", "KOREA MARITIME & OCEAN UNIVERSITY"], "about": ["한국해양대학교 정문. 학교 이름판 아래로 오늘도 많은 사람이 드나들어요.", "KMOU Main Gate. Plenty of people pass under the school sign every day."]},
 {"id": "ship", "kind": "ship", "at": [102.5, 338.6], "name": ["실습선", "Training Ship"], "about": ["바다 위 캠퍼스답게 부두에 실습선이 들어와 있어요. 해양대생은 이런 배에서 항해를 배워요.", "Fitting for an island campus, a training ship is in port. Students learn seamanship on ships like this."], "rot": 113, "model": "models/landmarks/ship.json", "ml": 100, "mrot": -90},
 {"id": "anchor", "kind": "anchor", "at": [0, 175], "name": ["닻 조형물", "Anchor Monument"], "about": ["바다로 나가는 학교를 상징하는 닻. 게임에서 세운 조형물이에요.", "An anchor for a school that sails out to sea. A monument made for the game."]}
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
