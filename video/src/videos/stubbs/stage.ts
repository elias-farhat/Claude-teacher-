// Who is on stage at time t in "This Town's Mayor Was a Cat for 20 Years" (3D cast; Stubbs himself is world.ts's cat).
// Warm and wholesome: the townsfolk wave (hook), shrug at the empty chair, Lauri finds the kittens, the town frowns at the
// candidates then writes in the cat, cheers, queues up with cameras, pets, applauds. No speech bubbles, no gore, never the
// 2013 dog attack. Everyone cheats toward the camera (south); nothing stands between the camera's side and a face.
import * as THREE from "three";
import type { Place, FxPlace } from "../bridge/cast";
import { Pen } from "../bridge/toon";
import { V } from "../bridge/build";
import { wt, Cam, V3, LAURI_AT, setFaceCam } from "./story";
import { CHAIR, BOARD, PODIUM, ROAD_Z, BUS_STOP, IN, COUNTER } from "./layout";
import type { Lamp } from "../rats/hanoi";
import { LAMP } from "./looks";
import { person as person0, personKey as personKey0, Look, Extra } from "./people";
import { LAURI, FOLK, TOURIST } from "./people";
import type { Outfit } from "../bridge/toon";

type C3 = [number, number, number];
type ML = Parameters<typeof person0>[1];
const CARD_G: Record<string, string> = { fist: "point", hug: "clutch", lift: "cheer", charge: "point", flee: "cheer", stir: "hold", shrug2: "palm", aim: "point", swing: "cheer", salute: "tip", clap: "clutch", flail: "cheer", slam: "point", whisper: "tip", nose: "tip", recoil: "cheer", shake: "clutch", tear: "hold", pull: "hold", pullLow: "hold", fold: "clutch" };
const person = (o: Outfit, l: Look, x: Extra) => person0(o, { ...l, mode: l.mode === "run" ? "stroll" : l.mode, gest: (CARD_G[l.gest ?? ""] ?? l.gest) } as ML, x as never);
const personKey = (n: string, l: Look, x: Extra) => personKey0(n, l as unknown as ML, x as never);
export type FxCard = FxPlace & { yaw?: number };
export type Stage = { places: Place[]; fx: FxCard[]; lights: (Lamp & { col: C3 })[] };
const LEAD = 2 / 30;
const HI: [number, number, number] = [600, 1000, 1];
const blinkAt = (t: number, seed: number) => {
  const per = 0.5 + ((Math.sin(seed * 91.7) + 1) / 2) * 1.8, ph = ((t + seed * 0.37) % per) / per;
  const b = ph * per * 30; return b < 4 ? [0.6, 1, 1, 0.6][Math.floor(b)] : 0;
};
const q = (x: number, n: number) => Math.round(x * n) / n;
const after = (t: number, ln: number, w: string | number) => t >= wt(ln, w) - LEAD;
const between = (t: number, a: number, b: number) => t >= a && t < b;
const warm = (p: THREE.Vector3, k: number) => ({ p, k, col: LAMP });
let CAM = new THREE.Vector3();
const P = (name: string, o: Outfit, l: Look, x: Extra, at: V3 | THREE.Vector3, opt: { scale?: number; turn?: number; yaw?: number } = {}): Place => {
  const a = at instanceof THREE.Vector3 ? at : V(...at);
  const yaw = opt.yaw ?? (opt.turn !== undefined ? Math.atan2(CAM.x - a.x, CAM.z - a.z) + opt.turn : undefined);
  return { key: personKey(name, l, x), draw: person(o, l, x), x: a.x, y: a.y, z: a.z, size: HI, scale: opt.scale, tall: o.hat === "tophat" ? 0.3 : o.hat === "fedora" || o.hat === "straw" || o.hat === "fur" ? 0.15 : 0, rig: { o, l, x }, yaw };
};
const warmK = (s: Stage, p: THREE.Vector3, k: number) => s.lights.push(warm(p, k));
/** a soft warm fill in front of the faces of a scene (every face clearly lit) */
const fill = (s: Stage, at: THREE.Vector3, k = 0.9) => warmK(s, V(at.x + 0.6, at.y + 2.0, at.z + 2.6), k);
const ST = (x = 0, y = 0, z = 0) => V(IN.x + x, y, z);

// line 1 (hook): Stubbs on the counter, the townsfolk in front waving, Lauri behind the counter clapping
const hook = (t: number, s: Stage) => {
  if (t >= wt(1, "small") - LEAD) return;   // the townsfolk are only in the frame-1 shot; the camera is on the cat after the cut
  const wv = (i: number) => q((t * 1.6 + i * 0.37) % 1, 8);
  [[-1.3, 1], [1.3, 2]].forEach(([dx, i], k) => s.places.push(P(`folk${i}`, FOLK(i + 1), { expr: k % 2 ? "laugh" : "grin", gest: k % 2 ? "cheer" : "wave", k: wv(k), blink: blinkAt(t, 10 + k), headTilt: k % 2 ? -6 : 6, look: dx < 0 ? 1 : -1 }, {}, ST(dx, 0, -4.7), { turn: dx < 0 ? 0.18 : -0.18, scale: 1.3 })));
  s.places.push(P("lauri", LAURI, { expr: "grin", gest: "clap", k: wv(5), blink: blinkAt(t, 3), look: 0 }, {}, ST(-3.6, 0, -5.4), { turn: 0.1 }));
  fill(s, ST(0, 0, -1.5), 1.2);
};
// line 2: Talkeetna: townsfolk gather round the empty chair (about nine hundred of them), shrugging at "no human mayor"
const town = (t: number, s: Stage) => {
  if (!between(t, wt(2) - LEAD, wt(3) - LEAD)) return;
  const shrug = after(t, 2, "human");
  [[-9.3, 5.0], [-7.6, 5.5], [-0.6, 6.6], [1.0, 5.0], [-11.0, 6.2], [2.6, 6.2]].forEach(([x, z], i) => s.places.push(P(`crowd${i}`, FOLK(i), { expr: shrug ? (i % 2 ? "nervous" : "smile") : i % 2 ? "smile" : "grin", gest: shrug ? "shrug2" : i % 3 === 0 ? "wave" : "hang", k: q((t * 1.4 + i * 0.3) % 1, 8), blink: blinkAt(t, 40 + i), headTilt: i % 2 ? 5 : -5, look: x < CHAIR.x ? 1 : -1 }, {}, V(x, 0, z), { turn: x < CHAIR.x ? 0.25 : -0.25 })));
  fill(s, V(CHAIR.x, 0, CHAIR.z + 1), 1.2);
};
// lines 3-4: Lauri in the lot: finds the box of kittens, lifts it, shows the tailless orange one, names him
const lot = (t: number, s: Stage) => {
  if (!between(t, wt(3) - LEAD, wt(5) - LEAD)) return;
  const found = after(t, 3, "found"), name = after(t, 4, 0);
  const l: Look = !found ? { expr: "smile", gest: "hang", blink: blinkAt(t, 3), headTilt: 4, look: 1 }
    : name ? { expr: "laugh", gest: after(t, 4, "Stubbs") ? "hug" : "palm", blink: blinkAt(t, 3), headTilt: -8, look: 0 }
    : { expr: after(t, 3, "kittens") ? "grin" : "shock", gest: "palm", blink: blinkAt(t, 3), headTilt: 6, look: 0 };
  s.places.push(P("lauri", LAURI, l, {}, LAURI_AT, { turn: 0 }));
  // two shop regulars wave from the shed door in the background (the lot is not empty)
  fill(s, LAURI_AT, 1.4);
};
// line 5: the ballot board: the town frowns at two scowling candidates, then writes in the cat
const ballots = (t: number, s: Stage) => {
  if (!between(t, wt(5) - LEAD, wt(6) - LEAD)) return;
  const wrote = after(t, 5, "so");
  [[-4.4, 0.2], [-5.6, 1.4], [4.4, 0.3], [5.6, 1.4]].forEach(([dx, dz], i) => s.places.push(P(`voter${i}`, FOLK(i + 2), {
    expr: wrote ? (after(t, 5, "wrote") ? "laugh" : "grin") : i % 2 ? "stern" : "nervous", gest: wrote ? "paper" : i % 3 === 0 ? "fold" : "hang", k: q((t * 1.2 + i * 0.2) % 1, 8), blink: wrote ? blinkAt(t, 50 + i) : blinkAt(t, 50 + i), headTilt: i % 2 ? 6 : -6, look: dx < 0 ? 1 : -1 },
    wrote && after(t, 5, "wrote") ? { paper: "ballot" } : {}, V(BOARD.x + dx, 0, BOARD.z + 1.4 + dz), { turn: dx < 0 ? 0.22 : -0.22 })));
  fill(s, V(BOARD.x, 0, BOARD.z + 1.5), 1.3);
};
// line 6: the crowning: confetti, the cheering crowd; Lauri slips the sash on
const podium = (t: number, s: Stage) => {
  if (!between(t, wt(6) - LEAD, wt(7) - LEAD)) return;
  const won = after(t, 6, "won"), cheer = after(t, 6, "Stubbs");
  [[-3.6, 4.2], [-2.5, 5.2], [2.8, 4.8], [3.8, 4.0], [-1.6, 6.4], [1.4, 6.6], [-4.8, 5.8], [4.9, 6.0]].forEach(([dx, dz], i) => s.places.push(P(`fan${i}`, FOLK(i + 3), {
    expr: won ? "laugh" : cheer ? "grin" : "smile", gest: won ? "cheer" : cheer ? "wave" : "clap", k: q((t * 2.6 + i * 0.27) % 1, 8), blink: blinkAt(t, 60 + i), headTilt: i % 2 ? 6 : -6, look: dx < 0 ? 1 : -1 }, {}, V(PODIUM.x + dx, 0, PODIUM.z - 1.0 + dz), { turn: dx < 0 ? 0.25 : -0.25 })));
  s.places.push(P("lauri", LAURI, { expr: won ? "laugh" : "grin", gest: won ? "cheer" : "point", k: q((t * 2.4) % 1, 8), blink: blinkAt(t, 3), headTilt: -6, look: 0 }, {}, V(PODIUM.x - 2.4, 0.55, PODIUM.z + 0.2), { turn: 0.3 }));
  fill(s, V(PODIUM.x, 0, PODIUM.z + 2), 1.3);
};
// line 7: at work: Stubbs naps; Lauri minds the till; tourists greet, pet and photograph him
const work = (t: number, s: Stage) => {
  if (!between(t, wt(7) - LEAD, wt(8) - LEAD)) return;
  const greet = after(t, 7, "Greeting"), adored = after(t, 7, "Being");
  s.places.push(P("lauri", LAURI, { expr: "smile", gest: adored ? "clap" : "palm", k: q((t * 1.3) % 1, 8), blink: blinkAt(t, 3), headTilt: -4, look: 0 }, {}, ST(-3.6, 0, -5.4), { turn: 0.1 }));
  if (greet && !adored) {
    [[-1.2, 0], [1.2, 1]].forEach(([dx, i], k) => s.places.push(P(`tour${i}`, TOURIST(i), {
      expr: "grin", gest: k === 0 ? "tip" : "wave", k: q((t * 1.4 + k * 0.25) % 1, 8), blink: blinkAt(t, 70 + k), headTilt: k % 2 ? 6 : -6, look: dx < 0 ? 1 : -1 },
      k === 0 ? { camera: true } : {}, ST(dx, 0, -1.0 - (k >> 1) * 0.5), { turn: dx < 0 ? 0.2 : -0.2 })));
  }
  if (adored) {   // Stubbs has stepped to the counter edge: one tourist strokes him, the other photographs the purr
    s.places.push(P("tour0", TOURIST(0), { expr: "laugh", gest: "point", k: q((t * 1.4) % 1, 8), blink: blinkAt(t, 70), headTilt: -6, look: 1 }, {}, ST(-0.95, 0, -1.85), { turn: 0.15 }));
    s.places.push(P("tour1", TOURIST(1), { expr: "laugh", gest: "tip", k: q((t * 1.4 + 0.25) % 1, 8), blink: blinkAt(t, 71), headTilt: 6, look: -1 }, { camera: true }, ST(1.5, 0, -1.2), { turn: -0.2 }));
  }
  fill(s, ST(0, 0, -1.4), 1.3);
};
// line 8: the tour bus pulls up; the queue of tourists, cameras up
const bus = (t: number, s: Stage) => {
  if (!between(t, wt(8) - LEAD, wt(9) - LEAD)) return;
  const arrived = after(t, 8, "world");
  [[-18.4, 1.4], [-15.8, 1.7], [-13.2, 2.0], [-10.6, 2.3], [-8.0, 2.0], [-5.4, 1.6]].forEach(([x, z], i) => { if (i < 2 || (!arrived && i > 2)) return;
    s.places.push(P(`tourist${i}`, TOURIST(i + 1), { expr: i % 2 ? "laugh" : "grin", gest: i % 3 === 1 ? "wave" : "tip", k: q((t * 1.5 + i * 0.3) % 1, 8), blink: blinkAt(t, 80 + i), headTilt: i % 2 ? 6 : -6, look: 1 }, i % 3 === 1 ? {} : { camera: true }, V(x, 0, z), { turn: 0.3 })); });
  fill(s, V(-11, 0, 2.5), 1.3); void BUS_STOP; void ROAD_Z;
};
// line 9: Stubbs signs; Lauri beams, a regular watches
const desk = (t: number, s: Stage) => {
  if (!between(t, wt(9) - LEAD, wt(10) - LEAD)) return;
  s.places.push(P("lauri", LAURI, { expr: "laugh", gest: "clap", k: q((t * 1.8) % 1, 8), blink: blinkAt(t, 3), headTilt: -6, look: 1 }, {}, ST(-1.4, 0, -5.4), { turn: 0.1 }));
  s.places.push(P("folk0", FOLK(1), { expr: "grin", gest: "palm", blink: blinkAt(t, 90), headTilt: 6, look: 1 }, {}, ST(-3.6, 0, -1.6), { turn: 0.2 }));
  fill(s, ST(1.6, 0, -1.2), 1.4);
};
// line 10: the finale: the whole town applauds the mayor; the sunset comes through the window
const finale = (t: number, s: Stage) => {
  if (t < wt(10) - LEAD) return;
  const clap = after(t, 10, "Best");
  [[-1.6, 1], [1.6, 2]].forEach(([dx, i], k) => s.places.push(P(`folk${i}`, k % 2 ? TOURIST(i) : FOLK(i + 1), { expr: "laugh", gest: clap ? "clap" : "cheer", k: q((t * 2.6 + k * 0.27) % 1, 8), blink: blinkAt(t, 100 + k), headTilt: k % 2 ? 6 : -6, look: dx < 0 ? 1 : -1 }, {}, ST(dx, 0, -5.3), { turn: dx < 0 ? 0.18 : -0.18, scale: 1.2 })));
  s.places.push(P("lauri", LAURI, { expr: "laugh", gest: "clap", k: q((t * 2.6) % 1, 8), blink: blinkAt(t, 3), headTilt: -6, look: 0 }, {}, ST(-3.6, 0, -5.4), { turn: 0.1 }));
  warmK(s, ST(0, 1.8, -5.5), 1.8); fill(s, ST(0, 0, -1.4), 1.4);
};
/** everything on stage at time t */
export const stage = (t: number, c: Cam, cam: THREE.Camera): Stage => {
  CAM = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld); setFaceCam(CAM);
  const s: Stage = { places: [], fx: [], lights: [] };
  hook(t, s); town(t, s); lot(t, s); ballots(t, s); podium(t, s); work(t, s); bus(t, s); desk(t, s); finale(t, s);
  void c; void HI; void COUNTER;
  return s;
};
