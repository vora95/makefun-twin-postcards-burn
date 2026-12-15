// Tiny WebAudio postcard sounds — no files, no network.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const a = ac(), t = a.currentTime + at;
  const osc = a.createOscillator(), g = a.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

export const sound = {
  get muted() { return muted; },
  toggle() { muted = !muted; return muted; },
  found(n) { if (!muted) { tone(660 + n * 60, 0, 0.16, 'triangle'); tone(990 + n * 60, 0.07, 0.2, 'triangle'); } },
  wrong() { if (!muted) tone(150, 0, 0.18, 'sawtooth', 0.05); },
  hint() { if (!muted) { tone(1180, 0, 0.12, 'sine', 0.08); tone(1560, 0.09, 0.16, 'sine', 0.08); } },
  win() { if (!muted) [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.32, 'triangle')); },
  flip() { if (!muted) tone(440, 0, 0.08, 'triangle', 0.06); },
};
