// Where everything stands in "This Town's Mayor Was a Cat for 20 Years" (x = east, z = south, metres):
//   the town (origin): Nagley's General Store to the north (front wall z = -9, porch to -5.5), the snowy street, log
//                      cabins, spruces, the mountains far behind; the empty MAYOR'S CHAIR (line 2), the ballot board
//                      (5), the winner's podium (6) and the tour bus + queue (8) are all on the street in front of it
//   the parking lot (x +16): Lauri and the box of kittens (lines 3-4)
//   the store inside (x +200): an open-roofed, bright, cosy room: counter, shelves, windows onto the snow (lines 1, 7, 9, 10)
import * as THREE from "three";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const STORE = { x0: -9, x1: 9, z0: -18, z1: -9, h: 4.6 };
export const PORCH = { x0: -9, x1: 9, z0: -9, z1: -5.5, h: 0.4 };
export const LOT = V(17, 0, -1);                  // Lauri finds the box here
export const CHAIR = V(-5, 0.35, 4);              // the empty mayor's chair (on a little red platform)
export const BOARD = V(6.5, 0, 3.2);              // the two candidate posters
export const PODIUM = V(-0.5, 0, 5.5);            // where Stubbs is crowned (the crate with a red cloth)
export const ROAD_Z = -1.5;                         // the bus drives along the street here (behind the queue, in front of the store)
export const BUS_STOP = -13;                      // x where the bus stops
export const QUEUE = V(-5, 0, 6.5);               // the tourists queue in front of the store
export const IN = V(200, 0, 0);                   // centre of the shop floor
export const ROOM = { x0: 190, x1: 210, z0: -8, z1: 5 };
export const COUNTER = { x0: 195.5, x1: 204.5, z0: -4.3, z1: -2.2, h: 1.05 };
export const CAT_SPOT = V(200, COUNTER.h, -3.4);  // Stubbs on the counter
export const DESK = V(202.78, COUNTER.h, -3.25);  // the tiny desk on the counter (line 9; the paper sits under his slamming paw)
export const insideRoom = (_p: THREE.Vector3): string | null => null;   // every set is open to the sun
