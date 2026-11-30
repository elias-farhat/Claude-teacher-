// The cast of "This Town's Mayor Was a Cat for 20 Years" (3D cast from bridge/char3d.ts): Lauri Stec, the store manager
// (red flannel shirt, white apron, brown ponytail), the Talkeetna townsfolk (parkas, fur hats) and the tourists
// (bright jackets, caps, cameras). Stubbs himself is a 3D cat (cat.ts), not a person.
import type { Outfit } from "../bridge/toon";
import { SKINS } from "../bridge/toon";
export { person, personKey } from "../moon/people";
import type { Look as CLook, Extra as CExtra } from "../chicken/people";
export type Look = CLook;
export type Extra = CExtra & { camera?: boolean };

export const LAURI: Outfit = { jacket: "#c4452e", pants: "#4a5f86", boots: "#5a3a22", hat: "hair", hair: "#8a4a22", buttons: "#f5d27a", skin: SKINS[1], apron: "#fffaf0" };
const PARKA = ["#2f8fa8", "#e0762c", "#7b5ab0", "#4aa05a", "#d9453c", "#e8b830"];
export const FOLK = (v: number): Outfit => ({ jacket: PARKA[v % 6], pants: ["#4a4f72", "#5a4a3a", "#3e5a88"][v % 3], boots: "#3a2a20",
  hat: ["fur", "hair", "cap", "fur", "bonnet", "hair"][v % 6], cap: ["#e9d8b0", "#7a5a3a", "#d9453c", "#c9b08a", "#f0a8b8", "#4a6a9a"][v % 6], hair: ["#2a1a12", "#8a5a2a", "#c89048", "#4a3020"][v % 4],
  buttons: "#f3ede0", skin: SKINS[(v + 1) % 4] });
export const TOURIST = (v: number): Outfit => ({ jacket: ["#e8452c", "#f2c230", "#2f9fd8", "#5ab84a", "#ec6aa0", "#ff8a2a"][v % 6], pants: ["#3e5a88", "#4a4a52", "#5a4a3a"][v % 3], boots: "#2a2a30",
  hat: ["cap", "hair", "cap", "hair", "bonnet", "cap"][v % 6], cap: ["#ffffff", "#2f9fd8", "#e8452c", "#f2c230", "#ffffff", "#2a2a30"][v % 6], hair: ["#3a2a1a", "#a8702a", "#1e1612", "#d8b070"][v % 4], buttons: "#ffffff", skin: SKINS[(v + 2) % 4] });
