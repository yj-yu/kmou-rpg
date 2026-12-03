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
