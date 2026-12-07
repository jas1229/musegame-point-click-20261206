// Lamplight — a tiny seeded RNG (mulberry32) so the staged screenshots are
// reproducible: the same ?seed= always draws the same stars and the same gull.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// makeRandom(seed) hands out the game's one seeded stream.
export function makeRandom(seed) {
  return mulberry32(seed);
}
