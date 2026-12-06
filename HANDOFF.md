# HANDOFF: 해양대 RPG

국립한국해양대학교(Korea Maritime and Ocean University) 아치섬 캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(1순위 추천)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/kmou-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 2026-12-03 지도: 실제 아치섬 캠퍼스. `tools/site.json` 원점 129.0880E 35.0760N, 범위 129.0775~129.0975, 35.0690~35.0830, 캠퍼스 경계 OSM way 761589234(아치섬) + 890243649(혁신지구캠퍼스, `campus_ways_extra`). 건물 76채(캠퍼스 안 37, 이름 있는 것 35).
- 바다: `site.json`의 `"sea": true`면 `build_campus.py`가 OSM 해안선(natural=coastline, 진행 방향 왼쪽이 땅)으로 고도 격자 칸마다 땅과 바다를 가르고 campus.json `sea`(0/1 문자열)에 넣는다. 바다 칸 -3m, 땅 칸 최소 1.2m, 바다를 지나는 길(한림제 방파제 길)은 14m 폭 둑 2.5m. 게임 해수면은 `K.seaLevel`(= 0 - BASE).
- 시작: 방파제 길이 섬에 닿는 정문 쪽 [-168,168], 섬 안쪽(북동)을 본다.
- 2026-12-03 KAIST RPG 시스템: 시립대(UOS-rpg 59a6cd9) 이식본을 복사했다(사람 캐릭터, 주먹, 차 타기와 뺏기, 차종 넷과 로드스터, 경찰과 수배 별, 보행자 싸움, 셔틀 운전 알바). 공용 `gta.js`는 지웠다.
- 바다 놀이 `kmou-sea.js`: 물판(그리기 1번), 실습선(부두 근처에서 선체가 다 바다에 뜨는 자리를 찾아 놓음, 다가가면 견학 XP), 작은 배(E로 타고 W/S, A/D, 물가에서 E로 내림), 낚시(물가나 멈춘 배에서 E, 입질 뒤 1.6초 안에 E, 물고기 8종 도감, 저장 `kmou.sea.v1`), 갈매기 InstancedMesh.

## 파일(공용 템플릿과 다른 것)
| 파일 | 내용 |
| --- | --- |
| `kmou-gta.js` | KAIST 모듈이 기대하는 고리: `K.walkHeightAt`, `K.roadAt`, `K.seaAt`/`K.waterAt`(바다면 해수면, 사람과 차는 못 들어감), 멀티 없을 때 `K.net` 빈 함수, `K.createShuttleRoute`(정류장 6곳, 건물 이름으로) |
| `kmou-traffic.js` | `window.CampusTraffic`(고리는 `python3 tools/traffic_loops.py residential,unclassified,service,living_street` 결과에서 고름), `window.CampusPeople`(보행자 모이는 건물 이름) |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `campus-olev-model.js`, `ui.js`, `ui.css`, `fleet-*.js` | KAIST RPG(시립대 이식본)에서 복사. 바꾼 곳: 시작 자리, 저장 키, 학교 이름을 `window.SCHOOL`에서 읽기, 카메라 `cam.yaw = yaw + π`, `vehicles.js` makeRoute가 living_street도 차도로 씀(섬 안 길이 OSM에서 대부분 living_street), `player.js`/`ui.js`에 배 고리(`K.boat`, `K.seaPrompt`, `K.seaInteract`) |
| `tests/gta.js`, `tests/seatest.js` | 차 뺏기와 운전, 배 타기와 낚시 스모크 |

## 다음 할 일
- 이름 없는 캠퍼스 건물(OSM에 이름 없음) 이름 붙이기: OSM에 먼저 올라오면 `fetch_osm.py && build_campus.py`. 층수는 OSM에 거의 없어 기본값.
- 방파제 둑길이 실제보다 넓다(격자 11m). 격자를 촘촘히(`site.json` "grid": 240) 하거나 둑을 따로 메시로.
- 실습선 내부 견학, 승선 실습 퀘스트, 해양박물관(지도 서쪽 밖 바로 옆) 연결.
- 학식 메뉴, 함께 걷기(시립대 net.js, server/)는 아직 옮기지 않았다.

엔진 공용 파일(`world.js`, `rpg.js`, `roles.js`, `main.js`, `i18n.js`)은 kyungpook-rpg와 같게 유지한다.

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.
## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 건물 이름 덧붙이기 (2026-12-03)
- OSM에 이름이 없는 건물은 카카오맵 건물 표기와 대조해 `tools/site.json`의 `overrides_osm`(OSM way id → {n, en, k, d})에 적었다. `tools/apply_names.py`가 campus.json에 바로 적용하고 build_campus.py도 끝에서 부른다(건물 순서는 그대로).
- 대조 방법: 카카오맵 JS 지도(map.kakao.com 페이지의 kakao.maps)에 campus.json 건물 중심을 번호로 찍고 지도 위 건물 이름과 맞춘다. 표기가 없거나 애매한 건물은 비워 둔다. 층수는 공개 지도에 없어 기본값 그대로다.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.

## 2026-12-07 아치섬 콘텐츠와 지도
- 학교별 역할 harbor_capstone(5단계, 완료 180 XP), 주변 대사 3개 한영 추가. 도서관 신관 4층/추정 16.4m로 campus.json과 tools/site.json 일치. 근거 docs/CONTENT.md. 기존 역할 순서와 저장키, 지도 윤곽, 공용 코드 유지.
- 기준 main 76bc13b4cbd8cde0c29c4145fff6984e99d20bb1, 데이터 검증 31개 통과. 로컬 브라우저 및 실기기 미검증. 다음: 새 Pages 결과와 신관 접근 시점 캡처, 연결 통로의 위치 및 높이 확인 후 모델 보강.
