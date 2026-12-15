// Twin Postcards — spot the difference.
// Eight hand-painted postcards, 85 quiet lies, three ways to hunt them:
// Classic (wrong taps cost points and time), Blitz (a countdown that wrong
// taps and hints eat into), and Zen (no time penalties at all). Click a
// difference in either picture to ring it on both. Consecutive finds build
// a streak bonus, the 2x magnifier lens follows your mouse, hints cost
// score, and the counter always says how many are still hiding.
import { LEVELS, makeLevel } from './scenes.js';
import { drawPicture } from './render.js';
import { sound } from './audio.js';

const $ = id => document.getElementById(id);
const cvL = $('cv-left'), cvR = $('cv-right');
const ctxL = cvL.getContext('2d'), ctxR = cvR.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);

const MODES = {
  classic: { label: 'Classic', timeLabel: 'Time' },
  blitz: { label: '⚡ Blitz', timeLabel: '⚡ Left' },
  zen: { label: 'Zen', timeLabel: 'Zen time' },
};
const blitzLimit = diffs => 45 + diffs * 9;

const state = {
  level: 0, data: null, found: 0, score: 0, mistakes: 0, hints: 3,
  mode: 'classic', streak: 0, bestStreak: 0, lens: false,
  startedAt: 0, elapsed: 0, playing: false, hintMark: null, wrong: null,
  done: new Set(), best: JSON.parse(localStorage.getItem('twin-postcards-best') || '{}'),
};

const fmt = s => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
const secsNow = () => state.elapsed + (state.playing ? (performance.now() - state.startedAt) / 1000 : 0);
const timeLeft = () => blitzLimit(state.data.diffs.length) - secsNow();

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
  $('hud-time-label').textContent = MODES[state.mode].timeLabel;
  const streakEl = $('hud-streak');
  streakEl.hidden = state.streak < 2;
  streakEl.textContent = `STREAK ×${state.streak}`;
  for (const b of document.querySelectorAll('.mode-pill'))
    b.classList.toggle('active', b.dataset.mode === state.mode);
  $('btn-lens').setAttribute('aria-pressed', String(state.lens));
  const best = state.best[state.level];
  $('hud-best').textContent = state.mode === 'zen' ? 'no penalties'
    : state.mode === 'blitz' ? `of ${fmt(blitzLimit(total))}`
    : best ? `best ${fmt(best)}` : 'best —';
  $('remain-pips').innerHTML = state.data.diffs
    .map(d => `<span class="pip${d.found ? ' found' : ''}"></span>`).join('');
  $('level-dots').innerHTML = LEVELS.map((l, i) =>
    `<button type="button" class="dot${i === state.level ? ' active' : ''}${state.done.has(i) ? ' done' : ''}" data-level="${i}" title="${l.name}">${i + 1}</button>`).join('');
  for (const b of $('level-dots').children)
    b.onclick = () => { sound.flip(); startLevel(Number(b.dataset.level)); };
  tickClock();
}

function tickClock() {
  if (!state.data) return;
  const el = $('hud-time');
  if (state.mode === 'blitz') {
    el.textContent = fmt(timeLeft());
    el.classList.toggle('danger', state.playing && timeLeft() < 30);
  } else {
    el.textContent = fmt(secsNow());
    el.classList.remove('danger');
  }
}

function say(text) { $('message').textContent = text; }

function startLevel(index) {
  state.level = (index + LEVELS.length) % LEVELS.length;
  state.data = makeLevel(state.level, seed);
  state.found = 0; state.mistakes = 0; state.hints = 3; state.streak = 0;
  state.hintMark = null; state.wrong = null;
  state.elapsed = 0; state.startedAt = performance.now(); state.playing = true;
  $('overlay').hidden = true;
  const modeNote = state.mode === 'blitz'
    ? `Blitz: clear it in ${fmt(blitzLimit(state.data.diffs.length))}!`
    : state.mode === 'zen' ? 'Zen: breathe, no time penalties.'
    : 'Click one in either picture.';
  say(`Postcard ${state.level + 1} of ${LEVELS.length} · ${MODES[state.mode].label}: ${state.data.diffs.length} differences are hiding. ${modeNote}`);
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
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const streakBonus = Math.min(150, Math.max(0, state.streak - 1) * 25);
    const gained = Math.max(60, 160 - state.mistakes * 10) + streakBonus;
    state.score += gained;
    sound.found(state.found);
    const left = state.data.diffs.length - state.found;
    say(left
      ? `${PRAISE[state.found % PRAISE.length]} +${gained}${streakBonus ? ` (streak ×${state.streak} bonus +${streakBonus})` : ''} — ${left} still hiding.`
      : 'That was the last one!');
    hud(); draw();
    if (!left) finish();
  } else {
    state.mistakes++;
    state.streak = 0;
    if (state.mode !== 'zen') {
      state.score = Math.max(0, state.score - 25);
      state.elapsed += 5;
    }
    state.wrong = { side, x: px, y: py, t: 0 };
    sound.wrong();
    say(state.mode === 'zen'
      ? 'Nope — that part is honest. Zen forgives; streak resets.'
      : state.mode === 'blitz'
        ? 'Nope — that part is honest. −25 points, −5 seconds of Blitz time!'
        : 'Nope — that part is honest. −25 points, +5 seconds.');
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

function overlayMap() {
  $('overlay-map').innerHTML = LEVELS.map((l, i) =>
    `<div class="map-chip${state.done.has(i) ? ' done' : ''}${i === state.level ? ' now' : ''}"><b>${state.done.has(i) ? '✓' : i + 1}</b>${l.name}</div>`).join('');
}

function finish() {
  state.playing = false;
  state.done.add(state.level);
  const secs = secsNow();
  const prev = state.best[state.level];
  if (state.mode !== 'zen' && (!prev || secs < prev)) {
    state.best[state.level] = Math.round(secs);
    localStorage.setItem('twin-postcards-best', JSON.stringify(state.best));
  }
  const bonus = state.mode === 'blitz'
    ? Math.max(0, Math.floor(timeLeft())) * 5
    : state.mode === 'zen' ? 0
    : Math.max(0, 600 - Math.floor(secs) * 3 - state.mistakes * 40);
  state.score += bonus;
  sound.win();
  const stars = state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  $('overlay-title').textContent = `${state.data.def.name} solved!`;
  $('overlay-body').textContent =
    `All ${state.data.diffs.length} differences found in ${fmt(secs)} (${MODES[state.mode].label}) with ${state.mistakes} wrong taps, best streak ×${state.bestStreak}. ${bonus ? `Bonus +${bonus}. ` : ''}Score ${state.score}. ${state.done.size} of ${LEVELS.length} postcards delivered.`;
  $('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  overlayMap();
  $('btn-overlay-next').textContent =
    state.level === LEVELS.length - 1 ? 'Back to the first postcard ↺' : 'Next postcard →';
  $('overlay').hidden = false;
  hud(); draw();
}

function blitzTimeout() {
  state.playing = false;
  state.streak = 0;
  sound.wrong();
  $('overlay-title').textContent = '⚡ Blitz time up!';
  $('overlay-body').textContent =
    `${state.data.diffs.length - state.found} differences were still hiding in ${state.data.def.name}. Score ${state.score}. Try the same postcard again — or flip to Zen and breathe.`;
  $('overlay-stars').textContent = '☆☆☆';
  overlayMap();
  $('btn-overlay-next').textContent = 'Retry this postcard ↺';
  $('btn-overlay-next').dataset.retry = '1';
  $('overlay').hidden = false;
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

// Magnifier lens: a 2x circular window that follows the mouse over either
// panel, redrawing the picture region under the cursor at double size.
const lensEl = $('lens');
const lensCtx = $('lens-canvas').getContext('2d');
function moveLens(cv, clientX, clientY) {
  if (!state.lens) return;
  const r = cv.getBoundingClientRect();
  const px = (clientX - r.left) * 560 / r.width;
  const py = (clientY - r.top) * 420 / r.height;
  const half = 42; // picture units shown across the 168px lens = 2x zoom
  lensCtx.fillStyle = '#dceef5';
  lensCtx.fillRect(0, 0, 168, 168);
  lensCtx.drawImage(cv, px - half, py - half, half * 2, half * 2, 0, 0, 168, 168);
  lensCtx.strokeStyle = 'rgba(233,79,100,.8)';
  lensCtx.lineWidth = 2;
  lensCtx.beginPath(); lensCtx.arc(84, 84, 10, 0, 7); lensCtx.stroke();
  lensEl.style.left = `${clientX - 84}px`;
  lensEl.style.top = `${clientY - 84}px`;
  lensEl.hidden = false;
}
for (const cv of [cvL, cvR]) {
  cv.addEventListener('mousemove', ev => moveLens(cv, ev.clientX, ev.clientY));
  cv.addEventListener('mouseleave', () => { lensEl.hidden = true; });
}
function toggleLens() {
  state.lens = !state.lens;
  if (!state.lens) lensEl.hidden = true;
  say(state.lens
    ? 'Magnifier on: the 2× lens follows your mouse over either postcard.'
    : 'Magnifier off.');
  hud();
}
$('btn-lens').onclick = toggleLens;

for (const b of document.querySelectorAll('.mode-pill')) {
  b.onclick = () => {
    if (state.mode === b.dataset.mode) return;
    state.mode = b.dataset.mode;
    sound.flip();
    startLevel(state.level);
  };
}

$('btn-hint').onclick = () => {
  if (!state.playing || state.hints <= 0) return;
  const left = state.data.diffs.filter(d => !d.found);
  if (!left.length) return;
  const d = left[Math.floor(Math.random() * left.length)];
  state.hints--;
  state.streak = 0;
  if (state.mode !== 'zen') state.score = Math.max(0, state.score - 75);
  if (state.mode === 'blitz') state.elapsed += 5;
  state.hintMark = { x: d.x2, y: d.y2 };
  sound.hint();
  say(state.mode === 'zen'
    ? 'A dashed ring on the copy marks the neighbourhood. Zen hint, no charge.'
    : 'A dashed ring on the copy marks the neighbourhood. −75 points.');
  hud(); draw();
};
$('btn-next').onclick = () => { sound.flip(); startLevel(state.level + 1); };
$('btn-prev').onclick = () => { sound.flip(); startLevel(state.level - 1); };
$('btn-overlay-next').onclick = ev => {
  sound.flip();
  const retry = ev.target.dataset.retry === '1';
  delete ev.target.dataset.retry;
  startLevel(retry ? state.level : state.level + 1);
};
$('btn-restart').onclick = () => { sound.flip(); state.score = 0; state.bestStreak = 0; startLevel(state.level); };
$('btn-sound').onclick = ev => { ev.target.textContent = sound.toggle() ? '✕' : '♪'; };
addEventListener('keydown', ev => {
  if (ev.key === 'h' || ev.key === 'H') $('btn-hint').click();
  if (ev.key === 'm' || ev.key === 'M') toggleLens();
  if (ev.key === 'ArrowRight') $('btn-next').click();
  if (ev.key === 'ArrowLeft') $('btn-prev').click();
});

setInterval(() => {
  if (!state.playing) return;
  if (state.mode === 'blitz' && timeLeft() <= 0) { blitzTimeout(); return; }
  tickClock();
}, 250);

// Screenshot presets (?shot=cover|reef|blitz|done): real game state at four
// different moments — a streaking mid-hunt on the densest postcard, the new
// coral reef, a Blitz countdown with the 2x lens burning over the copy, and
// the final alpine card delivered with the full 8-postcard map. Several
// differences stay unfound in the first three, as the bounty asks.
const SHOTS = {
  cover: { level: 5, found: 6, secs: 143, score: 1185, mistakes: 1, hints: 3, streak: 5,
           say: 'Sharp eyes! +260 (streak ×5 bonus +100) — 6 still hiding in the bakery window.' },
  reef:  { level: 6, found: 5, secs: 97, score: 940, mistakes: 0, hints: 2, streak: 3,
           say: 'The copy blushes. +210 (streak ×3 bonus +50) — 7 still hiding in the reef.' },
  blitz: { level: 2, found: 6, secs: 112, score: 1020, mistakes: 2, hints: 2, streak: 4,
           mode: 'blitz', lens: true,
           say: '⚡ Blitz! +235 (streak ×4 bonus +75) — 4 still hiding, lens on the copy.' },
  done:  { level: 7, found: 13, secs: 188, score: 2100, mistakes: 0, hints: 3, streak: 13, finish: true,
           say: 'That was the last one!' },
};
const shot = params.get('shot');
if (shot && SHOTS[shot]) {
  const p = SHOTS[shot];
  if (p.mode) state.mode = p.mode;
  startLevel(p.level);
  state.data.diffs.slice(0, p.found).forEach(d => { d.found = true; });
  state.found = p.found;
  state.score = p.score;
  state.mistakes = p.mistakes;
  state.hints = p.hints;
  state.streak = p.streak || 0;
  state.bestStreak = p.streak || 0;
  state.elapsed = p.secs;
  state.startedAt = performance.now();
  say(p.say);
  if (p.lens) {
    state.lens = true;
    hud(); draw();
    const r = cvR.getBoundingClientRect();
    // Park the lens over the busy stall row, fully inside the copy panel.
    moveLens(cvR, r.left + 0.66 * r.width, r.top + 0.58 * r.height);
  } else if (p.finish) {
    for (let i = 0; i < p.level; i++) state.done.add(i);
    finish();
  } else {
    hud(); draw();
  }
} else {
  startLevel(0);
}
