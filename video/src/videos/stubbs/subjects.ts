// Camera guard props for "This Town's Mayor Was a Cat for 20 Years": Stubbs himself (a 3D cat, not a person), the empty
// mayor's chair, the box of kittens, the two candidate posters, the tour bus.
import * as THREE from "three";
import { CHAIR, BOARD, ROAD_Z } from "./layout";
import { stubbsAt, lauriHand, busX } from "./story";

const B = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1));
/** extra headroom (x scale, m) so the head and ears stay fully in frame: napping (shot 18), being petted (shot 20), the ending (shots 27-28).
 *  The ranges are exactly those shots, so every other shot's solve is unchanged (splice onto run 53). */
const headroom = (t: number) => ((t >= 32.63 && t < 33.51) ? 0.7 : (t >= 34.83 && t < 36.59) ? 0.3 : t >= 44.355 ? 0.32 : 0);
export const PROPS: Record<string, (t: number) => THREE.Box3> = {
  stubbs: (t) => { const s = stubbsAt(t), p = s.p, h = (s.mode === "nap" ? 0.75 : 1.28) * s.scale + headroom(t) * s.scale, w = 0.34 * s.scale; return B(p.x - w, p.y, p.z - w, p.x + w, p.y + h, p.z + w); },
  chair: () => B(CHAIR.x - 0.65, 0, CHAIR.z - 0.6, CHAIR.x + 0.65, CHAIR.y + 2.3, CHAIR.z + 0.5),
  box: (t) => { const p = lauriHand(t); return B(p.x - 0.45, p.y - 0.12, p.z - 0.35, p.x + 0.45, p.y + 0.6, p.z + 0.35); },
  posters: () => B(BOARD.x - 2.2, 0.45, BOARD.z - 0.1, BOARD.x + 2.2, 3.1, BOARD.z + 0.1),
  bus: (t) => { const x = busX(t); return B(x - 0.5, 0, ROAD_Z - 1.3, x + 4.4, 3.4, ROAD_Z + 1.3); },
};
