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
