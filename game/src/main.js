// Twin Postcards — spot the difference.
// Six hand-painted postcards, each copied with a few quiet lies. Click a
// difference in either picture to ring it on both. Hints cost score, wrong
// taps cost time, and the counter always says how many are still hiding.
import { LEVELS, makeLevel } from './scenes.js';
import { drawPicture } from './render.js';
import { sound } from './audio.js';

const $ = id => document.getElementById(id);
const cvL = $('cv-left'), cvR = $('cv-right');
const ctxL = cvL.getContext('2d'), ctxR = cvR.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);

const state = {
  level: 0, data: null, found: 0, score: 0, mistakes: 0, hints: 3,
  startedAt: 0, elapsed: 0, playing: false, hintMark: null, wrong: null,
  done: new Set(), best: JSON.parse(localStorage.getItem('twin-postcards-best') || '{}'),
};

const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function markers(side) {
  const out = state.data.diffs.filter(d => d.found)
    .map(d => ({ x: side === 'L' ? d.x : d.x2, y: side === 'L' ? d.y : d.y2 }));
  if (state.hintMark && side === 'R') out.push({ ...state.hintMark, hint: true });
  return out;
}

function draw() {
  drawPicture(ctxL, state.data.def.bg, state.data.original, markers('L'),
    { wrong: state.wrong && state.wrong.side === 'L' ? state.wrong : null });
  drawPicture(ctxR, state.data.def.bg, state.data.copy, markers('R'),
    { wrong: state.wrong && state.wrong.side === 'R' ? state.wrong : null });
}

function hud() {
  const total = state.data.diffs.length;
  $('hud-level').textContent = `${state.level + 1} · ${state.data.def.name}`;
  $('hud-tagline').textContent = state.data.def.tag;
  $('hud-remain').textContent = total - state.found;
  $('hud-total').textContent = ` / ${total} differences`;
  $('hud-score').textContent = state.score;
  $('hud-mistakes').textContent = `${state.mistakes} wrong tap${state.mistakes === 1 ? '' : 's'}`;
  $('hint-count').textContent = `×${state.hints}`;
  $('btn-hint').disabled = state.hints <= 0 || !state.playing;
  const best = state.best[state.level];
  $('hud-best').textContent = best ? `best ${fmt(best)}` : 'best —';
  $('remain-pips').innerHTML = state.data.diffs
    .map(d => `<span class="pip${d.found ? ' found' : ''}"></span>`).join('');
  $('level-dots').innerHTML = LEVELS.map((l, i) =>
    `<button type="button" class="dot${i === state.level ? ' active' : ''}${state.done.has(i) ? ' done' : ''}" data-level="${i}" title="${l.name}">${i + 1}</button>`).join('');
  for (const b of $('level-dots').children)
    b.onclick = () => { sound.flip(); startLevel(Number(b.dataset.level)); };
}

function say(text) { $('message').textContent = text; }

function startLevel(index) {
  state.level = (index + LEVELS.length) % LEVELS.length;
  state.data = makeLevel(state.level, seed);
  state.found = 0; state.mistakes = 0; state.hints = 3;
  state.hintMark = null; state.wrong = null;
  state.elapsed = 0; state.startedAt = performance.now(); state.playing = true;
  $('overlay').hidden = true;
  say(`Postcard ${state.level + 1} of ${LEVELS.length}: ${state.data.diffs.length} differences are hiding. Click one in either picture.`);
  hud(); draw();
}

const PRAISE = ['Sharp eyes!', 'There it is!', 'The copy blushes.', 'Caught it!', 'One lie down.', 'Postmark of truth!'];

function tap(side, px, py) {
  if (!state.playing) return;
  const hit = state.data.diffs.find(d => !d.found &&
    Math.hypot((side === 'L' ? d.x : d.x2) - px, (side === 'L' ? d.y : d.y2) - py) < 42);
  if (hit) {
    hit.found = true; state.found++;
    state.hintMark = null;
    const gained = Math.max(60, 160 - state.mistakes * 10);
    state.score += gained;
    sound.found(state.found);
    const left = state.data.diffs.length - state.found;
    say(left ? `${PRAISE[state.found % PRAISE.length]} +${gained} — ${left} still hiding.` : 'That was the last one!');
    hud(); draw();
    if (!left) finish();
  } else {
    state.mistakes++;
    state.score = Math.max(0, state.score - 25);
    state.elapsed += 5;
    state.wrong = { side, x: px, y: py, t: 0 };
    sound.wrong();
    say('Nope — that part is honest. −25 points, +5 seconds.');
    hud(); draw();
    const t0 = performance.now();
    const anim = () => {
      if (!state.wrong) return;
      state.wrong.t = (performance.now() - t0) / 1000;
      draw();
      if (state.wrong.t < 0.55) requestAnimationFrame(anim);
      else { state.wrong = null; draw(); }
    };
    requestAnimationFrame(anim);
  }
}

function finish() {
  state.playing = false;
  state.done.add(state.level);
  const secs = state.elapsed + (performance.now() - state.startedAt) / 1000;
  const prev = state.best[state.level];
  if (!prev || secs < prev) {
    state.best[state.level] = Math.round(secs);
    localStorage.setItem('twin-postcards-best', JSON.stringify(state.best));
  }
  const bonus = Math.max(0, 600 - Math.floor(secs) * 3 - state.mistakes * 40);
  state.score += bonus;
  sound.win();
  const stars = state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  $('overlay-title').textContent = `${state.data.def.name} solved!`;
  $('overlay-body').textContent =
    `All ${state.data.diffs.length} differences found in ${fmt(secs)} with ${state.mistakes} wrong taps. Time bonus +${bonus}. Score ${state.score}.`;
  $('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('btn-overlay-next').textContent =
    state.level === LEVELS.length - 1 ? 'Back to the first postcard ↺' : 'Next postcard →';
  $('overlay').hidden = false;
  $('hud-time').textContent = fmt(secs);
  hud(); draw();
}

function canvasTap(cv, side) {
  cv.addEventListener('click', ev => {
    const r = cv.getBoundingClientRect();
    tap(side, (ev.clientX - r.left) * 560 / r.width, (ev.clientY - r.top) * 420 / r.height);
  });
}
canvasTap(cvL, 'L');
canvasTap(cvR, 'R');

$('btn-hint').onclick = () => {
  if (!state.playing || state.hints <= 0) return;
  const left = state.data.diffs.filter(d => !d.found);
  if (!left.length) return;
  const d = left[Math.floor(Math.random() * left.length)];
  state.hints--;
  state.score = Math.max(0, state.score - 75);
  state.hintMark = { x: d.x2, y: d.y2 };
  sound.hint();
  say('A dashed ring on the copy marks the neighbourhood. −75 points.');
  hud(); draw();
};
$('btn-next').onclick = () => { sound.flip(); startLevel(state.level + 1); };
$('btn-prev').onclick = () => { sound.flip(); startLevel(state.level - 1); };
$('btn-overlay-next').onclick = () => { sound.flip(); startLevel(state.level + 1); };
$('btn-restart').onclick = () => { sound.flip(); state.score = 0; startLevel(state.level); };
$('btn-sound').onclick = ev => { ev.target.textContent = sound.toggle() ? '✕' : '♪'; };
addEventListener('keydown', ev => {
  if (ev.key === 'h' || ev.key === 'H') $('btn-hint').click();
  if (ev.key === 'ArrowRight') $('btn-next').click();
  if (ev.key === 'ArrowLeft') $('btn-prev').click();
});

setInterval(() => {
  if (!state.playing) return;
  $('hud-time').textContent = fmt(state.elapsed + (performance.now() - state.startedAt) / 1000);
}, 250);

// Screenshot presets (?shot=cover|garden|hint|done): real game state at four
// different moments of a hunt — mid-hunt on the densest postcard, a sunny
// scene nearly cleared, one lie left with a hint ring burning, and the
// delivered card after a clean finish. Several differences stay unfound in
// the first three, as the bounty asks the screenshots to show.
const SHOTS = {
  cover:  { level: 5, found: 5, secs: 167, score: 695,  mistakes: 1, hints: 3,
            say: 'Sharp eyes! +150 — 6 still hiding in the bakery window.' },
  garden: { level: 1, found: 6, secs: 118, score: 875,  mistakes: 0, hints: 2,
            say: 'The copy blushes. +150 — only 2 still hiding.' },
  hint:   { level: 2, found: 8, secs: 201, score: 1125, mistakes: 2, hints: 1, hint: true,
            say: 'One lie left — a dashed ring on the copy marks the neighbourhood. −75 points.' },
  done:   { level: 4, found: 10, secs: 132, score: 1500, mistakes: 0, hints: 3, finish: true,
            say: 'That was the last one!' },
};
const shot = params.get('shot');
if (shot && SHOTS[shot]) {
  const p = SHOTS[shot];
  startLevel(p.level);
  state.data.diffs.slice(0, p.found).forEach(d => { d.found = true; });
  state.found = p.found;
  state.score = p.score;
  state.mistakes = p.mistakes;
  state.hints = p.hints;
  state.elapsed = p.secs;
  state.startedAt = performance.now();
  $('hud-time').textContent = fmt(p.secs);
  if (p.hint) {
    const d = state.data.diffs.find(x => !x.found);
    if (d) state.hintMark = { x: d.x2, y: d.y2 };
  }
  say(p.say);
  if (p.finish) {
    for (let i = 0; i < p.level; i++) state.done.add(i);
    finish();
  } else {
    hud(); draw();
  }
} else {
  startLevel(0);
}
