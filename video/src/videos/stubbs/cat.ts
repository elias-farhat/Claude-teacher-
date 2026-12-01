// Stubbs: a chubby orange cat with NO TAIL (only a little round stub), big shiny eyes, white muzzle and chest, tabby
// stripes, and a tiny red-white-blue MAYOR sash. Also the box of kittens (with tails). Origin at the feet, facing +z;
// ~0.95 m tall sitting (a cartoon cat: bigger than life so he reads from across the shop). Built from soft shapes.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";

const M = (c: string, side: THREE.Side = THREE.FrontSide) => twoTone(new THREE.MeshLambertMaterial({ color: new THREE.Color(c), side }));
type P3 = [number, number, number];
export type Cat = { g: THREE.Group; body: THREE.Group; head: THREE.Group; paws: THREE.Group[]; lids: THREE.Mesh[]; eyes: THREE.Mesh[]; arcs: THREE.Mesh[]; mouth: THREE.Mesh; sash: THREE.Group; tag: THREE.Group; tail: THREE.Group | null; arm: THREE.Group };
const mk = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, p: P3, r: P3 = [0, 0, 0]) => {
  const me = new THREE.Mesh(geo, m); me.position.set(...p); me.rotation.set(...r); me.castShadow = true; me.receiveShadow = true; parent.add(me); return me; };
const label = (key: string, text: string, bg: string, fg: string, w: number, h: number) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = Math.round(h * 0.09); g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = fg; g.font = `900 ${Math.round(h * 0.55)}px Georgia, serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, w / 2, h / 2 + 3, w - 24); });

/** fur: main colour; stripe: darker stripe colour; belly: white-ish; tail: kittens have one, Stubbs never */
export const buildCat = (o: { fur?: string; stripe?: string; belly?: string; tail?: boolean; eye?: string } = {}): Cat => {
  const fur = o.fur ?? "#f29a3a", stripe = o.stripe ?? "#d9731c", belly = o.belly ?? "#fff3df";
  const eyes: THREE.Mesh[] = [], arcs: THREE.Mesh[] = [];
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const fm = M(fur), sm = M(stripe), bm = M(belly), pink = M("#f08a96"), dark = M("#1c1418"), white = M("#ffffff"), iris = M(o.eye ?? "#6ac060");
  body.position.set(0, 0.34, 0);
  mk(body, new THREE.SphereGeometry(0.34, 28, 20).scale(1, 1.02, 0.92), fm, [0, 0, 0]);                       // the chubby body
  mk(body, new THREE.SphereGeometry(0.25, 20, 14).scale(1, 1.1, 0.7), bm, [0, -0.03, 0.17]);                   // white chest / belly
  for (const s of [-1, 1]) {
    mk(body, new THREE.SphereGeometry(0.2, 16, 12).scale(1, 0.9, 1.1), fm, [s * 0.27, -0.12, 0.02]);          // the round haunches
    for (let k = 0; k < 3; k++) mk(body, new THREE.SphereGeometry(0.05, 8, 6).scale(1.6, 0.35, 0.5), sm, [s * 0.3, 0.02 + k * 0.09, 0.0 + 0.1 * (k % 2)], [0, 0, s * 0.5]);   // tabby stripes
  }
  // NO TAIL: a little round stub (kittens in the box get a real one)
  let tail: THREE.Group | null = null;
  if (o.tail) { tail = new THREE.Group(); tail.position.set(0, -0.08, -0.3); body.add(tail); mk(tail, new THREE.CapsuleGeometry(0.045, 0.38, 4, 10), fm, [0, 0.2, -0.05], [-0.7, 0, 0]); }
  else mk(body, new THREE.SphereGeometry(0.065, 12, 10), fm, [0, -0.1, -0.31]);
  // the head: a big round cartoon head with chubby cheeks
  const head = new THREE.Group(); head.position.set(0, 0.52, 0.06); body.add(head);
  mk(head, new THREE.SphereGeometry(0.29, 28, 20).scale(1.12, 0.95, 1.0), fm, [0, 0, 0]);
  for (const s of [-1, 1]) {
    mk(head, new THREE.SphereGeometry(0.12, 12, 10), bm, [s * 0.17, -0.1, 0.19]);                               // cheeks
    mk(head, new THREE.ConeGeometry(0.115, 0.22, 4).scale(1, 1, 0.55), fm, [s * 0.2, 0.26, -0.02], [0, 0, -s * 0.28]);   // ears
    mk(head, new THREE.ConeGeometry(0.065, 0.14, 4).scale(1, 1, 0.4), pink, [s * 0.2, 0.25, 0.03], [0, 0, -s * 0.28]);
    eyes.push(mk(head, new THREE.SphereGeometry(0.075, 14, 10), white, [s * 0.115, 0.04, 0.245]));                // the eyes: white, iris, pupil, shine
    eyes.push(mk(head, new THREE.SphereGeometry(0.055, 12, 10), iris, [s * 0.115, 0.04, 0.29]));
    eyes.push(mk(head, new THREE.SphereGeometry(0.032, 10, 8), dark, [s * 0.115, 0.04, 0.325]));
    eyes.push(mk(head, new THREE.SphereGeometry(0.014, 8, 6), white, [s * 0.115 + 0.018, 0.065, 0.345]));
    { const a = mk(head, new THREE.TorusGeometry(0.052, 0.009, 6, 16, Math.PI).rotateZ(Math.PI), dark, [s * 0.115, 0.07, 0.3]); a.visible = false; arcs.push(a); }   // closed eye: a happy curve
    for (const w of [-1, 0, 1]) mk(head, new THREE.CylinderGeometry(0.004, 0.004, 0.26, 4).rotateZ(Math.PI / 2), white, [s * 0.27, -0.08 + w * 0.035, 0.26], [0, s * 0.35, w * 0.12 * s]);   // whiskers
  }
  mk(head, new THREE.SphereGeometry(0.1, 14, 10).scale(1, 0.8, 0.8), bm, [0, -0.1, 0.25]);                       // muzzle
  mk(head, new THREE.SphereGeometry(0.03, 8, 6).scale(1.3, 0.9, 0.9), pink, [0, -0.045, 0.32]);                  // nose
  const mouth = mk(head, new THREE.SphereGeometry(0.05, 10, 8).scale(1, 0.1, 0.7), M("#7a2a38"), [0, -0.135, 0.3]);   // opens on a meow (scale y)
  for (let k = 0; k < 3; k++) mk(head, new THREE.SphereGeometry(0.03, 8, 6).scale(0.6, 1.8, 0.4), sm, [(k - 1) * 0.07, 0.2, 0.22 - 0.02 * Math.abs(k - 1)], [0.5, 0, (k - 1) * 0.25]);   // forehead stripes
  const lids: THREE.Mesh[] = [];   // (closed eyes are drawn as a dark curve: eyes[] hide, arcs[] show)
  // paws: two front paws on the counter, one of them the "arm" that waves / stamps
  const paw = (x: number) => { const p = new THREE.Group(); p.position.set(x, -0.18, 0.2); body.add(p);
    mk(p, new THREE.CapsuleGeometry(0.075, 0.3, 6, 12), fm, [0, -0.1, 0.02], [0.18, 0, 0]);
    mk(p, new THREE.SphereGeometry(0.095, 14, 10).scale(1, 0.75, 1.15), bm, [0, -0.28, 0.1]); return p; };
  const paws = [paw(-0.15), paw(0.15)];
  const arm = paws[1];
  // the MAYOR sash: a tilted ring round the chest, red / white / blue bands, with a gold medal and a little label
  const sash = new THREE.Group(); sash.position.set(0, 0.02, 0); sash.rotation.set(0.08, 0, -0.85); body.add(sash);
  [["#d8302a", -0.034], ["#ffffff", 0], ["#2a58b8", 0.034]].forEach(([c, y]) => { const t = mk(sash, new THREE.TorusGeometry(0.378, 0.019, 8, 44).rotateX(Math.PI / 2), M(c as string), [0, y as number, 0]); t.scale.set(0.97, 1, 0.97); });
  const mayor = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.06), twoTone(new THREE.MeshLambertMaterial({ map: label("stMayor", "MAYOR", "#fff6dc", "#b8221a", 256, 80), side: THREE.DoubleSide })));
  mayor.name = "mayorLabel"; mayor.position.set(0, 0, 0.372); mayor.scale.set(1.25, 1.25, 1); sash.add(mayor);
  // the name tag: a collar with a round STUBBS tag hanging on the chest
  const tag = new THREE.Group(); body.add(tag); tag.position.set(0, 0.24, 0.3);
  mk(tag, new THREE.TorusGeometry(0.21, 0.014, 6, 30).rotateX(Math.PI / 2), M("#d8302a"), [0, 0.03, -0.14]);
  const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.13), twoTone(new THREE.MeshLambertMaterial({ map: label("stTag", "STUBBS", "#fff6dc", "#2a2430", 320, 120), side: THREE.DoubleSide }))); tg.position.set(0, -0.12, 0.02); tag.add(tg);
  mk(tag, new THREE.CylinderGeometry(0.005, 0.005, 0.07, 4), M("#8a8a96"), [0, -0.035, 0.02]);
  g.traverse((x) => { x.userData.noGuard = true; });
  return { g, body, head, paws, lids, eyes, arcs, mouth, sash, tag, tail, arm };
};

export type CatPose = { p: THREE.Vector3; yaw: number; scale?: number; mode?: "sit" | "nap" | "stand"; blink?: number; meow?: number; wave?: number; stamp?: number; sash?: boolean; tag?: boolean; bob?: number; grounded?: boolean; visible?: boolean };
/** sit: upright on the haunches; nap: a loaf with the head down and the eyes shut; wave / stamp raise the right paw */
export const poseCat = (c: Cat, s: CatPose) => {
  c.g.visible = s.visible !== false; if (!c.g.visible) return;
  c.g.position.copy(s.p); c.g.rotation.y = s.yaw; c.g.scale.setScalar(s.scale ?? 1.5);
  const nap = s.mode === "nap", b = s.bob ?? 0;
  // run 53 lifted him by 0.012 * t metres (a bug: the time itself, not an oscillation); `grounded` frames use a real 1 cm breathing bob
  c.body.position.y = (nap ? 0.26 : 0.34) + (s.grounded ? 0.01 * Math.sin(b * 2) : 0.012 * b);
  c.body.scale.set(nap ? 1.12 : 1, nap ? 0.78 : 1, nap ? 1.1 : 1);
  c.head.position.set(0, nap ? 0.36 : 0.52, nap ? 0.2 : 0.06); c.head.rotation.set(nap ? 0.5 : 0.04 * Math.sin(b * 2), 0, nap ? 0.18 : 0);
  const close = nap ? 1 : s.blink ?? 0;
  c.eyes.forEach((e) => { e.visible = close < 0.6; }); c.arcs.forEach((a) => { a.visible = close >= 0.6; });
  c.mouth.scale.set(1, 0.1 + 1.6 * (s.meow ?? 0), 0.7 + 0.5 * (s.meow ?? 0));
  const w = s.wave ?? 0, sc = s.scale ?? 1.5;
  c.paws[0].rotation.x = 0; c.paws[0].position.set(-0.15, nap ? -0.2 : -0.18, 0.2);
  // the right paw: wave = raised and swaying; stamp (1 = raised, 0 = slammed on the desk top 0.585 m above his feet)
  if (s.stamp !== undefined) { c.arm.rotation.set(-(0.95 + 0.25 * s.stamp), 0, 0); c.arm.position.set(0.42, 0.585 / sc - 0.247 + 0.02, 0.2); }
  else { c.arm.rotation.set(-1.1 * w, 0, 0.35 * w * Math.sin((s.bob ?? 0) * 7)); c.arm.position.set(0.15, -0.18 + 0.12 * w, 0.2); }
  c.sash.visible = !!s.sash; c.tag.visible = !!s.tag;
  if (c.tail) c.tail.rotation.x = 0.25 * Math.sin((s.bob ?? 0) * 2);
};
