// node tests/run.js tests/seatest.js /tmp/kmou-sea : 바다 물판, 실습선, 작은 배 타고 움직이기, 낚시가 도는지 본다.
module.exports = async ({ browser, base, out }) => {
  const page = await browser.newPage({ viewport: { width: 1100, height: 700 } }), errs = [];
  page.on("pageerror", e => errs.push(e.message));
  await page.addInitScript(() => localStorage.setItem("kmou.role.v1", JSON.stringify({ role: "fresh" })));
  await page.goto(base + "index.html?gfx=mid", { waitUntil: "commit" });
  await page.waitForFunction(() => window.__g && window.__g.player && window.__g.boat, null, { timeout: 90000 });
  await page.waitForTimeout(1500);
  // 작은 배 옆으로 옮겨 타기
  const r0 = await page.evaluate(() => { const K = window.__g; K.closeCard(); const s = K.trainingShip.position;
    const b = K.scene.children.find(o => o.isGroup && o !== K.trainingShip && o.children.length === 4 && Math.abs(o.position.y - K.seaLevel) < 1);
    K.player.pos.set(b.position.x - 3, 0, b.position.z); return { ship: [s.x, s.z].map(Math.round), boat: [b.position.x, b.position.z].map(Math.round), prompt: K.seaPrompt() }; });
  console.log("near boat", JSON.stringify(r0));
  await page.evaluate(() => window.__g.closeCard()); await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/sea-pier.png` });
  await page.evaluate(() => { window.__g.closeCard(); window.__g.emit("act"); });
  if (!(await page.evaluate(() => window.__g.boat.active))) throw Error("boat not boarded: " + r0.prompt);
  const p0 = await page.evaluate(() => window.__g.player.pos.toArray());
  await page.keyboard.down("KeyW"); await page.waitForTimeout(2500); await page.keyboard.up("KeyW");
  const p1 = await page.evaluate(() => window.__g.player.pos.toArray());
  const moved = Math.hypot(p1[0] - p0[0], p1[2] - p0[2]);
  console.log("boat moved", moved.toFixed(1));
  await page.screenshot({ path: `${out}/sea-boat.png` });
  if (moved < 3) throw Error("boat did not move");
  const wet = await page.evaluate(() => { const K = window.__g; return K.waterAt(K.player.pos.x, K.player.pos.z) != null; });
  if (!wet) throw Error("boat left the water");
  // 멈추고 낚시
  await page.waitForTimeout(3000);
  const fishing = await page.evaluate(async () => { const K = window.__g; K.boat.active && (K.boat.drive(0, { x: 0, z: 0 }));
    const s = JSON.parse(localStorage.getItem("kmou.sea.v1") || "{}");
    return { prompt: K.seaPrompt(), seen: s }; });
  console.log("fishing", JSON.stringify(fishing));
  if (errs.length) throw Error("errors: " + errs.join(" | "));
};
