// Twin Postcards — scene recipes. Every postcard is a dense list of little
// drawn objects on a painted, textured backdrop. The copy is the same list
// with a handful of objects quietly mutated (recoloured, removed, shifted,
// resized, swapped) — exactly what the player has to spot. Coordinates live
// in a 560x420 picture space so both panels always line up.

export function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = (rnd, arr) => arr[Math.floor(rnd() * arr.length)];
const between = (rnd, lo, hi) => lo + rnd() * (hi - lo);

function scatter(rnd, n, x0, x1, y0, y1, minGap) {
  const pts = [];
  let guard = 0;
  while (pts.length < n && guard++ < 6000) {
    const x = between(rnd, x0, x1), y = between(rnd, y0, y1);
    if (pts.every(p => Math.hypot(p.x - x, p.y - y) >= minGap)) pts.push({ x, y });
  }
  return pts;
}

const PAL = {
  warm: ['#c94f2e', '#e9a13b', '#d96c47', '#a63d2a', '#e5c15c'],
  cool: ['#1f7a6d', '#2e86ab', '#57a773', '#38618c', '#7fb5b5'],
  candy: ['#e56399', '#f2a65a', '#7bc47f', '#5aa7c7', '#9b7bc4', '#e94f64'],
  night: ['#f2d492', '#e9a13b', '#c9d6f2', '#e56399', '#8fd0bd'],
  reef: ['#ff7e5f', '#feb47b', '#e56399', '#43cea2', '#f2c14e', '#5aa7c7'],
};

function lanternHarbor(rnd) {
  const o = [];
  o.push({ t: 'moon', x: 478, y: 62, s: 30, c: '#f7e3a1' });
  for (const p of scatter(rnd, 38, 20, 545, 18, 150, 30))
    o.push({ t: 'star', x: p.x, y: p.y, s: between(rnd, 4, 8), c: '#ffe9b8' });
  for (const p of scatter(rnd, 7, 40, 520, 40, 110, 92))
    o.push({ t: 'cloud', x: p.x, y: p.y, s: between(rnd, 26, 42), c: '#33415e' });
  o.push({ t: 'lighthouse', x: 66, y: 238, s: 1, c: '#e8e3d5', c2: '#c94f2e' });
  o.push({ t: 'house', x: 150, y: 262, s: 1, c: '#8a5a3b', c2: '#5d3a24' });
  o.push({ t: 'house', x: 452, y: 258, s: 0.85, c: '#7a6a8a', c2: '#4c3f5e' });
  o.push({ t: 'house', x: 300, y: 266, s: 0.7, c: '#6b7f6e', c2: '#3e4f42' });
  for (let i = 0; i < 12; i++)
    o.push({ t: 'lantern', x: 62 + i * 40, y: 164 + Math.sin(i / 11 * Math.PI) * 28, s: 13, c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 10, 60, 510, 302, 388, 62))
    o.push({ t: 'boat', x: p.x, y: p.y, s: between(rnd, 0.75, 1.2), c: pick(rnd, PAL.candy), c2: '#f6ead2' });
  for (const p of scatter(rnd, 24, 24, 540, 292, 404, 36))
    o.push({ t: 'wave', x: p.x, y: p.y, s: between(rnd, 12, 20), c: '#7fb5b5' });
  for (const p of scatter(rnd, 11, 30, 535, 196, 270, 50))
    o.push({ t: 'lamp', x: p.x, y: p.y, s: 1, c: '#f2c14e' });
  for (const p of scatter(rnd, 9, 36, 530, 120, 210, 58))
    o.push({ t: 'bird', x: p.x, y: p.y, s: between(rnd, 9, 13), c: pick(rnd, PAL.night) });
  return o;
}

function gardenParty(rnd) {
  const o = [];
  o.push({ t: 'sun', x: 70, y: 64, s: 34, c: '#f2c14e' });
  for (const p of scatter(rnd, 8, 60, 520, 36, 104, 84))
    o.push({ t: 'cloud', x: p.x, y: p.y, s: between(rnd, 28, 44), c: '#ffffff' });
  o.push({ t: 'tree', x: 84, y: 250, s: 1.25, c: '#3e7d44', c2: '#7a4a2b' });
  o.push({ t: 'tree', x: 486, y: 242, s: 1.05, c: '#57a773', c2: '#7a4a2b' });
  o.push({ t: 'tree', x: 292, y: 222, s: 0.8, c: '#2e6b4f', c2: '#6b4226' });
  for (let i = 0; i < 13; i++)
    o.push({ t: 'flag', x: 40 + i * 40, y: 124 + Math.sin(i / 12 * Math.PI) * 30, s: 15, c: pick(rnd, PAL.candy) });
  o.push({ t: 'table', x: 282, y: 330, s: 1, c: '#e8e3d5', c2: '#c94f2e' });
  o.push({ t: 'cake', x: 282, y: 296, s: 1, c: '#f7c8d8', c2: '#e56399' });
  for (const p of scatter(rnd, 32, 26, 540, 296, 404, 34))
    o.push({ t: 'flower', x: p.x, y: p.y, s: between(rnd, 9, 15), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 13, 40, 525, 148, 272, 54))
    o.push({ t: 'butterfly', x: p.x, y: p.y, s: between(rnd, 10, 15), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 10, 50, 515, 328, 400, 60))
    o.push({ t: 'mushroom', x: p.x, y: p.y, s: between(rnd, 12, 19), c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 9, 60, 505, 204, 302, 66))
    o.push({ t: 'balloon', x: p.x, y: p.y, s: between(rnd, 16, 23), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 8, 44, 522, 164, 250, 62))
    o.push({ t: 'bird', x: p.x, y: p.y, s: between(rnd, 10, 14), c: pick(rnd, PAL.candy) });
  return o;
}

function nightMarket(rnd) {
  const o = [];
  o.push({ t: 'moon', x: 66, y: 58, s: 26, c: '#f7e3a1' });
  for (const p of scatter(rnd, 32, 20, 545, 16, 130, 32))
    o.push({ t: 'star', x: p.x, y: p.y, s: between(rnd, 4, 8), c: '#ffe9b8' });
  const stalls = [72, 164, 256, 348, 440, 512];
  stalls.forEach((x, i) => {
    o.push({ t: 'stall', x, y: 292, s: 0.92, c: pick(rnd, PAL.candy), c2: '#5d3a24' });
    o.push({ t: 'sign', x, y: 200, s: 0.92, c: pick(rnd, PAL.night), glyph: '★●▲◆♥✿'[i] });
  });
  for (let i = 0; i < 14; i++)
    o.push({ t: 'lantern', x: 34 + i * 38, y: 114 + Math.sin(i / 13 * Math.PI) * 24, s: 12, c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 20, 40, 525, 330, 400, 40))
    o.push({ t: 'crate', x: p.x, y: p.y, s: between(rnd, 14, 21), c: pick(rnd, ['#b07a45', '#96683a', '#c28a52']) });
  for (const p of scatter(rnd, 15, 36, 530, 236, 324, 48))
    o.push({ t: 'jar', x: p.x, y: p.y, s: between(rnd, 11, 17), c: pick(rnd, PAL.cool) });
  for (const p of scatter(rnd, 9, 50, 515, 148, 218, 68))
    o.push({ t: 'lamp', x: p.x, y: p.y, s: 1, c: '#f2c14e' });
  for (const p of scatter(rnd, 10, 40, 528, 300, 396, 50))
    o.push({ t: 'flower', x: p.x, y: p.y, s: between(rnd, 9, 13), c: pick(rnd, PAL.candy) });
  return o;
}

function orbitPicnic(rnd) {
  const o = [];
  for (const p of scatter(rnd, 58, 16, 548, 14, 404, 26))
    o.push({ t: 'star', x: p.x, y: p.y, s: between(rnd, 3, 7), c: '#dfe9ff' });
  o.push({ t: 'planet', x: 112, y: 104, s: 52, c: '#e56399', c2: '#f2a65a' });
  o.push({ t: 'planet', x: 462, y: 84, s: 34, c: '#5aa7c7', c2: '#a8ddc9' });
  o.push({ t: 'planet', x: 428, y: 330, s: 26, c: '#57a773', c2: '#f2d492' });
  o.push({ t: 'moon', x: 492, y: 318, s: 38, c: '#e8e3d5' });
  o.push({ t: 'rocket', x: 300, y: 196, s: 1, c: '#e8e3d5', c2: '#c94f2e' });
  o.push({ t: 'ufo', x: 150, y: 300, s: 1, c: '#8fd0bd', c2: '#38618c' });
  for (const p of scatter(rnd, 13, 40, 525, 40, 382, 64))
    o.push({ t: 'asteroid', x: p.x, y: p.y, s: between(rnd, 13, 24), c: '#9a8a7a' });
  for (const p of scatter(rnd, 11, 46, 520, 60, 372, 70))
    o.push({ t: 'satellite', x: p.x, y: p.y, s: between(rnd, 12, 18), c: pick(rnd, PAL.cool) });
  for (const p of scatter(rnd, 10, 50, 515, 70, 362, 74))
    o.push({ t: 'comet', x: p.x, y: p.y, s: between(rnd, 14, 22), c: '#f2d492' });
  for (const p of scatter(rnd, 9, 48, 518, 56, 376, 72))
    o.push({ t: 'balloon', x: p.x, y: p.y, s: between(rnd, 13, 18), c: pick(rnd, PAL.candy) });
  return o;
}

function forestCamp(rnd) {
  const o = [];
  o.push({ t: 'sun', x: 492, y: 62, s: 30, c: '#f2c14e' });
  for (const p of scatter(rnd, 7, 50, 500, 34, 96, 92))
    o.push({ t: 'cloud', x: p.x, y: p.y, s: between(rnd, 26, 40), c: '#ffffff' });
  for (const p of scatter(rnd, 16, 34, 532, 164, 264, 44))
    o.push({ t: 'pine', x: p.x, y: p.y, s: between(rnd, 0.75, 1.3), c: pick(rnd, ['#2e6b4f', '#3e7d44', '#256b5a']) });
  o.push({ t: 'tent', x: 168, y: 330, s: 1, c: '#e9a13b', c2: '#c94f2e' });
  o.push({ t: 'tent', x: 408, y: 338, s: 0.85, c: '#57a773', c2: '#1f7a6d' });
  o.push({ t: 'campfire', x: 288, y: 352, s: 1, c: '#e97b2e' });
  for (const p of scatter(rnd, 17, 30, 538, 304, 404, 40))
    o.push({ t: 'mushroom', x: p.x, y: p.y, s: between(rnd, 11, 18), c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 14, 36, 530, 138, 282, 50))
    o.push({ t: 'bird', x: p.x, y: p.y, s: between(rnd, 11, 16), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 14, 40, 525, 318, 402, 48))
    o.push({ t: 'flower', x: p.x, y: p.y, s: between(rnd, 9, 14), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 9, 56, 510, 246, 332, 70))
    o.push({ t: 'lantern', x: p.x, y: p.y, s: 12, c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 9, 44, 524, 176, 286, 60))
    o.push({ t: 'butterfly', x: p.x, y: p.y, s: between(rnd, 10, 14), c: pick(rnd, PAL.candy) });
  return o;
}

function bakeryWindow(rnd) {
  const o = [];
  o.push({ t: 'awning', x: 280, y: 74, s: 1, c: '#c94f2e', c2: '#f6ead2' });
  o.push({ t: 'sign', x: 280, y: 138, s: 1.35, c: '#f2c14e', glyph: '♥' });
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 206 + shelf * 66;
    o.push({ t: 'shelf', x: 280, y: y + 26, s: 1, c: '#8a5a3b' });
    for (let i = 0; i < 8; i++) {
      const x = 52 + i * 65 + between(rnd, -5, 5);
      const kind = pick(rnd, ['cupcake', 'loaf', 'donut', 'jar', 'cake']);
      o.push({ t: kind, x, y, s: between(rnd, 0.8, 1.05), c: pick(rnd, PAL.candy), c2: pick(rnd, PAL.warm) });
    }
  }
  for (let i = 0; i < 11; i++)
    o.push({ t: 'flag', x: 48 + i * 46, y: 112 + Math.sin(i / 10 * Math.PI) * 16, s: 12, c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 11, 40, 525, 116, 170, 52))
    o.push({ t: 'lantern', x: p.x, y: p.y, s: 11, c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 9, 46, 518, 352, 402, 62))
    o.push({ t: 'crate', x: p.x, y: p.y, s: between(rnd, 14, 20), c: '#b07a45' });
  for (const p of scatter(rnd, 12, 36, 530, 356, 404, 46))
    o.push({ t: 'flower', x: p.x, y: p.y, s: between(rnd, 9, 13), c: pick(rnd, PAL.candy) });
  return o;
}

function coralReef(rnd) {
  const o = [];
  o.push({ t: 'turtle', x: 428, y: 108, s: 1, c: '#43cea2', c2: '#1f7a6d' });
  o.push({ t: 'turtle', x: 116, y: 318, s: 0.75, c: '#57a773', c2: '#2e6b4f' });
  for (const p of scatter(rnd, 18, 44, 522, 56, 300, 56))
    o.push({ t: 'fish', x: p.x, y: p.y, s: between(rnd, 15, 24), c: pick(rnd, PAL.reef), c2: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 14, 36, 530, 292, 398, 48))
    o.push({ t: 'coral', x: p.x, y: p.y, s: between(rnd, 17, 28), c: pick(rnd, PAL.reef) });
  for (const p of scatter(rnd, 12, 40, 526, 316, 404, 50))
    o.push({ t: 'shell', x: p.x, y: p.y, s: between(rnd, 13, 20), c: pick(rnd, ['#f7c8d8', '#f2a65a', '#c9d6f2', '#fff3cf']) });
  for (const p of scatter(rnd, 8, 52, 514, 64, 220, 78))
    o.push({ t: 'jelly', x: p.x, y: p.y, s: between(rnd, 15, 22), c: pick(rnd, ['#e56399', '#9b7bc4', '#5aa7c7', '#f2a65a']) });
  for (const p of scatter(rnd, 26, 24, 540, 30, 390, 38))
    o.push({ t: 'bubble', x: p.x, y: p.y, s: between(rnd, 5, 11), c: '#dff6ff' });
  for (const p of scatter(rnd, 10, 38, 528, 330, 404, 56))
    o.push({ t: 'star', x: p.x, y: p.y, s: between(rnd, 12, 18), c: pick(rnd, PAL.warm) });
  o.push({ t: 'crate', x: 282, y: 382, s: 24, c: '#8a5a3b' });
  return o;
}

function alpineVillage(rnd) {
  const o = [];
  o.push({ t: 'sun', x: 76, y: 60, s: 30, c: '#f2c14e' });
  for (const p of scatter(rnd, 7, 60, 520, 34, 100, 88))
    o.push({ t: 'cloud', x: p.x, y: p.y, s: between(rnd, 27, 42), c: '#ffffff' });
  for (const p of scatter(rnd, 30, 22, 544, 40, 380, 36))
    o.push({ t: 'snowflake', x: p.x, y: p.y, s: between(rnd, 6, 11), c: '#ffffff' });
  o.push({ t: 'house', x: 118, y: 300, s: 1.1, c: '#a9764f', c2: '#6b3a2a' });
  o.push({ t: 'house', x: 286, y: 316, s: 0.95, c: '#c9a27a', c2: '#8a4a32' });
  o.push({ t: 'house', x: 452, y: 298, s: 1.05, c: '#8a7a9a', c2: '#4c3f5e' });
  for (const p of scatter(rnd, 15, 34, 532, 196, 330, 46))
    o.push({ t: 'pine', x: p.x, y: p.y, s: between(rnd, 0.7, 1.2), c: pick(rnd, ['#256b5a', '#2e6b4f', '#1f5a4a']) });
  for (let i = 0; i < 5; i++)
    o.push({ t: 'gondola', x: 72 + i * 104, y: 150 + Math.sin(i / 4 * Math.PI) * 22, s: 1, c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 9, 52, 516, 322, 400, 62))
    o.push({ t: 'snowman', x: p.x, y: p.y, s: between(rnd, 0.8, 1.15), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 11, 40, 526, 240, 350, 54))
    o.push({ t: 'lamp', x: p.x, y: p.y, s: 1, c: '#f2c14e' });
  for (const p of scatter(rnd, 10, 44, 522, 130, 240, 60))
    o.push({ t: 'bird', x: p.x, y: p.y, s: between(rnd, 10, 14), c: pick(rnd, PAL.candy) });
  for (let i = 0; i < 11; i++)
    o.push({ t: 'flag', x: 48 + i * 46, y: 222 + Math.sin(i / 10 * Math.PI) * 18, s: 12, c: pick(rnd, PAL.candy) });
  return o;
}

export const LEVELS = [
  { name: 'Lantern Harbor', tag: 'Dusk, boats, and eight quiet lies.', bg: 'harbor', diffs: 8, build: lanternHarbor },
  { name: 'Garden Party', tag: 'Bunting, butterflies, one missing slice.', bg: 'garden', diffs: 9, build: gardenParty },
  { name: 'Night Market', tag: 'Every stall swears it changed nothing.', bg: 'market', diffs: 10, build: nightMarket },
  { name: 'Orbit Picnic', tag: 'Zero gravity. Maximum sneakiness.', bg: 'space', diffs: 10, build: orbitPicnic },
  { name: 'Forest Camp', tag: 'The pines saw everything. They won\'t tell.', bg: 'forest', diffs: 11, build: forestCamp },
  { name: 'Bakery Window', tag: 'Fresh lies, baked this morning.', bg: 'bakery', diffs: 12, build: bakeryWindow },
  { name: 'Coral Reef', tag: 'The fish are schooling. One is lying.', bg: 'reef', diffs: 12, build: coralReef },
  { name: 'Alpine Village', tag: 'Snow, gondolas, thirteen cold lies.', bg: 'alpine', diffs: 13, build: alpineVillage },
];

const SWAPS = {
  star: 'moon', flower: 'mushroom', lantern: 'lamp', butterfly: 'bird',
  jar: 'crate', donut: 'cupcake', asteroid: 'comet', wave: 'star',
  fish: 'jelly', coral: 'shell', snowman: 'pine', gondola: 'balloon',
  shell: 'star', flag: 'lantern',
};
const RECOLOR = ['#c94f2e', '#1f7a6d', '#e9a13b', '#9b7bc4', '#2e86ab', '#e56399', '#57a773', '#f2c14e'];
// Tiny scatter (stars, bubbles, snow, waves) is decoration, never a lie:
// differences only touch objects big enough to click fairly.
const TINY = new Set(['star', 'bubble', 'snowflake', 'wave', 'cloud']);
// Structural furniture is scenery, never a lie (a resized sign or lamp post
// would swallow half the postcard).
const STRUCTURAL = new Set(['sign', 'awning', 'shelf', 'table', 'lamp']);

// Build one level: original objects + a mutated copy + the difference list.
export function makeLevel(index, seed) {
  const def = LEVELS[index];
  const rnd = mulberry(seed * 7919 + index * 104729 + 13);
  const original = def.build(rnd);
  const copy = original.map(o => ({ ...o }));
  const candidates = original
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => !TINY.has(o.t) && !STRUCTURAL.has(o.t) && o.y > 38 && o.y < 396 && o.x > 34 && o.x < 528)
    .sort(() => rnd() - 0.5);
  const diffs = [];
  const used = [];
  for (const { o, i } of candidates) {
    if (diffs.length >= def.diffs) break;
    if (used.some(u => Math.hypot(u.x - o.x, u.y - o.y) < 54)) continue;
    const kind = pick(rnd, ['recolor', 'remove', 'shift', 'resize', 'swap', 'recolor', 'shift']);
    const target = copy[i];
    if (kind === 'remove') target.gone = true;
    else if (kind === 'recolor') {
      let c = pick(rnd, RECOLOR);
      if (c === target.c) c = RECOLOR[(RECOLOR.indexOf(c) + 3) % RECOLOR.length];
      target.c = c;
    } else if (kind === 'shift') {
      target.x += (rnd() < 0.5 ? -1 : 1) * between(rnd, 26, 40);
      target.y += between(rnd, -14, 14);
    } else if (kind === 'resize') {
      const s0 = target.s || 1;
      // Grow gently and cap scale-type sizes, so no lie balloons over the scene.
      target.s = rnd() < 0.5 ? s0 * 0.62
        : s0 > 3 ? s0 * 1.32 : Math.min(1.55, s0 * 1.45);
    } else if (kind === 'swap' && SWAPS[target.t]) {
      target.t = SWAPS[target.t];
    } else {
      target.c = pick(rnd, RECOLOR.filter(c => c !== target.c));
    }
    diffs.push({ id: diffs.length, x: o.x, y: o.y, x2: target.x, y2: target.y, kind, found: false });
    used.push(o);
  }
  return { def, original, copy, diffs };
}
