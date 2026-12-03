/* kmou-sea.js: 아치섬 바다. 해양대만의 놀이.
   - 바다 물판(그리기 1번, 낮은 품질에서도 같음), 잔물결은 텍스처를 흘려서 낸다(매 프레임 계산 없음)
   - 실습선 부두의 큰 실습선(상자 몇 개를 합친 메시 2개, 다가가면 견학 XP 한 번)
   - 작은 배: 부두에서 E로 타고, W/S 앞뒤, A/D 방향. 땅에 닿으면 멈추고, 물가에서 E로 내린다
   - 낚시: 물가나 멈춘 배 위에서 E, 찌가 흔들리면 다시 E. 잡은 물고기 도감은 저장 "<학교id>.sea.v1" {fish:{id:개수}, ship:1, boat:1}
   - 갈매기 떼(InstancedMesh 1개)
   K.boat {active, drive(dt,input), y()} 는 player.js 가, K.seaPrompt/K.seaInteract 는 ui.js 가 부른다. */
(function () {
  "use strict";
  const K = window.KRPG, L = (a, b) => I18N.L(a, b);
  const SAVE = window.SCHOOL.id + ".sea.v1";
  // 부산 앞바다에서 흔히 낚이는 물고기(이름만, 크기는 놀이용 대략값). 고등어는 부산시 시어(市魚)
  const FISH = [
    { id: "mackerel", n: "고등어", en: "Mackerel", w: 30, cm: [25, 40], xp: 15 },
    { id: "jack", n: "전갱이", en: "Horse mackerel", w: 25, cm: [15, 30], xp: 12 },
    { id: "rockfish", n: "볼락", en: "Rockfish", w: 18, cm: [12, 25], xp: 18 },
    { id: "goby", n: "망둥어", en: "Goby", w: 14, cm: [8, 18], xp: 10 },
    { id: "seabream", n: "감성돔", en: "Black sea bream", w: 6, cm: [25, 50], xp: 40 },
    { id: "flounder", n: "도다리", en: "Flounder", w: 5, cm: [20, 35], xp: 35 },
    { id: "octopus", n: "주꾸미", en: "Webfoot octopus", w: 4, cm: [10, 20], xp: 30 },
    { id: "boot", n: "누가 잃어버린 장화 한 짝", en: "Someone's lost rubber boot", w: 3, cm: [28, 28], xp: 5 }
  ];
  const load = () => { try { return JSON.parse(localStorage.getItem(SAVE)) || {}; } catch (e) { return {}; } };
  const S = Object.assign({ fish: {} }, load());
  const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} };

  K.onBuilt(function () {
    const D = K.D, T = K.T, scene = K.scene, P = K.player;
    if (!D.sea || !K.waterAt) return;
    const SEA = K.seaLevel, [X0, Z0, X1, Z1] = D.bounds;
    const isSea = (x, z) => K.waterAt(x, z) != null && !K.buildingAt(x, z);

    /* 물판: 지도보다 넓게 깔아 수평선까지 바다로 보이게 */
    const tc = document.createElement("canvas"); tc.width = tc.height = 128;
    const g = tc.getContext("2d"); g.fillStyle = "#2f6f95"; g.fillRect(0, 0, 128, 128);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 260; i++) { g.fillStyle = rnd() < .5 ? "rgba(255,255,255,.10)" : "rgba(10,40,70,.12)"; g.fillRect(rnd() * 128, rnd() * 128, 3 + rnd() * 9, 1 + rnd() * 1.5); }
    const tex = new T.CanvasTexture(tc); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(60, 60);
    if ("colorSpace" in tex) tex.colorSpace = T.SRGBColorSpace;
    const W = (X1 - X0) + 6000, H = (Z1 - Z0) + 6000;
    const water = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshLambertMaterial({ map: tex, color: "#ffffff" }));
    water.rotation.x = -Math.PI / 2; water.position.set((X0 + X1) / 2, SEA - .05, (Z0 + Z1) / 2);
    water.receiveShadow = false; water.renderOrder = -1;
    scene.add(water);

    /* 부두 자리: 실습선 부두 명소에서 가장 가까운 물가, 바다 쪽 방향 */
    function shoreFrom(x, z) {
      let best = null;
      for (let r = 4; r < 160 && !best; r += 3) for (let i = 0; i < 48; i++) {
        const a = i / 48 * Math.PI * 2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        if (isSea(px, pz)) { best = [px, pz, a]; break; }
      }
      return best;
    }
    const pierSpot = [-34, -111]; // OSM marina 지점(content/roles.json 의 pier 명소와 같음)
    const sh = shoreFrom(pierSpot[0], pierSpot[1]) || [pierSpot[0], pierSpot[1] - 20, -Math.PI / 2];
    const out = [Math.cos(sh[2]), Math.sin(sh[2])]; // 바다 쪽
    // 물가에서 바다 쪽으로 더 나가 깊은 물이 시작되는 곳
    let dx = sh[0], dz = sh[1]; for (let i = 0; i < 20 && !isSea(dx + out[0] * 6, dz + out[1] * 6); i++) { dx += out[0] * 2; dz += out[1] * 2; }
    const dock = { x: dx, z: dz, ox: out[0], oz: out[1] };

    /* 실습선: 선체, 갑판, 선교, 굴뚝을 상자로. 재질 2개(흰색, 진한 청색)라 그리기 2번 */
    const ship = new T.Group();
    const white = new T.MeshLambertMaterial({ color: "#f2f4f5" }), navy = new T.MeshLambertMaterial({ color: "#1d3557" });
    const red = new T.MeshLambertMaterial({ color: "#b23a3a" });
    const box = (w, h, d, x, y, z, m) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = K.tier !== "low"; ship.add(b); return b; };
    // 선체(길이 96m, 폭 15m) 뱃머리는 좁게
    box(15, 7, 80, 0, 2.5, -4, navy); box(11, 7, 10, 0, 2.5, 41, navy); box(6, 7, 6, 0, 2.5, 48, navy);
    box(15.2, 1.2, 80.2, 0, -.6, -4, red); // 흘수선 아래 빨간 띠
    box(14, 1, 92, 0, 6.5, 0, white);      // 갑판
    box(12, 9, 26, 0, 11.5, -14, white);   // 선실
    box(10, 4, 12, 0, 17.5, -10, white);   // 선교
    box(16, .6, 3, 0, 19.7, -6, white);    // 선교 날개
    box(3.5, 8, 4, 0, 20, -24, navy);      // 굴뚝
    box(.5, 16, .5, 0, 24, 18, white);     // 앞 돛대
    box(.4, 10, .4, 0, 27, -10, white);    // 위 돛대
    // 창문 줄(선실): 진한 띠
    box(12.1, 1, 24, 0, 13, -14, navy); box(12.1, 1, 24, 0, 10, -14, navy);
    // 실습선 자리: 부두에서 가까운 곳 중 선체(길이 100m, 폭 18m)가 모두 바다에 뜨는 곳과 방향을 찾는다
    const hullFree = (x, z, yaw) => {
      const ax = Math.sin(yaw), az = Math.cos(yaw);
      for (const a of [-50, -33, -16, 0, 16, 33, 50]) for (const b of [-9, 0, 9]) if (!isSea(x + ax * a + az * b, z + az * a - ax * b)) return false;
      return true;
    };
    let best = null;
    for (let r = 20; r <= 260 && !best; r += 10) for (let i = 0; i < 24 && !best; i++) {
      const a = i / 24 * Math.PI * 2, x = dock.x + Math.cos(a) * r, z = dock.z + Math.sin(a) * r;
      for (let k = 0; k < 12; k++) { const yaw = k / 12 * Math.PI; if (hullFree(x, z, yaw)) { best = [x, z, yaw]; break; } }
    }
    if (!best) best = [dock.x + out[0] * 60, dock.z + out[1] * 60, Math.atan2(out[1], -out[0])];
    ship.position.set(best[0], SEA, best[1]); ship.rotation.y = best[2];
    const along = [Math.sin(best[2]), Math.cos(best[2])];
    // 배 이름 판
    const nc = document.createElement("canvas"); nc.width = 512; nc.height = 96; const ng = nc.getContext("2d");
    ng.fillStyle = "#1d3557"; ng.fillRect(0, 0, 512, 96); ng.fillStyle = "#fff"; ng.font = "bold 58px sans-serif"; ng.textAlign = "center"; ng.textBaseline = "middle";
    ng.fillText(L("실습선  아치호", "TRAINING SHIP ACHI"), 256, 50);
    const plate = new T.Mesh(new T.PlaneGeometry(22, 4), new T.MeshBasicMaterial({ map: new T.CanvasTexture(nc) }));
    const plate2 = plate.clone(); plate.position.set(7.6, 3.5, 20); plate.rotation.y = Math.PI / 2; plate2.position.set(-7.6, 3.5, 20); plate2.rotation.y = -Math.PI / 2;
    ship.add(plate, plate2);
    scene.add(ship);
    K.trainingShip = ship;

    /* 작은 배 */
    const boat = new T.Group();
    const hull = new T.Mesh(new T.BoxGeometry(2.2, .9, 5), new T.MeshLambertMaterial({ color: "#f4f1ea" })); hull.position.y = .25; boat.add(hull);
    const bow = new T.Mesh(new T.CylinderGeometry(0, 1.1, 1.6, 4, 1), hull.material); bow.rotation.set(Math.PI / 2, Math.PI / 4, 0); bow.scale.set(1, 1, .55); bow.position.set(0, .25, 3.2); boat.add(bow);
    const stripe = new T.Mesh(new T.BoxGeometry(2.25, .25, 5.05), new T.MeshLambertMaterial({ color: "#0a6fb3" })); stripe.position.y = .45; boat.add(stripe);
    const motor = new T.Mesh(new T.BoxGeometry(.5, 1, .5), navy); motor.position.set(0, .4, -2.6); boat.add(motor);
    boat.traverse(o => { if (o.isMesh) o.castShadow = K.tier !== "low"; });
    scene.add(boat);
    const B = { x: dock.x + out[0] * 4, z: dock.z + out[1] * 4, yaw: Math.atan2(out[0], out[1]), speed: 0, home: null };
    B.home = { x: B.x, z: B.z, yaw: B.yaw };
    let t = 0;
    const boatY = () => SEA + Math.sin(t * 1.7) * .08;
    const placeBoat = () => { boat.position.set(B.x, boatY() - .05, B.z); boat.rotation.set(Math.sin(t * 1.3) * .03, B.yaw, Math.sin(t * 1.1) * .04 - B.turn * .05 || 0); };
    B.turn = 0; placeBoat();

    const boatApi = K.boat = {
      active: false,
      y: () => boatY() + .35,
      drive(dt, input) {
        const thr = -input.z, steer = input.x;
        B.speed += (thr * (input.run ? 13 : 8) - B.speed) * Math.min(1, dt * 1.6);
        if (Math.abs(thr) < .05) B.speed *= Math.exp(-dt * .5);
        B.turn = steer;
        B.yaw -= steer * dt * (.5 + Math.min(1, Math.abs(B.speed) / 6)) * (B.speed < -.2 ? -1 : 1);
        const nx = B.x + Math.sin(B.yaw) * B.speed * dt, nz = B.z + Math.cos(B.yaw) * B.speed * dt;
        const bowX = nx + Math.sin(B.yaw) * 2.6 * Math.sign(B.speed || 1), bowZ = nz + Math.cos(B.yaw) * 2.6 * Math.sign(B.speed || 1);
        const inside = nx > X0 + 10 && nx < X1 - 10 && nz > Z0 + 10 && nz < Z1 - 10;
        if (inside && isSea(nx, nz) && isSea(bowX, bowZ) && !hitsShip(bowX, bowZ)) { B.x = nx; B.z = nz; }
        else { B.speed *= -.2; }
        P.pos.x = B.x; P.pos.z = B.z; P.yaw = B.yaw; P.speed = Math.abs(B.speed);
        let d = B.yaw + Math.PI - P.cam.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
        if (Math.abs(B.speed) > 1) P.cam.yaw += d * Math.min(1, dt * 2);
      }
    };
    function hitsShip(x, z) {
      const dx = x - ship.position.x, dz = z - ship.position.z;
      const a = dx * along[0] + dz * along[1], b = dx * -along[1] + dz * along[0];
      return Math.abs(a) < 51 && Math.abs(b) < 9;
    }
    // 내릴 곳: 배 가까운 땅
    function landing() {
      for (let r = 3; r <= 9; r += 1) for (let i = 0; i < 24; i++) {
        const a = i / 24 * Math.PI * 2, x = B.x + Math.cos(a) * r, z = B.z + Math.sin(a) * r;
        if (!P.blocked(x, z) && Math.abs(K.hAt(x, z) - SEA) < 6) return [x, z];
      }
      return null;
    }

    /* 낚시 */
    let fish = null; // {phase:"wait"|"bite", t, until}
    const bob = new T.Mesh(new T.SphereGeometry(.18, 8, 6), red); bob.visible = false; scene.add(bob);
    const nearWater = () => {
      if (boatApi.active) return Math.abs(B.speed) < .6 ? [B.x + Math.sin(B.yaw + 1.57) * 3, B.z + Math.cos(B.yaw + 1.57) * 3] : null;
      if (K.vehicles?.active) return null;
      const f = [P.pos.x + Math.sin(P.yaw) * 3, P.pos.z + Math.cos(P.yaw) * 3];
      if (isSea(...f)) return f;
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, x = P.pos.x + Math.cos(a) * 3.2, z = P.pos.z + Math.sin(a) * 3.2; if (isSea(x, z)) return [x, z]; }
      return null;
    };
    const nearBoat = () => !boatApi.active && !K.vehicles?.active && Math.hypot(P.pos.x - B.x, P.pos.z - B.z) < 6;
    function pick() {
      let s = 0; for (const f of FISH) s += f.w; let r = Math.random() * s;
      for (const f of FISH) if ((r -= f.w) < 0) return f; return FISH[0];
    }
    function startFishing(spot) {
      fish = { phase: "wait", t: 0, until: 1.8 + Math.random() * 3.5, x: spot[0], z: spot[1] };
      bob.position.set(spot[0], SEA + .05, spot[1]); bob.visible = true;
      K.toast(L("찌를 던졌다. 입질을 기다리자.", "Line cast. Wait for a bite."));
    }
    function reel() {
      if (fish.phase === "bite") {
        const f = pick(), cm = Math.round(f.cm[0] + Math.random() * (f.cm[1] - f.cm[0]));
        const first = !S.fish[f.id]; S.fish[f.id] = (S.fish[f.id] || 0) + 1; save();
        const kinds = FISH.filter(x => S.fish[x.id]).length;
        K.toast(L(`${f.n} ${f.id === "boot" ? "" : cm + "cm "}낚았다!${first ? " (도감 새 항목)" : ""}  ${kinds}/${FISH.length}`, `Caught: ${f.en}${f.id === "boot" ? "" : " " + cm + " cm"}!${first ? " (new in log)" : ""}  ${kinds}/${FISH.length}`), first);
        K.rpg.addXP(first ? f.xp * 2 : f.xp, L("낚시", "Fishing"));
        if (kinds === FISH.length && !S.allFish) { S.allFish = 1; save(); K.rpg.addXP(300, L("물고기 도감 완성", "Fish log complete")); K.toast(L("물고기 도감 완성! 아치섬 낚시왕", "Fish log complete! Achi Island angler"), true); }
      } else K.toast(L("너무 일찍 당겼다. 물고기가 달아났다.", "Too early. The fish got away."));
      fish = null; bob.visible = false;
    }

    K.seaPrompt = () => {
      if (fish) return fish.phase === "bite" ? L("입질! 지금 당기기", "A bite! Reel in now") : L("입질 기다리는 중 (E 걷기)", "Waiting for a bite (E to reel in)");
      if (boatApi.active) {
        if (Math.abs(B.speed) < .6 && landing()) return L("배에서 내리기", "Get off the boat") + "  |  " + L("물에 닿으면 낚시도 된다", "or stay and fish");
        if (Math.abs(B.speed) < .6) return L("낚시하기", "Fish");
        return null;
      }
      if (nearBoat()) return L("작은 배 타기 (W/S 앞뒤, A/D 방향)", "Board the boat (W/S throttle, A/D steer)");
      if (nearWater()) return L("낚시하기", "Fish");
      return null;
    };
    K.seaInteract = () => {
      if (fish) { reel(); return true; }
      if (boatApi.active) {
        if (Math.abs(B.speed) >= .6) return false;
        const land = landing();
        if (land) { boatApi.active = false; P.pos.set(land[0], K.hAt(land[0], land[1]), land[1]); B.speed = 0; K.toast(L("배에서 내렸다.", "You step ashore.")); return true; }
        const s = nearWater(); if (s) { startFishing(s); return true; }
        return false;
      }
      if (nearBoat()) {
        boatApi.active = true; B.speed = 0;
        if (!S.boat) { S.boat = 1; save(); K.rpg.addXP(30, L("첫 항해", "First voyage")); }
        K.toast(L("배에 올랐다. W로 출발, 물가에서 멈추고 E로 내린다.", "Aboard. W to go. Stop near shore and press E to get off."));
        return true;
      }
      const s = nearWater(); if (s) { startFishing(s); return true; }
      return false;
    };

    /* 갈매기 떼: 부두 위를 도는 하얀 V자 8마리 */
    const gullGeo = new T.BufferGeometry();
    gullGeo.setAttribute("position", new T.Float32BufferAttribute([0, 0, .3, -.9, .25, -.1, 0, 0, -.2, 0, 0, .3, 0, 0, -.2, .9, .25, -.1], 3));
    gullGeo.computeVertexNormals();
    const N = K.tier === "low" ? 5 : 9;
    const gulls = new T.InstancedMesh(gullGeo, new T.MeshBasicMaterial({ color: "#f8f8f8", side: T.DoubleSide }), N);
    gulls.frustumCulled = false; scene.add(gulls);
    const m4 = new T.Matrix4(), q = new T.Quaternion(), e3 = new T.Euler(), v3 = new T.Vector3(), s3 = new T.Vector3();
    const GC = [dock.x + out[0] * 20, dock.z + out[1] * 20];

    let shipSeen = !!S.ship, fr = 0;
    K.onFrame(dt => {
      t += dt;
      tex.offset.x = (t * .004) % 1; tex.offset.y = (t * .0025) % 1;
      if (!boatApi.active) { B.speed *= Math.exp(-dt); B.turn = 0; }
      placeBoat();
      if (boatApi.active) { P.mesh.position.set(B.x - Math.sin(B.yaw) * .8, boatY() + .1, B.z - Math.cos(B.yaw) * .8); P.mesh.rotation.y = B.yaw; P.mesh.visible = true; }
      if ((fr++ & 1) === 0) {
        for (let i = 0; i < N; i++) {
          const a = t * (.25 + i * .03) + i * 2.1, r = 18 + (i % 4) * 9;
          v3.set(GC[0] + Math.cos(a) * r, SEA + 14 + (i % 3) * 5 + Math.sin(t + i) * 1.5, GC[1] + Math.sin(a) * r);
          e3.set(0, -a, Math.sin(t * 6 + i) * .35); q.setFromEuler(e3); s3.setScalar(1.3);
          m4.compose(v3, q, s3); gulls.setMatrixAt(i, m4);
        }
        gulls.instanceMatrix.needsUpdate = true;
      }
      if (fish) {
        fish.t += dt;
        if (boatApi.active && Math.abs(B.speed) > 1) { fish = null; bob.visible = false; }
        else if (fish.phase === "wait" && fish.t > fish.until) { fish.phase = "bite"; fish.t = 0; K.toast(L("찌가 쑥 들어갔다! E", "The float dips! E")); }
        else if (fish.phase === "bite" && fish.t > 1.6) { K.toast(L("놓쳤다. 다시 던져 보자.", "Missed it. Try another cast.")); fish = null; bob.visible = false; }
        if (fish) bob.position.y = SEA + .05 + (fish.phase === "bite" ? -.15 + Math.sin(t * 30) * .08 : Math.sin(t * 3) * .04);
        if (fish && !boatApi.active && Math.hypot(P.pos.x - fish.x, P.pos.z - fish.z) > 8) { fish = null; bob.visible = false; }
      }
      if (!shipSeen && (fr & 15) === 0 && Math.hypot(P.pos.x - ship.position.x, P.pos.z - ship.position.z) < 70) {
        shipSeen = true; S.ship = 1; save(); K.rpg.addXP(40, L("실습선 견학", "Training ship visit"));
        K.toast(L("실습선이다. 해사대학 학생들은 이런 배를 타고 승선 실습을 나간다.", "A training ship. Maritime college cadets go to sea on ships like this."), true);
      }
    });
  });
})();
