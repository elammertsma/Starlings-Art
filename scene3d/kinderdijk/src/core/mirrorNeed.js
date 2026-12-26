// What can show up in the water's mirror image at all.
//
// The mirror image is the scene seen from the camera's mirror point under the water. On its way
// up to a thing, a line of sight from there passes through the water plane. Where it passes
// through open water the thing is seen; where it passes through land it is not (the mirror view
// has the land's underside there). Seen from the photo's camera position, 2.6 m up, the far
// shores lie two or three degrees under the horizon, so whatever stands lower than that beyond
// them, most of the far tree line and of the far meadows, never reaches the mirror image. Such
// things are drawn in the main view only.
//
// The test is made once, when the scene is built, for the photo's camera position with room
// around it: the eye half a meter higher and lower, and 3 m of slack on the water. While the
// camera stays within that room (and the sliders that move the land or the trees up and down
// are at rest) the leaner mirror image is exact. Outside it, `lean` turns false and the things
// set aside are drawn in the mirror image again.
import { surelyDry } from './ground.js';

const SLACK = 3; // meters around the crossing point that count as "open water there"
const ROOM = { side: 2.2, up: 0.5 }; // how far the camera may be from the photo's position
const WET = 0.05; // ground lower than this counts as water (the land's underside starts at 2 cm)

export function createMirrorNeed(ctx) {
  const [ex, ey, ez] = ctx.CONFIG.CAMERA.position;
  const heights = [ey - ROOM.up, ey, ey + ROOM.up];
  const cells = new Map(); // per square meter: is there open water within SLACK?
  const ring = [[0, 0]];
  for (let k = 0; k < 8; k++) ring.push([Math.cos((k * Math.PI) / 4) * SLACK, Math.sin((k * Math.PI) / 4) * SLACK], [Math.cos((k * Math.PI) / 4) * SLACK * 0.5, Math.sin((k * Math.PI) / 4) * SLACK * 0.5]);
  const wet = (x, z) => {
    const ix = Math.round(x);
    const iz = Math.round(z);
    const key = (ix + 32768) * 65536 + (iz + 32768);
    let v = cells.get(key);
    if (v === undefined) {
      v = !surelyDry(ix, iz) && ring.some(([dx, dz]) => ctx.groundHeight(ix + dx, iz + dz) < WET);
      cells.set(key, v);
    }
    return v;
  };
  const need = {
    lean: true,
    // Can the point (world meters, y above the water) show up in the mirror image?
    point(x, y, z) {
      const h = Math.max(y, 0);
      for (const e of heights) {
        const t = e / (e + h);
        if (wet(ex + (x - ex) * t, ez + (z - ez) * t)) return true;
      }
      return false;
    },
    // Call once a frame. still: false while a slider that moves land or trees is off its rest value.
    update(camera, still) {
      const p = camera.position;
      need.lean = still && Math.hypot(p.x - ex, p.z - ez) <= ROOM.side && Math.abs(p.y - ey) <= ROOM.up;
      return need.lean;
    },
  };
  return need;
}
