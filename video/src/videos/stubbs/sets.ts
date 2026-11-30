// The sets of "This Town's Mayor Was a Cat for 20 Years": snowy Talkeetna in daylight (Nagley's General Store with a
// porch, log cabins, spruces, mountains far behind, the empty mayor's chair, the ballot board, the podium, the road
// for the tour bus), the parking lot with the box of kittens, and the cosy shop inside (counter, shelves, stove,
// windows on the mountains). Bright, warm materials everywhere. Kenney props mid / background.
import * as THREE from "three";
import { Batch, lam, V, Kit, boxGeo } from "../bridge/build";
import { rep, planksHD, roofHD, ctex } from "../bridge/paint";
import { ground, gableRoof, Lamp } from "../rats/hanoi";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { STORE, PORCH, LOT, CHAIR, BOARD, PODIUM, ROAD_Z, IN, ROOM, COUNTER, DESK } from "./layout";

export type Sets = { lamps: Lamp[]; bus: THREE.Group; kitBox: THREE.Group; confetti: THREE.Mesh[]; win: THREE.MeshBasicMaterial; winDay: THREE.Texture; winSet: THREE.Texture; paper: THREE.Mesh; mark: THREE.Mesh; stamp: THREE.Group; desk: THREE.Group };
const rng = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const M = (c: string) => twoTone(new THREE.MeshLambertMaterial({ color: new THREE.Color(c) }));
const snowTex = () => ctex("stSnow", 512, 512, (g, r) => { g.fillStyle = "#f4f6fb"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2400; i++) { g.fillStyle = ["#e4ebf6", "#ffffff", "#eaf0fa", "#fbf4ea"][i % 4]; g.fillRect(r() * 512, r() * 512, 3 + (i % 3), 3); } });
const roadTex = () => ctex("stRoad", 512, 512, (g, r) => { g.fillStyle = "#d4cdc6"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2000; i++) { g.fillStyle = ["#c6beb6", "#ded8d2", "#bfb7ae"][i % 3]; g.fillRect(r() * 512, r() * 512, 4, 3); } g.fillStyle = "#c2baaf"; g.fillRect(0, 150, 512, 22); g.fillRect(0, 340, 512, 22); });
const sign = (key: string, text: string, bg: string, fg: string, w = 1024, h = 256) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.font = `900 ${Math.round(h * 0.5)}px Georgia, serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, w / 2, h / 2 + 6, w - 60); });
/** a campaign poster: a scowling candidate in a tie on a coloured field */
const poster = (key: string, name: string, bg: string, face: string) => ctex(key, 512, 700, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 512, 700); g.strokeStyle = "#ffffff"; g.lineWidth = 16; g.strokeRect(12, 12, 488, 676);
  g.fillStyle = "#ffffff"; g.font = "900 96px Georgia, serif"; g.textAlign = "center"; g.fillText("VOTE", 256, 120);
  g.fillStyle = face; g.beginPath(); g.ellipse(256, 320, 110, 128, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#2a2430"; g.lineWidth = 8; g.stroke();
  g.fillStyle = "#2a2430"; for (const s of [-1, 1]) { g.beginPath(); g.arc(256 + s * 44, 312, 11, 0, Math.PI * 2); g.fill(); g.lineWidth = 14; g.beginPath(); g.moveTo(256 + s * 78, 270 + 0); g.lineTo(256 + s * 18, 290); g.stroke(); }
  g.lineWidth = 12; g.beginPath(); g.arc(256, 410, 44, Math.PI * 1.15, Math.PI * 1.85); g.stroke();   // a frown
  g.fillStyle = "#f4f1ea"; g.fillRect(180, 440, 152, 80); g.fillStyle = "#d8302a"; g.beginPath(); g.moveTo(256, 450); g.lineTo(278, 520); g.lineTo(256, 640); g.lineTo(234, 520); g.fill();
  g.fillStyle = "#ffffff"; g.font = "900 70px Georgia, serif"; g.fillText(name, 256, 672, 440); });
/** the window view: sky, white mountains and spruces; day or sunset */
const view = (key: string, sunset: boolean) => ctex(key, 512, 640, (g) => {
  const sk = g.createLinearGradient(0, 0, 0, 640); (sunset ? [[0, "#ff9a5a"], [0.5, "#ffc27a"], [1, "#ffe0a8"]] : [[0, "#6ab0f0"], [0.6, "#b8dcf8"], [1, "#eef6ff"]]).forEach(([o, c]) => sk.addColorStop(o as number, c as string));
  g.fillStyle = sk; g.fillRect(0, 0, 512, 640);
  if (sunset) { g.fillStyle = "#fff2c8"; g.beginPath(); g.arc(300, 390, 62, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = sunset ? "#e0a07a" : "#c8d8ee"; g.beginPath(); g.moveTo(0, 460); g.lineTo(90, 300); g.lineTo(150, 380); g.lineTo(250, 240); g.lineTo(350, 400); g.lineTo(430, 320); g.lineTo(512, 440); g.lineTo(512, 640); g.lineTo(0, 640); g.fill();
  g.fillStyle = sunset ? "#fff0e0" : "#ffffff"; g.beginPath(); g.moveTo(250, 240); g.lineTo(200, 320); g.lineTo(240, 305); g.lineTo(260, 330); g.lineTo(300, 300); g.lineTo(330, 340); g.fill();
  g.fillStyle = sunset ? "#fff4e6" : "#f6f9ff"; g.fillRect(0, 470, 512, 170);
  g.fillStyle = sunset ? "#5a3a3a" : "#2f6a4a"; for (const x of [40, 120, 410, 470, 340]) { g.beginPath(); g.moveTo(x, 330 + (x % 3) * 20); g.lineTo(x - 36, 520); g.lineTo(x + 36, 520); g.fill(); g.beginPath(); g.moveTo(x, 280 + (x % 3) * 20); g.lineTo(x - 28, 400); g.lineTo(x + 28, 400); g.fill(); }
});
const stampMark = () => ctex("stApproved", 256, 96, (g) => { g.clearRect(0, 0, 256, 96); g.strokeStyle = "#c8302a"; g.lineWidth = 8; g.strokeRect(6, 6, 244, 84); g.fillStyle = "#c8302a"; g.font = "900 46px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("APPROVED", 128, 50, 230); });

export function buildSets(R: THREE.Group, kit: Kit): Sets {
  const b = new Batch(), r = rng(1997), lamps: Lamp[] = [];
  let shop!: Pick<Sets, "win" | "winDay" | "winSet" | "paper" | "mark" | "stamp" | "desk">;
  const bx = (mat: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tile = 2.5) => b.add(boxGeo(V(x0, y0, z0), V(x1, y1, z1), tile), mat);
  const add = (name: string, x: number, y: number, z: number, s: number, rot = 0) => {
    const o = kit[name]; if (!o) return;
    b.addObject(o, new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0)), V(s, s, s)));
  };
  const snow = lam("stSnowM", () => ({ map: rep(snowTex(), 1, 1), color: "#fffaf2" }));
  const road = lam("stRoadM", () => ({ map: rep(roadTex(), 1, 1), color: "#fff4e8" }));
  const logs = lam("stLogs", () => ({ map: rep(planksHD(), 1, 1), color: "#d9a066" }));
  const logsD = lam("stLogsD", () => ({ map: rep(planksHD(), 1, 1), color: "#b8804a" }));
  const white = lam("stWhite", () => ({ color: "#ffffff" }));
  const roofS = lam("stRoofSnow", () => ({ color: "#f8f6f2" }));
  const trim = lam("stTrim", () => ({ color: "#fff6e4" }));
  const red = lam("stRed", () => ({ color: "#d8302a" }));
  const woodD = lam("stWoodD", () => ({ color: "#8a5a34" }));
  const gold = lam("stGold", () => ({ color: "#f0c24a" }));
  const glassM = lam("stGlass", () => ({ color: "#bfe0f6" }));
  const warmWin = lam("stWarmWin", () => ({ color: "#ffe2a0" }));
  const trees = ["pine", "pine-fall", "pine-crooked", "pine"];

  // ================= the town =================
  ground(b, snow, -700, 700, -700, 700, 0, 12);
  ground(b, road, -90, 90, ROAD_Z - 4, ROAD_Z + 4, 0.03, 8);
  ground(b, lam("stYard", () => ({ map: rep(snowTex(), 1, 1), color: "#fff1dc" })), -14, 24, -6, 8, 0.02, 8);   // the trampled snow in front of the store
  // Nagley's General Store: a big log building with a snowy false-front roof, a porch, a sign, warm windows
  { const { x0, x1, z0, z1, h } = STORE;
    bx(logs, x0, 0, z0, x1, h, z1);
    gableRoof(b, roofS, logs, x0, x1, z0, z1, h, 2.4, 0.7);
    bx(trim, x0 - 0.1, h - 0.15, z1, x1 + 0.1, h + 0.1, z1 + 0.12, 1);
    for (const x of [-6.2, -2.2, 2.2, 6.2]) { bx(trim, x - 0.95, 1.2, z1, x + 0.95, 3.2, z1 + 0.07, 1); bx(warmWin, x - 0.8, 1.35, z1 + 0.07, x + 0.8, 3.05, z1 + 0.09, 1); bx(trim, x - 0.03, 1.35, z1 + 0.09, x + 0.03, 3.05, z1 + 0.11, 1); bx(trim, x - 0.8, 2.17, z1 + 0.09, x + 0.8, 2.23, z1 + 0.11, 1); lamps.push({ p: V(x, 2.2, z1 + 1.0), k: 0.7 }); }
    bx(woodD, -0.9, 0, z1, 0.9, 2.7, z1 + 0.08, 1); bx(warmWin, -0.55, 1.5, z1 + 0.08, 0.55, 2.5, z1 + 0.1, 1);
    const p = PORCH; bx(lam("stPorch", () => ({ map: rep(planksHD(), 1, 1), color: "#e0b484" })), p.x0, 0, p.z0, p.x1, p.h, p.z1, 1.5);
    for (let i = 0; i < 2; i++) bx(logsD, -1.4, 0, p.z1 + i * 0.3, 1.4, p.h - (i + 1) * 0.13, p.z1 + (i + 1) * 0.3, 1);
    for (const x of [p.x0 + 0.3, -4.5, 4.5, p.x1 - 0.3]) bx(woodD, x - 0.1, p.h, p.z1 - 0.3, x + 0.1, 3.3, p.z1 - 0.1, 1);
    bx(roofS, p.x0 - 0.3, 3.3, p.z0, p.x1 + 0.3, 3.5, p.z1 + 0.2, 2);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 1.0), twoTone(new THREE.MeshLambertMaterial({ map: sign("stStoreSign", "NAGLEY'S GENERAL STORE", "#7a2a1e", "#ffe6a8", 1536, 208) }))); sg.position.set(0, 3.95, p.z1 + 0.28); R.add(sg);
    lamps.push({ p: V(-4.5, 2.8, p.z1 + 0.5), k: 0.6 }, { p: V(4.5, 2.8, p.z1 + 0.5), k: 0.6 });
    // barrels, crates, a bench, a sled on the porch
    for (const [n, x, z, s, ro] of [["barrel", -7.6, -6.4, 0.9, 0], ["crate", -8.0, -7.5, 0.9, 0.3], ["crate", 7.8, -6.6, 1.0, 0.5], ["barrel", 7.9, -7.8, 0.9, 0], ["bench", 6.0, -6.3, 1.2, 0]] as [string, number, number, number, number][]) add(n, x, PORCH.h, z, s, ro);
  }
  // log cabins along the street (snow on the roofs, warm lit windows), two rows so the town reads as a town
  const cabin = (cx: number, cz: number, w: number, d: number, h: number, mat: THREE.Material) => {
    bx(mat, cx - w / 2, 0, cz - d / 2, cx + w / 2, h, cz + d / 2); gableRoof(b, roofS, mat, cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2, h, 1.8, 0.6);
    bx(woodD, cx - 0.5, 0, cz + d / 2, cx + 0.5, 2.1, cz + d / 2 + 0.07, 1); bx(red, cx - 0.5, 2.1, cz + d / 2, cx + 0.5, 2.25, cz + d / 2 + 0.1, 1);
    for (const s of [-1, 1]) { bx(trim, cx + s * w * 0.3 - 0.6, 1.1, cz + d / 2, cx + s * w * 0.3 + 0.6, 2.2, cz + d / 2 + 0.06, 1); bx(warmWin, cx + s * w * 0.3 - 0.5, 1.2, cz + d / 2 + 0.06, cx + s * w * 0.3 + 0.5, 2.1, cz + d / 2 + 0.08, 1); }
    bx(white, cx + w * 0.2, h + 1.0, cz - 0.3, cx + w * 0.2 + 0.55, h + 2.4, cz + 0.25, 1);   // snowy chimney
  };
  [[-26, -14, 8, 6, 3.4, logsD], [-37, -16, 7, 6, 3.2, logs], [-48, -13, 8, 6, 3.4, logs], [27, -14, 8, 7, 3.4, logs], [39, -13, 7, 6, 3.3, logsD], [51, -15, 8, 6, 3.4, logs],
   [-30, -34, 8, 6, 3.4, logs], [-8, -38, 9, 7, 3.6, logsD], [14, -36, 8, 6, 3.4, logs], [34, -34, 8, 6, 3.3, logsD], [-15, 22, 7, 6, 3.2, logs], [14, 24, 8, 6, 3.4, logsD], [-34, 20, 8, 6, 3.4, logsD]].forEach(([x, z, w, d, h, m]) => cabin(x as number, z as number, w as number, d as number, h as number, m as THREE.Material));
  // spruces: dense ring beyond the cabins, scattered ones in the yard edges
  for (let i = 0; i < 140; i++) { const a = r() * Math.PI * 2, d = 55 + r() * 130, x = Math.cos(a) * d * 1.5, z = Math.sin(a) * d - 25; if (Math.abs(z - ROAD_Z) < 6 && Math.abs(x) < 80) continue; add(trees[i % 4], x, 0, z, 4.5 + r() * 3.5, r() * 6); }
  for (const [x, z] of [[-14, 6], [-12, -5], [24, 7], [26, -4], [-20, 8], [30, 8]]) add("pine", x, 0, z, 3.8 + r(), r() * 6);
  // MOUNTAINS: a long snowy range far behind the town (rock below, white caps above)
  const rockM = lam("stRock", () => ({ color: "#8a97b0" })), capM = lam("stCap", () => ({ color: "#ffffff" }));
  const peak = (x: number, z: number, rad: number, h: number) => {
    const geo = new THREE.ConeGeometry(rad, h, 9, 4); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < h / 2 - 1) { const k = 1 + (r() - 0.5) * 0.28; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, y + (r() - 0.5) * h * 0.06); } }
    geo.computeVertexNormals(); b.add(geo.clone().translate(x, h / 2, z), rockM);
    const cap = new THREE.ConeGeometry(rad * 0.46, h * 0.46, 9, 2); const q = cap.attributes.position;
    for (let i = 0; i < q.count; i++) { const k = 1 + (r() - 0.5) * 0.2; q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k); }
    cap.computeVertexNormals(); b.add(cap.scale(1.04, 1, 1.04).translate(x, h * 0.54 + h * 0.23 - 1, z), capM);
  };
  for (let i = 0; i < 14; i++) peak(-620 + i * 95 + (i % 3) * 20, -380 - (i % 4) * 40, 120 + (i % 3) * 30, 190 + (i % 5) * 45);
  for (let i = 0; i < 9; i++) peak(-470 + i * 120, -250 - (i % 2) * 30, 80 + (i % 3) * 20, 100 + (i % 4) * 25);

  // the mayor's chair: a red platform, a tall carved chair, gold trim, a MAYOR plaque, bunting
  { const c = CHAIR;
    bx(red, c.x - 1.3, 0, c.z - 1.2, c.x + 1.3, 0.35, c.z + 1.2, 1);
    bx(gold, c.x - 1.35, 0.3, c.z - 1.25, c.x + 1.35, 0.37, c.z + 1.25, 1);
    bx(woodD, c.x - 0.45, c.y, c.z - 0.4, c.x + 0.45, c.y + 0.55, c.z + 0.4, 1);                     // seat
    bx(red, c.x - 0.4, c.y + 0.55, c.z - 0.35, c.x + 0.4, c.y + 0.64, c.z + 0.35, 1);                 // cushion
    bx(woodD, c.x - 0.5, c.y, c.z - 0.45, c.x + 0.5, c.y + 1.9, c.z - 0.3, 1);                        // the tall back
    b.add(new THREE.SphereGeometry(0.22, 14, 10).translate(c.x, c.y + 1.95, c.z - 0.38), gold);
    for (const s of [-1, 1]) { bx(woodD, c.x + s * 0.55 - 0.06, c.y, c.z - 0.4, c.x + s * 0.55 + 0.06, c.y + 0.95, c.z + 0.4, 1); b.add(new THREE.SphereGeometry(0.1, 10, 8).translate(c.x + s * 0.55, c.y + 1.02, c.z + 0.4), gold); }
    for (const s of [-1, 1]) { bx(woodD, c.x + s * 1.45 - 0.06, 0, c.z + 1.0, c.x + s * 1.45 + 0.06, 3.0, c.z + 1.1, 1); }
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.42), twoTone(new THREE.MeshLambertMaterial({ map: sign("stMayorPl", "MAYOR", "#fff6dc", "#b8221a", 512, 160) }))); pl.position.set(c.x, c.y + 1.4, c.z - 0.28); pl.rotation.y = Math.PI; R.add(pl);
    const pl2 = pl.clone(); pl2.rotation.y = 0; pl2.position.set(c.x, c.y + 1.4, c.z - 0.22); R.add(pl2);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.7), twoTone(new THREE.MeshLambertMaterial({ map: sign("stReserved", "RESERVED FOR MAYOR", "#2a58b8", "#ffffff", 1024, 256), side: THREE.DoubleSide }))); sg.position.set(c.x, 2.9, c.z + 1.12); R.add(sg);
    for (let i = 0; i < 9; i++) { const x = c.x - 1.4 + i * 0.35; b.add(new THREE.ConeGeometry(0.14, 0.34, 4).rotateX(Math.PI).translate(x, 2.7 - 0.06 * Math.sin(i * 0.7), c.z + 1.08), i % 3 === 0 ? red : i % 3 === 1 ? white : lam("stBlue", () => ({ color: "#2a58b8" }))); }
    lamps.push({ p: V(c.x, 3.2, c.z + 2.4), k: 0.9 }); }
  // the ballot board: two big campaign posters on a plank frame + a ballot box
  { const c = BOARD;
    for (const s of [-1, 1]) bx(woodD, c.x + s * 2.3 - 0.07, 0, c.z - 0.1, c.x + s * 2.3 + 0.07, 3.3, c.z + 0.0, 1);
    bx(woodD, c.x - 2.4, 2.9, c.z - 0.12, c.x + 2.4, 3.1, c.z + 0.02, 1);
    [[-1.15, "stPosA", "VOTE GRUMP", "#d8302a", "#f3c9a0"], [1.15, "stPosB", "VOTE SNORE", "#2a58b8", "#e8b890"]].forEach(([dx, k, nm, bg, fc]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.6), twoTone(new THREE.MeshLambertMaterial({ map: poster(k as string, (nm as string).replace("VOTE ", ""), bg as string, fc as string), side: THREE.DoubleSide }))); m.position.set(c.x + (dx as number), 1.75, c.z + 0.06); R.add(m); });
    bx(woodD, c.x - 0.45, 0, c.z + 1.3, c.x + 0.45, 0.95, c.z + 2.1, 1); bx(lam("stSlot", () => ({ color: "#2a2430" })), c.x - 0.28, 0.95, c.z + 1.65, c.x + 0.28, 0.97, c.z + 1.75, 1);
    bx(gold, c.x - 0.5, 0.9, c.z + 1.25, c.x + 0.5, 0.99, c.z + 2.15, 1);
    lamps.push({ p: V(c.x, 3.4, c.z + 2.8), k: 0.9 }); }
  // the winner's podium: a plank stage with a red cloth, bunting and flags
  { const c = PODIUM;
    bx(lam("stStage", () => ({ map: rep(planksHD(), 1, 1), color: "#e8c08a" })), c.x - 2.2, 0, c.z - 1.6, c.x + 2.2, 0.55, c.z + 1.6, 1.5);
    bx(red, c.x - 0.7, 0.55, c.z - 0.5, c.x + 0.7, 1.1, c.z + 0.5, 1); bx(gold, c.x - 0.75, 1.1, c.z - 0.55, c.x + 0.75, 1.17, c.z + 0.55, 1);
    for (const s of [-1, 1]) { bx(woodD, c.x + s * 2.1 - 0.06, 0.55, c.z - 1.5, c.x + s * 2.1 + 0.06, 3.6, c.z - 1.4, 1); add("flag", c.x + s * 2.1, 3.3, c.z - 1.4, 1.1, s > 0 ? 0 : Math.PI); }
    for (let i = 0; i < 11; i++) { const x = c.x - 2.1 + i * 0.42; b.add(new THREE.ConeGeometry(0.16, 0.38, 4).rotateX(Math.PI).translate(x, 3.35 - 0.1 * Math.sin(i * 0.6), c.z - 1.45), i % 3 === 0 ? red : i % 3 === 1 ? white : lam("stBlue", () => ({ color: "#2a58b8" }))); }
    lamps.push({ p: V(c.x, 3.6, c.z + 2.6), k: 1.0 }); }
  // the parking lot: a trampled patch, a cart, crates, a fence and a lamp
  { const c = LOT;
    ground(b, lam("stLot", () => ({ map: rep(roadTex(), 1, 1), color: "#fff1e0" })), c.x - 8, c.x + 9, c.z - 8, c.z + 7, 0.03, 8);
    for (let x = c.x - 8; x <= c.x + 8; x += 2.4) add("fence_simple", x, 0, c.z - 8.5, 2.4, 0);
    for (const [n, x, z, s, ro] of [["crate", 2.2, -0.2, 1.0, 0.4], ["barrel", 3.6, 1.0, 0.8, 0], ["cart", -5.6, -2.5, 2.2, 0.6], ["crate", 4.6, -1.8, 0.9, 0.9]] as [string, number, number, number, number][]) add(n, c.x + x, 0.03, c.z + z, s, ro);
    bx(logs, c.x + 5.4, 0, c.z - 4, c.x + 8.2, 2.6, c.z - 1.6);   // a little shed behind the lot (with a warm window)
    gableRoof(b, roofS, logs, c.x + 5.4, c.x + 8.2, c.z - 4, c.z - 1.6, 2.6, 1.2, 0.4); bx(warmWin, c.x + 6.0, 1.2, c.z - 1.6, c.x + 7.4, 2.1, c.z - 1.58, 1);
    lamps.push({ p: V(c.x, 3.4, c.z + 3.4), k: 1.0 }); }

  // ================= the shop inside =================
  { const x0 = ROOM.x0, x1 = ROOM.x1, z0 = ROOM.z0, z1 = ROOM.z1, h = 3.7, cx = IN.x;
    const floor = lam("stFloor", () => ({ map: rep(planksHD(), 1, 1), color: "#f0c892" })), wall = lam("stWall", () => ({ map: rep(planksHD(), 1, 1), color: "#f2cf9a" })), beam = lam("stBeam", () => ({ color: "#9a6236" }));
    ground(b, floor, x0, x1, z0, z1, 0.03, 2.5);
    // walls: the back wall has a big window in the middle; side walls; a rug
    bx(wall, x0, 0, z0 - 0.3, cx - 1.9, h, z0); bx(wall, cx + 1.9, 0, z0 - 0.3, x1, h, z0); bx(wall, cx - 1.9, 0, z0 - 0.3, cx + 1.9, 0.9, z0); bx(wall, cx - 1.9, 2.9, z0 - 0.3, cx + 1.9, h, z0);
    for (const [a, c2, w2] of [[cx - 1.95, cx - 1.9, 1], [cx + 1.9, cx + 1.95, 1]]) bx(trim, a, 0.9, z0, c2, 2.9, z0 + 0.1, w2);
    bx(trim, cx - 1.95, 0.85, z0, cx + 1.95, 0.92, z0 + 0.14, 1); bx(trim, cx - 1.95, 2.9, z0, cx + 1.95, 2.97, z0 + 0.14, 1); bx(trim, cx - 0.03, 0.9, z0, cx + 0.03, 2.9, z0 + 0.1, 1);
    bx(wall, x0 - 0.3, 0, z0 - 0.3, x0, h, z1); bx(wall, x1, 0, z0 - 0.3, x1 + 0.3, h, z1);
    for (const y of [3.35]) bx(beam, x0, y, z0, x1, y + 0.18, z0 + 0.3, 1);
    bx(beam, x0, 3.3, z0 + 3.5, x1, 3.45, z0 + 3.8, 1); bx(beam, x0, 3.3, z0 + 8.5, x1, 3.45, z0 + 8.8, 1);
    ground(b, lam("stRug", () => ({ color: "#d8544a" })), cx - 4.5, cx + 4.5, -2.0, 2.8, 0.05, 3); ground(b, lam("stRug2", () => ({ color: "#f6e6c0" })), cx - 4.0, cx + 4.0, -1.6, 2.4, 0.06, 3);
    // the window view (day / sunset swap in world.ts)
    const winDay = view("stViewDay", false), winSet = view("stViewSet", true);
    const win = new THREE.MeshBasicMaterial({ map: winDay, color: new THREE.Color(1.15, 1.12, 1.05) });
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.0), win); wm.position.set(cx, 1.9, z0 - 0.04); wm.layers.set(NOINK); R.add(wm);
    // shelves on both sides of the window: three tiers of tins, jars, boxes and bottles
    const goods = ["#d8302a", "#f2c230", "#2f9fd8", "#5ab84a", "#ec6aa0", "#f4f1ea", "#ff8a2a"];
    const shelf = (sx0: number, sx1: number) => {
      bx(woodD, sx0, 0, z0 + 0.0, sx1, 3.0, z0 + 0.1, 1);
      for (const y of [0.5, 1.2, 1.9, 2.6]) { bx(woodD, sx0, y, z0 + 0.1, sx1, y + 0.06, z0 + 0.75, 1);
        for (let x = sx0 + 0.25; x < sx1 - 0.2; x += 0.34 + r() * 0.14) { const hh = 0.22 + r() * 0.28, kind = Math.floor(r() * 3), col = goods[Math.floor(r() * goods.length)];
          if (kind === 0) b.add(new THREE.CylinderGeometry(0.1, 0.1, hh, 10).translate(x, y + 0.06 + hh / 2, z0 + 0.4), lam("stG" + col, () => ({ color: col })));
          else if (kind === 1) bx(lam("stG" + col, () => ({ color: col })), x - 0.1, y + 0.06, z0 + 0.25, x + 0.1, y + 0.06 + hh, z0 + 0.55, 1);
          else b.add(new THREE.SphereGeometry(0.11, 10, 8).translate(x, y + 0.06 + 0.11, z0 + 0.4), lam("stG" + col, () => ({ color: col }))); } }
    };
    shelf(x0 + 0.4, cx - 2.2); shelf(cx + 2.2, x1 - 0.4);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.7), twoTone(new THREE.MeshLambertMaterial({ map: sign("stGen", "GENERAL STORE", "#7a2a1e", "#ffe6a8", 1024, 128) }))); sgn.position.set(cx, 3.25, z0 + 0.22); R.add(sgn);
    // the counter: planks, a front placard, a cash register, a candy jar, a bell
    const C = COUNTER;
    bx(woodD, C.x0, 0, C.z0, C.x1, C.h - 0.08, C.z1, 1); bx(lam("stTop", () => ({ map: rep(planksHD(), 1, 1), color: "#f0c892" })), C.x0 - 0.1, C.h - 0.08, C.z0 - 0.1, C.x1 + 0.1, C.h, C.z1 + 0.1, 1);
    const plc = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), twoTone(new THREE.MeshLambertMaterial({ map: sign("stOffice", "MAYOR'S OFFICE", "#fff6dc", "#b8221a", 768, 150) }))); plc.position.set(cx - 2.6, 0.55, C.z1 + 0.02); R.add(plc);
    bx(lam("stReg", () => ({ color: "#5a5a66" })), C.x0 + 0.6, C.h, C.z0 + 0.3, C.x0 + 1.5, C.h + 0.5, C.z0 + 1.0, 1); bx(gold, C.x0 + 0.65, C.h + 0.5, C.z0 + 0.35, C.x0 + 1.45, C.h + 0.6, C.z0 + 0.95, 1);
    b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.42, 14).translate(C.x1 - 0.8, C.h + 0.21, C.z0 + 0.7), lam("stJar", () => ({ color: "#ffd0e0" })));
    // a potbelly stove with a warm glow, a coat rack, sacks and barrels, a Christmas-y garland of lights
    b.add(new THREE.CylinderGeometry(0.5, 0.55, 1.2, 18).translate(x0 + 1.5, 0.6, z0 + 3.0), lam("stStove", () => ({ color: "#4a4a54" }))); b.add(new THREE.CylinderGeometry(0.1, 0.1, 3.2, 8).translate(x0 + 1.5, 2.4, z0 + 3.0), lam("stStove", () => ({ color: "#4a4a54" })));
    lamps.push({ p: V(x0 + 2.2, 1.0, z0 + 3.4), k: 0.9 });
    for (const [n, x, z, s, ro] of [["barrel", x1 - 1.2, z0 + 1.6, 1.0, 0], ["crate", x1 - 1.4, z0 + 3.2, 1.0, 0.4], ["barrel", x0 + 1.4, z0 + 1.2, 0.9, 0], ["crate", x0 + 1.3, z0 + 5.6, 0.9, 0.2], ["bench", x1 - 1.4, z0 + 6.6, 1.3, Math.PI / 2], ["barrel", x1 - 1.2, z0 + 8.4, 0.9, 0]] as [string, number, number, number, number][]) add(n, x, 0.03, z, s, ro);
    for (let i = 0; i < 12; i++) { const x = x0 + 1 + i * 1.7; lamps.push({ p: V(x, 3.1 - 0.15 * Math.sin(i * 1.1), z0 + 3.65), k: 0.5 }); }
    for (const x of [cx - 5, cx, cx + 5]) lamps.push({ p: V(x, 2.9, -1.0), k: 1.1 });
    lamps.push({ p: V(cx, 2.4, 2.0), k: 1.0 }, { p: V(cx - 3, 2.4, 2.0), k: 0.8 }, { p: V(cx + 3, 2.4, 2.0), k: 0.8 });
    // the garland lamps are drawn as little glowing beads in world.ts (lampDots)
    for (let i = 0; i < 14; i++) b.add(new THREE.SphereGeometry(0.07, 8, 6).translate(x0 + 0.8 + i * 1.3, 3.1 - 0.15 * Math.sin(i * 1.1 * 0.9), z0 + 3.65), lam("stBead" + (i % 3), () => ({ color: ["#ffd24a", "#ff6a5a", "#7ad0ff"][i % 3] })));
    // out of the windows: nothing but the painted view (the plane above); trees outside the side walls for any high camera
    for (let i = 0; i < 10; i++) add(trees[i % 4], x0 - 6 - (i % 3) * 3, 0, z0 + i * 1.5, 4 + (i % 3), i);
    for (let i = 0; i < 10; i++) add(trees[i % 4], x1 + 6 + (i % 3) * 3, 0, z0 + i * 1.5, 4 + (i % 3), i + 3);
    // the tiny desk on the counter (line 9): a little desk, a MAYOR plaque, a paper, an ink pad; the stamp is posed in world.ts
    const desk = new THREE.Group(); desk.position.copy(DESK); R.add(desk);
    { const dm = (geo: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number]) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = me.receiveShadow = true; desk.add(me); return me; };
      dm(new THREE.BoxGeometry(1.3, 0.05, 0.75), M("#7a4a2a"), [0, 0.55, 0.05]);
      for (const [x, z] of [[-0.58, -0.25], [0.58, -0.25], [-0.58, 0.32], [0.58, 0.32]]) dm(new THREE.BoxGeometry(0.06, 0.55, 0.06), M("#7a4a2a"), [x, 0.275, z]);
      dm(new THREE.BoxGeometry(0.4, 0.01, 0.4), M("#2a2a44"), [0.34, 0.585, 0.1]);   // ink pad
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), twoTone(new THREE.MeshLambertMaterial({ map: sign("stDeskPl", "MAYOR", "#f0c24a", "#4a2a10", 320, 90), side: THREE.DoubleSide }))); pl.position.set(-0.4, 0.67, -0.25); pl.rotation.x = -0.2; desk.add(pl); }
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.46).rotateX(-Math.PI / 2), twoTone(new THREE.MeshLambertMaterial({ color: "#fffdf4", side: THREE.DoubleSide }))); paper.position.set(0, 0.585, 0.05); desk.add(paper);
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.17).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: stampMark(), transparent: true, depthWrite: false, side: THREE.DoubleSide })); mark.position.set(0, 0.592, 0.06); mark.rotation.y = 0.12; mark.visible = false; mark.layers.set(NOINK); desk.add(mark);
    const stamp = new THREE.Group(); { const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 12), M("#8a5a34")); sh.position.y = 0.17; stamp.add(sh); const st = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.12), M("#c8302a")); stamp.add(st); stamp.traverse((o) => { (o as THREE.Mesh).castShadow = true; }); }
    stamp.visible = false; R.add(stamp);
    shop = { win, winDay, winSet, paper, mark, stamp, desk };
  }
  b.build(R);

  // ---- the tour bus: orange-and-cream, big windows, a roof sign; parked along the road at BUS_STOP by world.ts ----
  const bus = new THREE.Group();
  { const body = M("#f2a31f"), cream = M("#fff4d8"), blk = M("#22222a"), gl = M("#7ac0e8");
    const addB = (geo: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number]) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = me.receiveShadow = true; bus.add(me); return me; };
    addB(new THREE.BoxGeometry(8.4, 1.5, 2.6), body, [0, 1.15, 0]); addB(new THREE.BoxGeometry(8.4, 1.3, 2.5), cream, [0, 2.55, 0]); addB(new THREE.BoxGeometry(8.5, 0.12, 2.7), body, [0, 3.25, 0]);
    for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) addB(new THREE.BoxGeometry(1.0, 0.8, 0.05), gl, [-3.4 + i * 1.36, 2.6, s * 1.27]); addB(new THREE.BoxGeometry(8.0, 0.1, 0.06), M("#d8302a"), [0, 1.95, s * 1.32]); }
    addB(new THREE.BoxGeometry(0.06, 0.9, 2.2), gl, [4.22, 2.55, 0]); for (const s of [-1, 1]) addB(new THREE.SphereGeometry(0.17, 10, 8), M("#fff6c0"), [4.22, 0.9, s * 0.85]);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 0.9), twoTone(new THREE.MeshLambertMaterial({ map: sign("stBusSign", "ALASKA TOURS", "#2a58b8", "#fff6dc", 1024, 192), side: THREE.DoubleSide }))); sgn.position.set(0, 1.45, 1.33); bus.add(sgn);
    const sg2 = sgn.clone(); sg2.position.z = -1.33; sg2.rotation.y = Math.PI; bus.add(sg2);
    for (const x of [-2.8, 2.8]) for (const s of [-1, 1]) addB(new THREE.CylinderGeometry(0.62, 0.62, 0.34, 18).rotateX(Math.PI / 2), blk, [x, 0.62, s * 1.15]);
    bus.position.set(-80, 0, ROAD_Z); bus.traverse((o) => { o.userData.noGuard = true; }); R.add(bus); }
  // ---- the box of kittens (Lauri holds it; kittens are posed in world.ts) ----
  const kitBox = new THREE.Group();
  { const bm = M("#c89a5a"), bd = M("#a87a40");
    const addK = (geo: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number]) => { const me = new THREE.Mesh(geo, m); me.position.set(...p); me.castShadow = me.receiveShadow = true; kitBox.add(me); return me; };
    addK(new THREE.BoxGeometry(0.8, 0.05, 0.6), bd, [0, 0.025, 0]);
    addK(new THREE.BoxGeometry(0.8, 0.34, 0.04), bm, [0, 0.17, 0.3]); addK(new THREE.BoxGeometry(0.8, 0.34, 0.04), bm, [0, 0.17, -0.3]);
    addK(new THREE.BoxGeometry(0.04, 0.34, 0.6), bm, [0.4, 0.17, 0]); addK(new THREE.BoxGeometry(0.04, 0.34, 0.6), bm, [-0.4, 0.17, 0]);
    addK(new THREE.BoxGeometry(0.5, 0.01, 0.22), M("#fff6dc"), [0, 0.02, 0.32]); kitBox.traverse((o) => { o.userData.noGuard = true; }); kitBox.visible = false; R.add(kitBox); }
  // ---- confetti: 110 little coloured flakes, flown by world.ts ----
  const confetti: THREE.Mesh[] = [];
  { const cols = ["#d8302a", "#f2c230", "#2f9fd8", "#5ab84a", "#ec6aa0", "#ff8a2a", "#ffffff"];
    for (let i = 0; i < 110; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.1), new THREE.MeshBasicMaterial({ color: new THREE.Color(cols[i % 7]).multiplyScalar(1.3), side: THREE.DoubleSide })); m.layers.set(NOINK); m.visible = false; confetti.push(m); R.add(m); } }
  return { lamps, bus, kitBox, confetti, ...shop };
}
export const SET_KIT = ["pine", "pine-fall", "pine-crooked", "fence_simple", "barrel", "crate", "cart", "bench", "flag"];
