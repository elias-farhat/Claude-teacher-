// Camera of "This Town's Mayor Was a Cat for 20 Years", timed to scripts/stubbs/words.json (voice.wav is final, never retimed).
// SHOTS is the hand shot list: one entry per beat with its own light, giving the auto-framer its direction prior and
// the look of each beat. The real camera is the solved track (camtrack.json); changes of place cut on the beat.
import * as THREE from "three";
import WORDS from "./words.json";
import TRACK0 from "./camtrack.json";
import { trackCam, Track } from "../../guard/track";
import { LookName } from "./looks";
import { insideRoom, LOT, CHAIR, BOARD, PODIUM, ROAD_Z, BUS_STOP, QUEUE, IN, COUNTER, CAT_SPOT, DESK } from "./layout";

export const FPS = 30;
type Word = { i: number; w: string; s: number; e: number; line: number };
export const WORDLIST = WORDS as Word[];
export const VOICE_LEN = 46.68;   // scripts/stubbs/voice.wav (AI Studio, final)
/** the last frame holds Stubbs on his counter >= 1.4 s after the last word */
export const TOTAL = Math.ceil(Math.max(VOICE_LEN + 0.6, (WORDS as Word[])[(WORDS as Word[]).length - 1].e + 1.4) * FPS);
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
/** start time of word `w` (first match, or the n-th word if a number) in narration line `ln` */
export const wt = (ln: number, w: string | number = 0) => {
  const ws = WORDLIST.filter((x) => x.line === ln);
  if (typeof w === "number") return ws[w].s;
  const hit = ws.find((x) => norm(x.w) === norm(w));
  if (!hit) throw new Error(`word ${w} not in line ${ln}`);
  return hit.s;
};
/** same, but the n-th occurrence (0-based) */
export const wtn = (ln: number, w: string, n: number) => WORDLIST.filter((x) => x.line === ln && norm(x.w) === norm(w))[n].s;
export const lineEnd = (ln: number) => { const ws = WORDLIST.filter((x) => x.line === ln); return ws[ws.length - 1].e; };
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => { const t = clamp01(x); return t * t * (3 - 2 * t); };
export const smoother = (x: number) => { const t = clamp01(x); return t * t * t * (t * (t * 6 - 15) + 10); };
const LAND = 2 / FPS;
/** land 2 frames before word w of line ln */
export const land = (ln: number, w: string | number = 0) => wt(ln, w) - LAND;

export type V3 = [number, number, number];
const V = (a: V3 | THREE.Vector3) => (a instanceof THREE.Vector3 ? a.clone() : new THREE.Vector3(...a));
const at = (c: THREE.Vector3, dx: number, dy: number, dz: number): V3 => [c.x + dx, c.y + dy, c.z + dz];

// ---------------- moving subjects ----------------
const V3v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const LD = 2 / FPS;
/** Stubbs at time t (null pose = off screen). Lines: 1 on the counter in his sash (hook); 3-4 a kitten in the box / in
 *  Lauri's arms; 6 on the podium; 7 napping then greeted; 9 stamping at his tiny desk; 10 on the counter again. */
export type StubbsPose = { visible: boolean; p: THREE.Vector3; yaw: number; scale: number; mode: "sit" | "nap" | "stand"; blink: number; meow: number; wave: number; stamp?: number; sash: boolean; tag: boolean; bob: number };
export const STUB_STAMP = V3v(IN.x + 2.3, COUNTER.h, -3.8);   // where he sits at the tiny desk (line 9)
const pulse = (t: number, t0: number, len: number) => (t >= t0 && t < t0 + len ? Math.sin(((t - t0) / len) * Math.PI) : 0);
/** the paw slam of line 9: raise before each "No", slam ON the word, then rest */
export const stampK = (t: number) => {
  let k = 1;
  for (const w of [wt(9, 0), wtn(9, "No", 1), wtn(9, "No", 2)]) { const d = t - (w - 0.02); if (d > -0.38 && d < 0.35) k = Math.min(k, d < 0 ? Math.max(0, -d / 0.38) : d / 0.35); }
  return k;   // 1 = paw raised, 0 = on the paper
};
export const stubbsAt = (t: number): StubbsPose => {
  const base: StubbsPose = { visible: true, p: CAT_SPOT.clone(), yaw: 0, scale: 1.25, mode: "sit", blink: 0, meow: 0, wave: 0, sash: true, tag: false, bob: t };
  const blink = (seed: number) => { const per = 1.6 + 1.3 * Math.abs(Math.sin(seed * 7.1)), ph = ((t + seed) % per) / per, b = ph * per * 30; return b < 4 ? [0.5, 1, 1, 0.5][Math.floor(b)] : 0; };
  if (t < wt(2) - LD) return { ...base, blink: blink(1), wave: 0.65 + 0.35 * Math.sin(t * 5), meow: Math.max(pulse(t, wt(1, "cat") - 0.05, 0.5), pulse(t, wt(1, "mayor") - 0.05, 0.5)) };
  if (t < wt(3) - LD) return { ...base, visible: false };
  if (t < wt(5) - LD) {   // lines 3-4: the orange kitten in the box, then in Lauri's arms (positions come from lauriBox in stage.ts / world.ts)
    const L = lauriHand(t).clone(), low = t >= wt(4, "Stubbs") - LD, turn = t >= wt(3, "had") - 0.1 && t < wt(4) - LD ? smooth((t - wt(3, "had") + 0.1) / 0.5) : 0;
    if (low) L.y -= 0.12;   // "Stubbs": the box is held lower and he sits deeper in it, so Lauri's face shows
    return { ...base, p: L, yaw: 0.25 + Math.PI * turn, scale: t < wt(4) - LD ? 0.62 : low ? 0.6 : 0.7, blink: blink(2), meow: t > wt(4, "Stubbs") - 0.05 ? pulse(t, wt(4, "Stubbs") - 0.05, 0.5) : 0, sash: false, tag: t >= wt(4) - LD };
  }
  if (t < wt(6) - LD) return { ...base, visible: false };
  if (t < wt(7) - LD) {   // line 6: crowned on the podium; the sash goes on at "won"
    const won = t >= wt(6, "won") - LD;
    return { ...base, p: V3v(PODIUM.x, 1.17, PODIUM.z), yaw: 0.0, scale: 1.25, blink: won ? 0 : blink(3), sash: won, meow: pulse(t, wt(6, "won") - 0.05, 0.6), wave: won ? 0.6 + 0.4 * Math.sin(t * 6) : 0 };
  }
  if (t < wt(8) - LD) {   // line 7: at work: napping, greeted, adored (purring)
    const nap = t >= wt(7, "Napping") - 0.1 && t < wt(7, "Greeting") + 0.15, adored = t >= wt(7, "Being") - LD;
    return { ...base, p: adored ? CAT_SPOT.clone().add(V3v(0, 0, 0.55)) : base.p, mode: nap ? "nap" : "sit", blink: adored ? 0.85 : blink(4), meow: pulse(t, wt(7, "Greeting") + 0.1, 0.5), bob: adored ? t * 3.2 : t, wave: t >= wt(7, "tourists") - 0.2 && !adored ? 0.5 + 0.4 * Math.sin(t * 5) : 0 };
  }
  if (t < wt(9) - LD) return { ...base, visible: false };
  if (t < wt(10) - LD) return { ...base, p: STUB_STAMP.clone(), scale: 1.2, stamp: stampK(t), blink: 0, meow: 0 };
  // line 10: back on the counter, sunset behind him
  return { ...base, blink: blink(6), wave: t > wt(10, "Best") - LD ? 0.6 + 0.4 * Math.sin(t * 5) : 0, meow: pulse(t, wt(10, "America") - 0.05, 0.7) };
};
/** where Lauri stands in the lot and holds the box (lines 3-4): the box is at her chest, the kitten pops up in it */
export const LAURI_AT = V3v(LOT.x - 1.2, 0, LOT.z + 1.2);
export const LAURI_YAW = 0.35;
/** the camera the cast turns toward (set by stage.ts each call): Lauri faces it, the box is held between them */
export const FACE_CAM = V3v(LOT.x, 1.6, LOT.z + 10);
export const setFaceCam = (v: THREE.Vector3) => { FACE_CAM.copy(v); };
export const lauriHand = (t: number) => {
  if (t < wt(3, "found") - LD) return V3v(LAURI_AT.x + 1.0, 0.05, LAURI_AT.z + 0.5);   // the box on the snow at her feet
  const f = FACE_CAM.clone().sub(LAURI_AT).setY(0); if (f.lengthSq() < 1e-6) f.set(0, 0, 1); f.normalize();
  return LAURI_AT.clone().addScaledVector(f, 0.5).setY(t < wt(4) - LD ? 0.6 : t < wt(4, "Stubbs") - LD ? 0.68 : 0.5);   // between her and the camera, at her belly (her face stays clear above the kittens)
};
/** frames re-rendered on top of run 53 (shots 10, 18, 20, 27-28): the cat stands ON the counter / in the box there. Everything else keeps run 53's look so the spliced chunks match. */
export const GROUNDED = (t: number) => (t >= 20.222 && t < 21.58) || (t >= 32.63 && t < 33.51) || (t >= 34.83 && t < 36.59) || t >= 44.355;
export const busX = (t: number) => {
  const t0 = wt(8) - 0.5;
  if (t < t0 - 0.5) return -90;
  return BUS_STOP - 14 * (1 - smooth((t - t0) / 3.0));
};
/** the confetti burst of "And Stubbs WON": starts on the word */
export const T_POP = () => wt(6, "won") - LD;
/** the sash of line 6 is put on at "won" */

export type Key = { at?: number; pos: V3; look: V3; fov?: number; roll?: number; dof?: number; track?: (t: number) => THREE.Vector3 };
export type Shot = { name: string; at: number; look: LookName; keys: Key[]; via?: V3[]; lk?: [number, number] | "ahead"; carry?: "paper" | "letter" | "bird" };
const K = (pos: V3, look: V3, fov = 46): Key[] => [{ pos, look, fov }];
void QUEUE; void ROAD_Z; void BOARD; void CHAIR; void DESK;

export const SHOTS: Shot[] = [
  // 1 (hook) Stubbs on the counter in his sash, townsfolk waving
  { name: "hook", at: 0, look: "afternoon", keys: K([IN.x, 1.9, 4.2], [IN.x, 1.35, -3.2]) },
  // 2 Talkeetna: the snowy town, mountains behind, the empty mayor's chair
  { name: "town", at: land(2), look: "morning", keys: K([-3.5, 2.2, 13.5], [-5, 1.4, 4]) },
  // 3 the store manager finds the box of kittens in her parking lot
  { name: "lot", at: land(3), look: "morning", keys: K([LOT.x - 1.2, 1.9, LOT.z + 5.2], [LOT.x - 1.0, 1.2, LOT.z + 1.2]) },
  // 4 his name? Stubbs (the kitten in Lauri's arms, name tag)
  { name: "name", at: land(4), look: "morning", keys: K([LOT.x - 0.6, 1.7, LOT.z + 4.2], [LOT.x - 1.0, 1.1, LOT.z + 1.2]) },
  // 5 the ballot board: two scowling candidates, the town writes in the cat
  { name: "ballots", at: land(5), look: "morning", keys: K([BOARD.x - 0.5, 2.0, BOARD.z + 7.5], [BOARD.x, 1.5, BOARD.z + 0.5]) },
  // 6 and Stubbs won: confetti, the cheering crowd, the podium
  { name: "podium", at: land(6), look: "morning", keys: K([PODIUM.x + 0.5, 2.3, PODIUM.z + 8.5], [PODIUM.x, 1.4, PODIUM.z]) },
  // 7 at work in the shop: napping, greeting tourists, being adored
  { name: "work", at: land(7), look: "afternoon", keys: K([IN.x + 0.5, 1.9, 3.8], [IN.x, 1.3, -3.2]) },
  // 8 the tour bus arrives; the queue of tourists with cameras
  { name: "bus", at: land(8), look: "morning", keys: K([BUS_STOP - 3, 2.6, ROAD_Z + 12], [BUS_STOP - 3, 1.5, ROAD_Z]) },
  // 9 no scandals: Stubbs stamps APPROVED at his tiny desk
  { name: "desk", at: land(9), look: "afternoon", keys: K([STUB_STAMP.x - 0.3, 2.0, 3.0], [STUB_STAMP.x + 0.1, 1.5, -3.3]) },
  // 10 best mayor in America: the counter, the applauding crowd, the sunset window
  { name: "finale", at: land(10), look: "golden", keys: K([IN.x, 1.9, 4.0], [IN.x, 1.35, -3.2]) },
];

// ---------------- camera evaluation ----------------
export type Cam = { pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number; dof: number; shot: number; mix: number; next: number; interior: boolean; blur?: number; blurDir?: number };
type Pose = { pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number; dof: number };
const AVG = 6 / 1.875;                 // m/frame average for a 6 m/frame peak under smootherstep
const MOVEF = (d: number) => Math.max(18, Math.min(30, Math.ceil(d / AVG) + 12)); // in-shot move length (frames)
const PUSH = 0.0025;                   // hold creep per frame (fraction of the camera-subject distance)

const keyPose = (k: Key, t: number): Pose => {
  const pos = V(k.pos), look = V(k.look);
  if (k.track) { const d = k.track(t); pos.add(d); look.add(d); }
  return { pos, look, fov: k.fov ?? 45, roll: k.roll ?? 0, dof: k.dof ?? 0 };
};
const lerpPose = (a: Pose, b: Pose, e: number): Pose => ({ pos: a.pos.clone().lerp(b.pos, e), look: a.look.clone().lerp(b.look, e), fov: a.fov + (b.fov - a.fov) * e, roll: a.roll + (b.roll - a.roll) * e, dof: a.dof + (b.dof - a.dof) * e });
const pushed = (p: Pose, frames: number): Pose => { const f = Math.min(0.12, Math.max(0, frames) * PUSH); return { ...p, pos: p.pos.clone().lerp(p.look, f) }; };

/** key timeline of a shot: start / arrival of every key */
const timelines = new Map<number, { s: number; a: number }[]>();
const timeline = (si: number) => {
  let tl = timelines.get(si);
  if (!tl) {
    const sh = SHOTS[si]; tl = [{ s: sh.at, a: sh.at }];
    for (let k = 1; k < sh.keys.length; k++) {
      const d = V(sh.keys[k - 1].pos).distanceTo(V(sh.keys[k].pos)), D = MOVEF(d) / FPS, T = (sh.keys[k].at ?? sh.at) - LAND;
      const s = Math.max(tl[k - 1].a + 0.2, T - D); tl.push({ s, a: s + D });
    }
    timelines.set(si, tl);
  }
  return tl;
};
/** the shot's own framing at time t (t >= its landing) */
const frame = (si: number, t: number): Pose => {
  const sh = SHOTS[si], tl = timeline(si);
  let k = 0; while (k + 1 < tl.length && tl[k + 1].s <= t) k++;
  const hold = (j: number, tt: number) => pushed(keyPose(sh.keys[j], tt), (tt - tl[j].a) * FPS);
  if (k > 0 && t < tl[k].a) return lerpPose(hold(k - 1, tl[k].s), keyPose(sh.keys[k], t), smoother((t - tl[k].s) / (tl[k].a - tl[k].s)));
  return hold(k, t);
};

// ---------------- glides between shots ----------------
type Glide = { a: number; b: number; t0: number; t1: number; pts: THREE.Vector3[]; len: number[]; total: number };
const glides = new Map<number, Glide>();
/** centripetal Catmull-Rom (alpha 0.5, Barry-Goldman): never overshoots where a short segment meets a long one */
const cr = (p0: THREE.Vector3, p1: THREE.Vector3, p2: THREE.Vector3, p3: THREE.Vector3, u: number) => {
  const k = (a: THREE.Vector3, b: THREE.Vector3) => Math.max(1e-4, Math.sqrt(a.distanceTo(b)));
  const t0 = 0, t1 = t0 + k(p0, p1), t2 = t1 + k(p1, p2), t3 = t2 + k(p2, p3), t = t1 + (t2 - t1) * u;
  const L = (a: THREE.Vector3, b: THREE.Vector3, ta: number, tb: number) => a.clone().multiplyScalar((tb - t) / (tb - ta)).addScaledVector(b, (t - ta) / (tb - ta));
  const A1 = L(p0, p1, t0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
  const B1 = A1.clone().multiplyScalar((t2 - t) / (t2 - t0)).addScaledVector(A2, (t - t0) / (t2 - t0));
  const B2 = A2.clone().multiplyScalar((t3 - t) / (t3 - t1)).addScaledVector(A3, (t - t1) / (t3 - t1));
  return B1.multiplyScalar((t2 - t) / (t2 - t1)).addScaledVector(B2, (t - t1) / (t2 - t1));
};
const SAMPLES = 24;
const plan = (A: THREE.Vector3, via: V3[], B: THREE.Vector3) => {
  const P = [A, ...via.map((q) => V(q)), B], pts: THREE.Vector3[] = [];
  const ext = (a: THREE.Vector3, b: THREE.Vector3) => a.clone().multiplyScalar(2).sub(b); // phantom end points
  const Q = (i: number) => (i < 0 ? ext(P[0], P[1]) : i >= P.length ? ext(P[P.length - 1], P[P.length - 2]) : P[i]);
  for (let i = 0; i + 1 < P.length; i++) for (let s = 0; s < SAMPLES; s++) pts.push(cr(Q(i - 1), P[i], P[i + 1], Q(i + 2), s / SAMPLES));
  pts.push(B.clone());
  const len = [0]; for (let k = 1; k < pts.length; k++) len.push(len[k - 1] + pts[k].distanceTo(pts[k - 1]));
  return { pts, len, total: len[len.length - 1] };
};
export const glideTo = (b: number): Glide | null => {
  if (b <= 0) return null;
  let g = glides.get(b);
  if (!g) {
    const sh = SHOTS[b], prev = b > 1 ? glideTo(b - 1) : null, t1 = sh.at;
    const B = keyPose(sh.keys[0], t1).pos;
    let F = 27, t0 = t1 - F / FPS, p = plan(frame(b - 1, t0).pos, sh.via ?? [], B);
    for (let it = 0; it < 3; it++) {
      F = Math.max(25, Math.min(45, Math.ceil(p.total / AVG)));            // 25-30 normally; longer only to respect 6 m/f
      t0 = Math.max(t1 - F / FPS, (prev ? prev.t1 : 0) + 0.1, SHOTS[b - 1].at + 0.1);
      p = plan(frame(b - 1, t0).pos, sh.via ?? [], B);
    }
    g = { a: b - 1, b, t0, t1, ...p };
    glides.set(b, g);
  }
  return g;
};
const along = (g: Glide, e: number) => {
  const d = e * g.total; let k = 1; while (k < g.len.length - 1 && g.len[k] < d) k++;
  const f = (d - g.len[k - 1]) / Math.max(1e-6, g.len[k] - g.len[k - 1]);
  return g.pts[k - 1].clone().lerp(g.pts[k], clamp01(f));
};
/** rotate unit direction a toward b by fraction k (great circle) */
const slerpDir = (a: THREE.Vector3, b: THREE.Vector3, k: number) => {
  const d = THREE.MathUtils.clamp(a.dot(b), -1, 1), w = Math.acos(d);
  if (w < 1e-4) return a.clone();
  if (Math.PI - w < 1e-3) { const ax = new THREE.Vector3(0, 1, 0); return a.clone().applyAxisAngle(ax, Math.PI * k); }
  return a.clone().multiplyScalar(Math.sin((1 - k) * w) / Math.sin(w)).addScaledVector(b, Math.sin(k * w) / Math.sin(w)).normalize();
};
const glide = (g: Glide, t: number): Cam => {
  const u = clamp01((t - g.t0) / (g.t1 - g.t0)), e = smoother(u);
  const A = frame(g.a, g.t0), B = keyPose(SHOTS[g.b].keys[0], g.t1);
  const pos = along(g, e), lk = SHOTS[g.b].lk ?? [0.1, 0.9];
  // blend VIEW DIRECTIONS (never look-at points: a target passing the lens flips the view)
  const dA = A.look.clone().sub(A.pos).normalize(), dB = B.look.clone().sub(B.pos).normalize();
  const dist = A.look.distanceTo(A.pos) + (B.look.distanceTo(B.pos) - A.look.distanceTo(A.pos)) * e;
  let dir: THREE.Vector3;
  if (lk === "ahead") { // look down the path, then settle on the subject over the last 30 %
    const ah = along(g, Math.min(1, e + 0.06)).sub(along(g, Math.max(0, e - 0.02)));
    const dT = ah.lengthSq() > 1e-8 ? ah.normalize() : dB;
    dir = u < 0.7 ? slerpDir(dA, dT, smoother(u / 0.2)) : slerpDir(dT, dB, smoother((u - 0.7) / 0.3));
  } else dir = slerpDir(dA, dB, smoother((u - lk[0]) / (lk[1] - lk[0])));
  const look = pos.clone().addScaledVector(dir, dist);
  return { pos, look, fov: A.fov + (B.fov - A.fov) * e, roll: A.roll + (B.roll - A.roll) * e, dof: Math.min(A.dof, B.dof) * Math.abs(1 - 2 * e) ** 2,
    shot: g.a, mix: u, next: g.b, interior: !!insideRoom(pos) };
};
/** the carried prop of the glide in progress (null when none): starts at the previous subject, rides ~4 m ahead of
 *  the camera, lands on the new subject, then shrinks away */
export const carryAtHand = (t: number, c: Cam) => {
  const sb = SHOTS[c.mix > 0 ? c.next : c.shot]; if (!sb?.carry) return null;
  const b = SHOTS.indexOf(sb), g = glideTo(b); if (!g || t < g.t0 || t > g.t1 + 0.3) return null;
  const B = keyPose(sb.keys[0], g.t1).look;
  if (t >= g.t1) return { kind: sb.carry, p: B, k: 1 - (t - g.t1) / 0.3, spin: 0 };
  const u = (t - g.t0) / (g.t1 - g.t0), A = frame(g.a, g.t0).look;
  const fwd = c.look.clone().sub(c.pos).normalize(), ahead = c.pos.clone().addScaledVector(fwd, 4).add(new THREE.Vector3(0, -0.3, 0));
  const p = A.lerp(ahead, smoother(u / 0.25)).lerp(B, smoother((u - 0.75) / 0.25));
  return { kind: sb.carry, p, k: 1, spin: Math.sin(u * Math.PI * 3) * 0.5 };
};
export const shotAt = (t: number) => { let i = 0; while (i + 1 < SHOTS.length && (glideTo(i + 1)!.t0 <= t)) i++; return i; };
/** the hand-placed camera at time t (the auto-framer's direction prior and flight routes) */
export const camAtHand = (t: number): Cam => {
  const i = shotAt(t), g = i > 0 ? glideTo(i) : null;
  if (g && t < g.t1) return glide(g, t);
  const f = frame(i, t);
  return { ...f, shot: i, mix: 0, next: i, interior: !!insideRoom(f.pos) };
};

/** caption word on screen at time t (one word at a time) */
export const captionAt = (t: number) => {
  const lead = 0.05;
  let k = -1;
  for (let i = 0; i < WORDLIST.length; i++) if (WORDLIST[i].s - lead <= t) k = i; else break;
  if (k < 0) return null;
  const w = WORDLIST[k], next = WORDLIST[k + 1];
  if (t > w.e + 0.35 && (!next || t < next.s - lead)) return null;
  return w;
};


// ---------------- auto-framed camera (CLAUDE.md rule 13: shots.ts -> guard/solve.ts -> camtrack.json) ----------------
let TRACK: Track | null = (TRACK0 as unknown as Track).shots?.length ? (TRACK0 as unknown as Track) : null;
/** the auto-framer swaps in each new solution while it iterates */
export const setTrack = (tr: Track | null) => { TRACK = tr; };
export const getTrack = () => TRACK;
/** camera at time t: the solved track when there is one; lighting / looks still follow SHOTS (the old timeline),
 *  blending into the next SHOTS look over the 0.5 s before its landing */
const lookCache = new WeakMap<object, number[]>();
/** the old SHOTS index whose time span covers most of track shot k (the look / sun of that hold) */
const lookShot = (T: NonNullable<typeof TRACK>, k: number) => {
  let a = lookCache.get(T);
  if (!a) {
    a = T.shots.map((sh) => {
      const cover = SHOTS.map((S, j) => { const s0 = Math.max(S.at, sh.t0), s1 = Math.min(j + 1 < SHOTS.length ? SHOTS[j + 1].at : 1e9, sh.t1); return Math.max(0, s1 - s0); });
      return cover.indexOf(Math.max(...cover));
    });
    lookCache.set(T, a);
  }
  return a[Math.max(0, Math.min(a.length - 1, k))];
};
export const camAt = (t: number): Cam => {
  if (!TRACK) return camAtHand(t);
  const p = trackCam(TRACK, t);
  // the light (look, sun, shadow frame) follows the TRACK's own shots: every held shot keeps the look of the old SHOTS
  // entry that covers most of it, and changes only across a transition (run 35, 1309-1318: the look switched on the old
  // timeline in the middle of a hold -> a light pop on screen)
  const b = lookShot(TRACK, p.shot), nb = p.flying >= 0 ? lookShot(TRACK, p.next) : b, mix = nb !== b ? Math.max(0, Math.min(1, p.flying)) : 0;
  return { pos: p.pos, look: p.look, fov: p.fov, roll: 0, dof: p.dof, shot: b, mix, next: nb, interior: !!insideRoom(p.pos), blur: p.blur, blurDir: p.blurDir };
};
/** carried props are gone (the review of Rats run 24): a flight only exists if a real subject stays in view, otherwise
 *  the auto-framer uses a whip or a cut. Kept as a function so stage.ts needs no change. */
export const carryAt = (t: number, c: Cam): { kind: NonNullable<Shot["carry"]>; p: THREE.Vector3; k: number; spin: number } | null => { void t; void c; return null; };
