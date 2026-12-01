// Shot spec of "This Town's Mayor Was a Cat for 20 Years" for the auto-framer (guard/solve.ts): one line per shot, landing
// on its word (land = word - 2 frames; voice.wav is final). Every shot's required subject is the character / prop doing the
// narrated thing (CLAUDE.md 10); Stubbs is the "w:stubbs" prop (a 3D cat). Narrow subject groups only, so nobody is tiny.
import { land, wtn } from "./story";
import type { ShotSpec } from "../../guard/solve";

export const SHOT_SPECS: ShotSpec[] = ([
  { t0: 0, subjects: ["w:stubbs", "c:folk1", "c:folk2"], size: "wide", move: "drift", note: "1 (hook) Stubbs on the counter in his sash, townsfolk waving, frame 1" },
  { t0: land(1, "small"), subjects: ["w:stubbs"], size: "wide", move: "push", enter: "cut", note: "1 a small town had a cat as its mayor (the sash)" },
  { t0: land(2), subjects: ["w:chair", "?c:crowd0"], size: "wide", move: "push", enter: "cut", note: "2 Talkeetna, Alaska: the snowy town, mountains, the empty chair" },
  { t0: land(2, "About"), subjects: ["c:crowd0", "c:crowd1", "?c:crowd4"], size: "medium", move: "drift", enter: "cut", note: "2 about nine hundred people" },
  { t0: land(2, "And"), subjects: ["w:chair", "?c:crowd3"], size: "wide", move: "push", enter: "cut", note: "2 and no human mayor (the empty chair; they shrug)" },
  { t0: land(3), subjects: ["c:lauri", "?w:box"], size: "medium", move: "push", enter: "cut", note: "3 one day a store manager (Lauri in the lot)" },
  { t0: land(3, "found"), subjects: ["c:lauri", "w:box"], size: "medium", move: "push", enter: "cut", note: "3 found a box of kittens (she lifts it)" },
  { t0: land(3, "parking"), subjects: ["c:lauri", "w:box"], size: "medium", move: "orbit", enter: "cut", note: "3 in her parking lot" },
  { t0: wtn(3, "One", 1) - 2 / 30, subjects: ["c:lauri", "w:stubbs"], size: "medium", move: "push", enter: "cut", note: "3 one little orange kitten had no tail (he turns round)" },
  { t0: land(4), subjects: ["c:lauri", "w:stubbs"], size: "medium", move: "push", enter: "cut", note: "4 his name? (the kitten in her arms, name tag)" },
  { t0: land(4, "Stubbs"), subjects: ["c:lauri", "w:stubbs"], size: "medium", move: "drift", enter: "cut", note: "4 Stubbs" },
  { t0: land(5), subjects: ["w:posters", "?c:voter0"], size: "wide", move: "push", enter: "cut", note: "5 the story goes (the two candidate posters)" },
  { t0: land(5, "didn't"), subjects: ["c:voter0", "c:voter1"], size: "medium", move: "push", enter: "cut", note: "5 the town didn't like the people running (frowns)" },
  { t0: land(5, "running"), subjects: ["w:posters", "?c:voter2", "?c:voter3"], size: "wide", move: "drift", enter: "cut", note: "5 for mayor (the scowling posters)" },
  { t0: land(5, "so"), subjects: ["c:voter2", "c:voter3"], size: "medium", move: "push", enter: "cut", note: "5 so they wrote in the cat (ballots)" },
  { t0: land(6), subjects: ["w:stubbs", "?c:fan0"], size: "wide", move: "push", enter: "cut", note: "6 and Stubbs (on the podium)" },
  { t0: land(6, "won"), subjects: ["w:stubbs", "?c:fan1", "?c:fan2"], size: "wide", move: "push", enter: "cut", note: "6 won (confetti, the sash, the cheering crowd)" },
  { t0: land(7), subjects: ["w:stubbs", "?c:lauri"], size: "wide", move: "push", enter: "cut", note: "7 every day Mayor Stubbs went to work at the general store" },
  { t0: land(7, "Napping"), subjects: ["w:stubbs"], size: "wide", move: "drift", enter: "cut", note: "7 napping" },
  { t0: land(7, "Greeting"), subjects: ["w:stubbs", "?c:tour0", "?c:tour1"], size: "wide", move: "push", enter: "cut", note: "7 greeting tourists" },
  { t0: land(7, "Being"), subjects: ["w:stubbs", "c:tour0", "?c:tour1"], size: "wide", place: "centre", move: "push", enter: "cut", note: "7 being adored (purring, pets)" },
  { t0: land(8), subjects: ["w:bus"], size: "wide", move: "push", enter: "cut", note: "8 people came from all over the world (the tour bus pulls up)" },
  { t0: land(8, "all"), subjects: ["c:tourist2"], size: "wide", move: "drift", enter: "cut", note: "8 from all over the world (tourists with cameras)" },
  { t0: land(8, "just"), subjects: ["c:tourist4", "?c:tourist3", "?c:tourist5"], size: "wide", move: "push", enter: "cut", note: "8 just to meet him (the queue)" },
  { t0: land(9), subjects: ["w:stubbs"], size: "wide", move: "push", enter: "cut", note: "9 no scandals (stamp one)" },
  { t0: wtn(9, "No", 1) - 2 / 30, subjects: ["w:stubbs", "?c:lauri"], size: "wide", angle: "right", move: "push", enter: "cut", note: "9 no broken promises (stamp two)" },
  { t0: wtn(9, "No", 2) - 2 / 30, subjects: ["w:stubbs"], size: "wide", angle: "left", move: "push", enter: "cut", note: "9 no taxes raised (stamp three, smug)" },
  { t0: land(10), subjects: ["w:stubbs", "?c:folk1"], size: "wide", move: "push", enter: "cut", note: "10 honestly? (the sunset behind him)" },
  { t0: land(10, "Best"), subjects: ["w:stubbs", "?c:folk1", "?c:folk2"], size: "wide", move: "drift", enter: "cut", note: "10 best mayor in America (the town applauds)" },
] as ShotSpec[]).map((s) => ({ ...s, noSide: true }));
