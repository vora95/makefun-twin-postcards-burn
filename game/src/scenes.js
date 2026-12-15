// Twin Postcards — scene recipes. Every postcard is a list of little drawn
// objects on a painted backdrop. The copy is the same list with a handful of
// objects quietly mutated (recoloured, removed, shifted, resized, swapped),
// which is exactly what the player has to spot. Coordinates live in a
// 560x420 picture space so both panels always line up.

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
  while (pts.length < n && guard++ < 4000) {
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
};

function lanternHarbor(rnd) {
  const o = [];
  o.push({ t: 'moon', x: 478, y: 62, s: 30, c: '#f7e3a1' });
  for (const p of scatter(rnd, 26, 20, 545, 18, 150, 34))
    o.push({ t: 'star', x: p.x, y: p.y, s: between(rnd, 4, 8), c: '#ffe9b8' });
  for (const p of scatter(rnd, 5, 40, 520, 40, 110, 110))
    o.push({ t: 'cloud', x: p.x, y: p.y, s: between(rnd, 26, 40), c: '#33415e' });
  o.push({ t: 'lighthouse', x: 66, y: 238, s: 1, c: '#e8e3d5', c2: '#c94f2e' });
  o.push({ t: 'house', x: 150, y: 262, s: 1, c: '#8a5a3b', c2: '#5d3a24' });
  o.push({ t: 'house', x: 452, y: 258, s: 0.85, c: '#7a6a8a', c2: '#4c3f5e' });
  for (let i = 0; i < 9; i++)
    o.push({ t: 'lantern', x: 96 + i * 46, y: 168 + Math.sin(i / 8 * Math.PI) * 26, s: 13, c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 7, 60, 510, 300, 385, 74))
    o.push({ t: 'boat', x: p.x, y: p.y, s: between(rnd, 0.8, 1.25), c: pick(rnd, PAL.candy), c2: '#f6ead2' });
  for (const p of scatter(rnd, 16, 24, 540, 292, 402, 42))
    o.push({ t: 'wave', x: p.x, y: p.y, s: between(rnd, 12, 20), c: '#7fb5b5' });
  for (const p of scatter(rnd, 8, 30, 535, 196, 268, 58))
    o.push({ t: 'lamp', x: p.x, y: p.y, s: 1, c: '#f2c14e' });
  return o;
}

function gardenParty(rnd) {
  const o = [];
  o.push({ t: 'sun', x: 70, y: 64, s: 34, c: '#f2c14e' });
  for (const p of scatter(rnd, 6, 60, 520, 36, 104, 100))
    o.push({ t: 'cloud', x: p.x, y: p.y, s: between(rnd, 28, 44), c: '#ffffff' });
  o.push({ t: 'tree', x: 84, y: 250, s: 1.25, c: '#3e7d44', c2: '#7a4a2b' });
  o.push({ t: 'tree', x: 486, y: 242, s: 1.05, c: '#57a773', c2: '#7a4a2b' });
  o.push({ t: 'tree', x: 292, y: 222, s: 0.8, c: '#2e6b4f', c2: '#6b4226' });
  for (let i = 0; i < 11; i++)
    o.push({ t: 'flag', x: 52 + i * 46, y: 128 + Math.sin(i / 10 * Math.PI) * 30, s: 15, c: pick(rnd, PAL.candy) });
  o.push({ t: 'table', x: 282, y: 330, s: 1, c: '#e8e3d5', c2: '#c94f2e' });
  o.push({ t: 'cake', x: 282, y: 296, s: 1, c: '#f7c8d8', c2: '#e56399' });
  for (const p of scatter(rnd, 22, 26, 540, 300, 402, 40))
    o.push({ t: 'flower', x: p.x, y: p.y, s: between(rnd, 9, 15), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 9, 40, 525, 150, 270, 66))
    o.push({ t: 'butterfly', x: p.x, y: p.y, s: between(rnd, 10, 15), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 7, 50, 515, 330, 398, 72))
    o.push({ t: 'mushroom', x: p.x, y: p.y, s: between(rnd, 12, 19), c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 6, 60, 505, 210, 300, 80))
    o.push({ t: 'balloon', x: p.x, y: p.y, s: between(rnd, 16, 23), c: pick(rnd, PAL.candy) });
  return o;
}

function nightMarket(rnd) {
  const o = [];
  o.push({ t: 'moon', x: 66, y: 58, s: 26, c: '#f7e3a1' });
  for (const p of scatter(rnd, 22, 20, 545, 16, 130, 36))
    o.push({ t: 'star', x: p.x, y: p.y, s: between(rnd, 4, 8), c: '#ffe9b8' });
  const stalls = [86, 196, 306, 416, 500];
  stalls.forEach((x, i) => {
    o.push({ t: 'stall', x, y: 292, s: 1, c: pick(rnd, PAL.candy), c2: '#5d3a24' });
    o.push({ t: 'sign', x, y: 196, s: 1, c: pick(rnd, PAL.night), glyph: '★●▲◆♥'[i] });
  });
  for (let i = 0; i < 12; i++)
    o.push({ t: 'lantern', x: 40 + i * 44, y: 118 + Math.sin(i / 11 * Math.PI) * 24, s: 12, c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 14, 40, 525, 330, 398, 46))
    o.push({ t: 'crate', x: p.x, y: p.y, s: between(rnd, 15, 22), c: pick(rnd, ['#b07a45', '#96683a', '#c28a52']) });
  for (const p of scatter(rnd, 10, 36, 530, 238, 322, 56))
    o.push({ t: 'jar', x: p.x, y: p.y, s: between(rnd, 11, 17), c: pick(rnd, PAL.cool) });
  for (const p of scatter(rnd, 6, 50, 515, 150, 215, 84))
    o.push({ t: 'lamp', x: p.x, y: p.y, s: 1, c: '#f2c14e' });
  return o;
}

function orbitPicnic(rnd) {
  const o = [];
  for (const p of scatter(rnd, 40, 16, 548, 14, 404, 30))
    o.push({ t: 'star', x: p.x, y: p.y, s: between(rnd, 3, 7), c: '#dfe9ff' });
  o.push({ t: 'planet', x: 112, y: 104, s: 52, c: '#e56399', c2: '#f2a65a' });
  o.push({ t: 'planet', x: 462, y: 84, s: 34, c: '#5aa7c7', c2: '#a8ddc9' });
  o.push({ t: 'moon', x: 492, y: 318, s: 40, c: '#e8e3d5' });
  o.push({ t: 'rocket', x: 300, y: 196, s: 1, c: '#e8e3d5', c2: '#c94f2e' });
  o.push({ t: 'ufo', x: 150, y: 300, s: 1, c: '#8fd0bd', c2: '#38618c' });
  for (const p of scatter(rnd, 9, 40, 525, 40, 380, 78))
    o.push({ t: 'asteroid', x: p.x, y: p.y, s: between(rnd, 13, 24), c: '#9a8a7a' });
  for (const p of scatter(rnd, 8, 46, 520, 60, 370, 84))
    o.push({ t: 'satellite', x: p.x, y: p.y, s: between(rnd, 12, 18), c: pick(rnd, PAL.cool) });
  for (const p of scatter(rnd, 7, 50, 515, 70, 360, 90))
    o.push({ t: 'comet', x: p.x, y: p.y, s: between(rnd, 14, 22), c: '#f2d492' });
  return o;
}

function forestCamp(rnd) {
  const o = [];
  o.push({ t: 'sun', x: 492, y: 62, s: 30, c: '#f2c14e' });
  for (const p of scatter(rnd, 5, 50, 500, 34, 96, 110))
    o.push({ t: 'cloud', x: p.x, y: p.y, s: between(rnd, 26, 40), c: '#ffffff' });
  for (const p of scatter(rnd, 11, 34, 532, 168, 262, 52))
    o.push({ t: 'pine', x: p.x, y: p.y, s: between(rnd, 0.8, 1.35), c: pick(rnd, ['#2e6b4f', '#3e7d44', '#256b5a']) });
  o.push({ t: 'tent', x: 168, y: 330, s: 1, c: '#e9a13b', c2: '#c94f2e' });
  o.push({ t: 'tent', x: 408, y: 338, s: 0.85, c: '#57a773', c2: '#1f7a6d' });
  o.push({ t: 'campfire', x: 288, y: 352, s: 1, c: '#e97b2e' });
  for (const p of scatter(rnd, 12, 30, 538, 306, 404, 48))
    o.push({ t: 'mushroom', x: p.x, y: p.y, s: between(rnd, 11, 18), c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 10, 36, 530, 140, 280, 60))
    o.push({ t: 'bird', x: p.x, y: p.y, s: between(rnd, 11, 16), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 9, 40, 525, 320, 400, 58))
    o.push({ t: 'flower', x: p.x, y: p.y, s: between(rnd, 9, 14), c: pick(rnd, PAL.candy) });
  for (const p of scatter(rnd, 6, 56, 510, 250, 330, 86))
    o.push({ t: 'lantern', x: p.x, y: p.y, s: 12, c: pick(rnd, PAL.warm) });
  return o;
}

function bakeryWindow(rnd) {
  const o = [];
  o.push({ t: 'awning', x: 280, y: 74, s: 1, c: '#c94f2e', c2: '#f6ead2' });
  o.push({ t: 'sign', x: 280, y: 140, s: 1.5, c: '#f2c14e', glyph: '♥' });
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 212 + shelf * 72;
    o.push({ t: 'shelf', x: 280, y: y + 26, s: 1, c: '#8a5a3b' });
    for (let i = 0; i < 7; i++) {
      const x = 66 + i * 71 + between(rnd, -6, 6);
      const kind = pick(rnd, ['cupcake', 'loaf', 'donut', 'jar', 'cake']);
      o.push({ t: kind, x, y, s: between(rnd, 0.85, 1.1), c: pick(rnd, PAL.candy), c2: pick(rnd, PAL.warm) });
    }
  }
  for (const p of scatter(rnd, 8, 40, 525, 118, 168, 66))
    o.push({ t: 'lantern', x: p.x, y: p.y, s: 11, c: pick(rnd, PAL.warm) });
  for (const p of scatter(rnd, 6, 46, 518, 356, 402, 82))
    o.push({ t: 'crate', x: p.x, y: p.y, s: between(rnd, 15, 21), c: '#b07a45' });
  return o;
}

export const LEVELS = [
  { name: 'Lantern Harbor', tag: 'Dusk, boats, and seven quiet lies.', bg: 'harbor', diffs: 7, build: lanternHarbor },
  { name: 'Garden Party', tag: 'Bunting, butterflies, one missing slice.', bg: 'garden', diffs: 8, build: gardenParty },
  { name: 'Night Market', tag: 'Every stall swears it changed nothing.', bg: 'market', diffs: 9, build: nightMarket },
  { name: 'Orbit Picnic', tag: 'Zero gravity. Maximum sneakiness.', bg: 'space', diffs: 9, build: orbitPicnic },
  { name: 'Forest Camp', tag: 'The pines saw everything. They won\'t tell.', bg: 'forest', diffs: 10, build: forestCamp },
  { name: 'Bakery Window', tag: 'Fresh lies, baked this morning.', bg: 'bakery', diffs: 11, build: bakeryWindow },
];

const SWAPS = { star: 'moon', flower: 'mushroom', lantern: 'lamp', butterfly: 'bird', jar: 'crate', donut: 'cupcake', asteroid: 'comet', wave: 'star' };
const RECOLOR = ['#c94f2e', '#1f7a6d', '#e9a13b', '#9b7bc4', '#2e86ab', '#e56399', '#57a773', '#f2c14e'];

// Build one level: original objects + a mutated copy + the difference list.
// Differences only ever touch objects big enough to click fairly.
export function makeLevel(index, seed) {
  const def = LEVELS[index];
  const rnd = mulberry(seed * 7919 + index * 104729 + 13);
  const original = def.build(rnd);
  const copy = original.map(o => ({ ...o }));
  const candidates = original
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => o.y > 34 && o.y < 398 && o.x > 30 && o.x < 532)
    .sort(() => rnd() - 0.5);
  const diffs = [];
  const used = [];
  for (const { o, i } of candidates) {
    if (diffs.length >= def.diffs) break;
    if (used.some(u => Math.hypot(u.x - o.x, u.y - o.y) < 64)) continue;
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
      target.s = (target.s || 1) * (rnd() < 0.5 ? 0.55 : 1.65);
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
