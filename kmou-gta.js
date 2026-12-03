/* kmou-gta.js: KAIST RPG의 차량, 주먹 다툼, 수배 모듈(vehicles, combat, wanted, fleet-*, shuttle-job)을 해양대 지도에서 돌리기 위한 연결부(시립대 uos-gta.js 를 옮김).
   KAIST 판은 지면 메시와 도로 측량 자료로 K.roadAt, K.walkHeightAt 를 만든다. 여기서는 campus.json 길 선과 고도 격자로 같은 꼴을 흉내 낸다.
   - K.walkHeightAt(x,z): 지형 높이
   - K.roadAt(x,z): {type(highway), surfaceY, bridge, waterCrossing} 또는 null. 길 중심선에서 폭의 절반 안이면 그 길
   - K.waterAt(x,z): 바다면 해수면 높이, 땅이면 null (campus.json "sea" 격자). 사람과 차는 바다에 못 들어간다(배는 kmou-sea.js)
   - K.createShuttleRoute: 아치섬 순환로를 도는 해양대 셔틀 노선과 정류장
   - K.net: 멀티플레이가 없을 때 차량, 전투 모듈이 부르는 빈 함수
   이 파일은 world.js 다음, player.js 앞에 둔다(onBuilt 순서). */
(function () {
  "use strict";
  const K = window.KRPG;
  const WIDTH = { motorway: 14, trunk: 12, primary: 11, secondary: 9, tertiary: 8, residential: 6.5, unclassified: 6, service: 5, living_street: 5, pedestrian: 5, footway: 2.4, path: 1.8, cycleway: 2.2, steps: 2.2, track: 3 };
  const DRIVE = new Set(["motorway", "trunk", "primary", "secondary", "tertiary", "residential", "unclassified", "service", "living_street"]);

  K.onBuilt(function () {
    const D = K.D;
    K.walkHeightAt = (x, z) => K.hAt(x, z);
    // 바다: campus.json 의 sea 격자(고도 격자와 같은 칸)를 이웃 네 칸 평균으로 읽는다. 0.5 넘으면 바다
    const SEA = D.sea, GN = D.hm.n, [BX0, BZ0, BX1, BZ1] = D.bounds;
    K.seaLevel = 0 - K.BASE;
    K.seaAt = (x, z) => {
      if (!SEA) return 0;
      const u = Math.max(0, Math.min(GN - 1.001, (x - BX0) / (BX1 - BX0) * (GN - 1))), v = Math.max(0, Math.min(GN - 1.001, (z - BZ0) / (BZ1 - BZ0) * (GN - 1)));
      const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, k = j * GN + i, s = n => SEA.charCodeAt(n) === 49 ? 1 : 0;
      return s(k) * (1 - fu) * (1 - fv) + s(k + 1) * fu * (1 - fv) + s(k + GN) * (1 - fu) * fv + s(k + GN + 1) * fu * fv;
    };
    K.waterAt = (x, z) => K.seaAt(x, z) > .5 && K.hAt(x, z) < K.seaLevel + .4 ? K.seaLevel : null;
    K.waterIslandAt = () => null; K.accessibleWaterIslands = new Set(); K.waterBodies = [];
    if (!K.net) { const noop = () => {}; K.net = { peers: new Map(), online: false, isHost: false, id: null, swing: noop, hurt: noop, respawn: noop, punchPeer: noop, hurtPeer: noop, hurtCar: noop, pushCar: noop, claimVehicle: (key, done) => done && done(true), releaseVehicle: noop }; }
    for (const B of K.buildings) { B.holes = B.holes || []; B.floors = B.floors || B.b.fl; }

    // 길 선분 격자(20m 칸)
    const CELL = 20, grid = new Map(), key = (i, j) => i * 100003 + j;
    for (const r of D.r) {
      const w = WIDTH[r.t]; if (!w || r.tu) continue;
      const half = w / 2 + (DRIVE.has(r.t) ? .6 : .2), rank = DRIVE.has(r.t) ? 2 : r.t === "pedestrian" ? 1 : 0;
      for (let i = 1; i < r.p.length; i++) {
        const a = r.p[i - 1], b = r.p[i], seg = { a, b, half, type: r.t, rank };
        const x0 = Math.floor((Math.min(a[0], b[0]) - half) / CELL), x1 = Math.floor((Math.max(a[0], b[0]) + half) / CELL);
        const z0 = Math.floor((Math.min(a[1], b[1]) - half) / CELL), z1 = Math.floor((Math.max(a[1], b[1]) + half) / CELL);
        for (let gx = x0; gx <= x1; gx++) for (let gz = z0; gz <= z1; gz++) { const k = key(gx, gz); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(seg); }
      }
    }
    K.roadAt = (x, z) => {
      const list = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))); if (!list) return null;
      let best = null, bestRank = -1, bestD = Infinity;
      for (const s of list) {
        const dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1], l2 = dx * dx + dz * dz || 1;
        const t = Math.max(0, Math.min(1, ((x - s.a[0]) * dx + (z - s.a[1]) * dz) / l2));
        const d = Math.hypot(s.a[0] + dx * t - x, s.a[1] + dz * t - z);
        if (d > s.half) continue;
        if (s.rank > bestRank || (s.rank === bestRank && d < bestD)) { best = s; bestRank = s.rank; bestD = d; }
      }
      return best ? { type: best.type, surfaceY: K.hAt(x, z), bridge: false, waterCrossing: false } : null;
    };
  });

  /* 해양대 셔틀: 아치섬 캠퍼스 순환로(kmou-traffic.js 의 east 고리)를 돌고, 정류장은 건물 이름으로 찾는다 */
  const STOPS = [
    ["union", "학생회관", "Student Center", "학생회관", null, 3.5],
    ["hq", "대학본부", "Administration Building", "대학본부", null, 3.5],
    ["gym", "실내체육관", "Indoor Gym", "한국해양대학교 실내체육관", null, 3.5],
    ["hall50", "개교50주년 기념회관", "50th Anniversary Hall", "개교50주년 기념회관", null, 3.5],
    ["res", "종합연구관", "Research Building", "종합연구관", null, 3.5],
    ["eng2", "공대2호관", "Engineering Bldg 2", "공대2호관", null, 3.5]
  ];
  K.createShuttleRoute = (roads, makeRoute) => {
    const route = makeRoute("olev", roads, window.CampusTraffic.east);
    const stops = STOPS.map(([id, name, en, b, c, setback]) => {
      const B = b && K.buildings.find(B => B.b.n === b), [x, z] = B ? B.c : c;
      const s = route.nearest(x, z), lane = route.at(s), before = route.at(s - 2), after = route.at(s + 2);
      const dx = after.x - before.x, dz = after.z - before.z, length = Math.hypot(dx, dz) || 1;
      return { id, name, en, s, x: lane.x - setback * dz / length, z: lane.z + setback * dx / length };
    }).sort((a, b) => a.s - b.s);
    // 가까이 붙은 정류장은 하나만(셔틀이 너무 자주 서지 않게)
    route.stops = stops.filter((st, i) => i === 0 || st.s - stops[i - 1].s > 60);
    return route;
  };
})();
