/** Small deterministic PRNG (mulberry32) so a "seed" can reproduce a
 * question, while default usage (no seed) is effectively random per call. */
export function makeRng(seed?: number): () => number {
  let a = seed ?? Math.floor(Math.random() * 2 ** 31);
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function randChoice<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

/** Round to a "nice" number for case-style prompts (avoids ugly decimals). */
export function niceRound(n: number, step: number): number {
  return Math.round(n / step) * step;
}
