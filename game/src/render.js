// Twin Postcards — painting. Backdrops are soft gradients with a horizon;
// objects are chunky storybook shapes with ink outlines so a recolour, a
// shift or a missing piece reads clearly at screenshot size.

const INK = 'rgba(43,33,24,.55)';

function grad(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  for (const [at, c] of stops) g.addColorStop(at, c);
  return g;
}

// Deterministic paper-grain speckle + distant silhouettes + light rays, so
// every backdrop has texture and depth behind the clickable objects.
function speckle(ctx, color, n, seed, yMax = 420) {
  let a = seed >>> 0;
  const rnd = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.arc(rnd() * 560, rnd() * yMax, 0.8 + rnd() * 1.9, 0, 7);
    ctx.fill();
  }
}
function rays(ctx, x, y, color, n = 6, spread = 1.9) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const a = -spread / 2 + (i / (n - 1)) * spread;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.sin(a - 0.07) * 520, y + Math.cos(a - 0.07) * 520);
    ctx.lineTo(x + Math.sin(a + 0.07) * 520, y + Math.cos(a + 0.07) * 520);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function hills(ctx, color, base, amp, seed) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(0, 420);
  for (let x = 0; x <= 560; x += 40)
    ctx.lineTo(x, base - Math.abs(Math.sin(x / 90 + seed)) * amp - Math.sin(x / 37 + seed * 2) * amp * 0.3);
  ctx.lineTo(560, 420); ctx.closePath(); ctx.fill();
}

const BACKDROPS = {
  harbor(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#2c3a5e'], [0.55, '#7a5a7e'], [0.72, '#e08a5a'], [0.73, '#2e6b7a'], [1, '#1d4e5e']]);
    ctx.fillRect(0, 0, 560, 420);
    hills(ctx, 'rgba(38,44,74,.55)', 278, 52, 1.7);
    rays(ctx, 478, 62, 'rgba(247,227,161,.10)', 5, 1.5);
    speckle(ctx, 'rgba(255,233,184,.5)', 130, 11, 280);
    ctx.fillStyle = 'rgba(255,214,150,.35)';
    ctx.beginPath(); ctx.ellipse(280, 316, 300, 14, 0, 0, 7); ctx.fill();
    speckle(ctx, 'rgba(168,221,240,.45)', 90, 12);
    ctx.fillStyle = '#3a2c3f'; ctx.fillRect(0, 272, 560, 14);
  },
  garden(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#a8ddf0'], [0.6, '#dff3d8'], [0.62, '#8fce7a'], [1, '#5da653']]);
    ctx.fillRect(0, 0, 560, 420);
    hills(ctx, 'rgba(87,167,115,.5)', 268, 46, 0.6);
    rays(ctx, 70, 64, 'rgba(242,193,78,.14)', 6, 1.8);
    speckle(ctx, 'rgba(255,255,255,.55)', 110, 21, 260);
    speckle(ctx, 'rgba(46,107,79,.4)', 130, 22);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.beginPath(); ctx.ellipse(280, 356, 210, 34, 0, 0, 7); ctx.fill();
  },
  market(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#241f3d'], [0.7, '#4a3358'], [0.72, '#6b4a3a'], [1, '#4c3428']]);
    ctx.fillRect(0, 0, 560, 420);
    hills(ctx, 'rgba(20,16,40,.6)', 286, 58, 2.9);
    speckle(ctx, 'rgba(242,212,146,.5)', 140, 31, 300);
    ctx.fillStyle = 'rgba(242,193,78,.14)';
    ctx.beginPath(); ctx.ellipse(280, 330, 300, 60, 0, 0, 7); ctx.fill();
    speckle(ctx, 'rgba(255,220,160,.35)', 80, 32);
  },
  space(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#141433'], [0.7, '#2c2350'], [1, '#3d2b63']]);
    ctx.fillRect(0, 0, 560, 420);
    ctx.fillStyle = 'rgba(155,123,196,.22)';
    ctx.beginPath(); ctx.ellipse(150, 330, 190, 70, -0.4, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(90,167,199,.18)';
    ctx.beginPath(); ctx.ellipse(440, 150, 170, 60, 0.5, 0, 7); ctx.fill();
    speckle(ctx, 'rgba(223,233,255,.65)', 220, 41);
    speckle(ctx, 'rgba(229,99,153,.4)', 60, 42);
  },
  forest(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#bfe6f2'], [0.55, '#e6f3cf'], [0.58, '#7ab86a'], [1, '#4c8a4a']]);
    ctx.fillRect(0, 0, 560, 420);
    hills(ctx, 'rgba(62,125,68,.5)', 262, 54, 4.2);
    rays(ctx, 492, 62, 'rgba(242,193,78,.13)', 6, 1.7);
    speckle(ctx, 'rgba(255,255,255,.5)', 100, 51, 250);
    speckle(ctx, 'rgba(37,107,90,.4)', 140, 52);
    ctx.fillStyle = 'rgba(255,240,200,.55)';
    ctx.beginPath(); ctx.ellipse(288, 366, 170, 30, 0, 0, 7); ctx.fill();
  },
  bakery(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#f7dfba'], [0.8, '#f3cf9e'], [1, '#e0b47e']]);
    ctx.fillRect(0, 0, 560, 420);
    // warm window glow + paper grain stripes, so the cover scene feels lit
    const glow = ctx.createRadialGradient(280, 190, 40, 280, 190, 340);
    glow.addColorStop(0, 'rgba(255,236,180,.75)');
    glow.addColorStop(0.55, 'rgba(255,205,130,.28)');
    glow.addColorStop(1, 'rgba(255,205,130,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 560, 420);
    ctx.fillStyle = 'rgba(138,90,59,.18)';
    for (let x = 0; x < 560; x += 56) ctx.fillRect(x, 0, 3, 420);
    ctx.fillStyle = 'rgba(255,248,231,.35)';
    ctx.beginPath(); ctx.ellipse(280, 398, 250, 16, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#8a5a3b'; ctx.fillRect(0, 392, 560, 28);
    speckle(ctx, 'rgba(138,90,59,.35)', 160, 61);
    ctx.fillStyle = 'rgba(255,220,160,.5)';
    ctx.beginPath(); ctx.ellipse(280, 396, 230, 7, 0, 0, 7); ctx.fill();
  },
  reef(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#7fd4e8'], [0.45, '#2e86ab'], [0.8, '#1d5e7a'], [0.86, '#e8d8a8'], [1, '#d9c48a']]);
    ctx.fillRect(0, 0, 560, 420);
    rays(ctx, 280, -30, 'rgba(255,255,220,.20)', 7, 2.0);
    hills(ctx, 'rgba(23,78,99,.55)', 372, 66, 5.1);
    speckle(ctx, 'rgba(223,246,255,.6)', 190, 71);
    speckle(ctx, 'rgba(255,255,255,.35)', 70, 72, 200);
    ctx.fillStyle = 'rgba(255,248,220,.4)';
    ctx.beginPath(); ctx.ellipse(280, 402, 290, 20, 0, 0, 7); ctx.fill();
  },
  alpine(ctx) {
    ctx.fillStyle = grad(ctx, [[0, '#a8ddf0'], [0.5, '#e3f2f8'], [0.62, '#ffffff'], [1, '#dfeef5']]);
    ctx.fillRect(0, 0, 560, 420);
    // distant snow peaks
    for (const [px, pw, ph] of [[70, 230, 190], [270, 280, 230], [470, 240, 180]]) {
      ctx.fillStyle = '#7a9ab5';
      ctx.beginPath();
      ctx.moveTo(px - pw / 2, 272); ctx.lineTo(px, 272 - ph); ctx.lineTo(px + pw / 2, 272);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(px - pw * 0.17, 272 - ph * 0.68); ctx.lineTo(px, 272 - ph);
      ctx.lineTo(px + pw * 0.17, 272 - ph * 0.68);
      ctx.lineTo(px + pw * 0.06, 272 - ph * 0.6); ctx.lineTo(px, 272 - ph * 0.68);
      ctx.lineTo(px - pw * 0.07, 272 - ph * 0.58);
      ctx.closePath(); ctx.fill();
    }
    // gondola cable
    ctx.strokeStyle = 'rgba(43,33,24,.55)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, 132);
    ctx.quadraticCurveTo(280, 196, 560, 128); ctx.stroke();
    hills(ctx, 'rgba(168,221,240,.65)', 330, 40, 6.3);
    speckle(ctx, 'rgba(255,255,255,.8)', 170, 81);
    speckle(ctx, 'rgba(122,154,181,.35)', 90, 82);
  },
};

function shape(ctx, o) {
  const { x, y, s = 1, c, c2 } = o;
  ctx.save();
  ctx.translate(x, y);
  // Fixed-size storybook shapes still honour s, so a resize lie always shows.
  if (['stall', 'lighthouse', 'lamp', 'table', 'campfire', 'ufo', 'rocket', 'gondola'].includes(o.t))
    ctx.scale(s, s);
  ctx.shadowColor = 'rgba(43,33,24,.35)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 4;
  ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.fillStyle = c;
  const circle = (cx, cy, r, fill) => {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke();
  };
  const tri = (x1, y1, x2, y2, x3, y3, fill) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke();
  };
  const rect = (rx, ry, w, h, fill) => {
    ctx.beginPath(); ctx.rect(rx, ry, w, h);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke();
  };
  switch (o.t) {
    case 'star': {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? s * 0.45 : s, a = -Math.PI / 2 + i * Math.PI / 5;
        ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke(); break;
    }
    case 'moon':
      circle(0, 0, s, c);
      ctx.fillStyle = 'rgba(0,0,0,.13)';
      ctx.beginPath(); ctx.arc(-s * 0.3, -s * 0.2, s * 0.18, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.25, s * 0.3, s * 0.13, 0, 7); ctx.fill();
      break;
    case 'sun': {
      ctx.strokeStyle = c; ctx.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * s * 1.15, Math.sin(a) * s * 1.15);
        ctx.lineTo(Math.cos(a) * s * 1.5, Math.sin(a) * s * 1.5);
        ctx.stroke();
      }
      ctx.strokeStyle = INK; ctx.lineWidth = 2;
      circle(0, 0, s, c); break;
    }
    case 'cloud':
      ctx.beginPath();
      ctx.ellipse(0, 0, s, s * 0.42, 0, 0, 7);
      ctx.ellipse(-s * 0.45, s * 0.12, s * 0.55, s * 0.34, 0, 0, 7);
      ctx.ellipse(s * 0.45, s * 0.1, s * 0.6, s * 0.36, 0, 0, 7);
      ctx.fill(); break;
    case 'wave':
      ctx.strokeStyle = c; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-s * 0.5, 0, s * 0.5, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(s * 0.5, 0, s * 0.5, Math.PI, 0); ctx.stroke();
      break;
    case 'lantern':
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -s - 14); ctx.lineTo(0, -s); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.78, s, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.38, s, 0, 0, 7); ctx.stroke();
      rect(-s * 0.4, -s - 4, s * 0.8, 5, '#5d3a24');
      ctx.beginPath(); ctx.moveTo(0, s); ctx.lineTo(0, s + 8); ctx.stroke();
      break;
    case 'lamp':
      rect(-2, -6, 4, 34, '#3a2c1e');
      circle(0, -14, 10, c);
      ctx.fillStyle = 'rgba(242,193,78,.3)';
      ctx.beginPath(); ctx.arc(0, -14, 19, 0, 7); ctx.fill();
      break;
    case 'flag':
      tri(-s * 0.7, -s * 0.6, s * 0.7, -s * 0.6, 0, s * 0.9, c);
      break;
    case 'boat':
      ctx.scale(s, s);
      tri(0, -34, 0, -4, 24, -4, c2);
      tri(-3, -28, -3, -4, -19, -4, '#ffffff');
      rect(-2, -38, 4, 36, '#5d3a24');
      ctx.beginPath();
      ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(20, 15); ctx.lineTo(-20, 15); ctx.closePath();
      ctx.fillStyle = c; ctx.fill(); ctx.stroke();
      break;
    case 'lighthouse':
      rect(-13, -58, 26, 96, c);
      rect(-13, -40, 26, 15, c2); rect(-13, -10, 26, 15, c2);
      tri(-17, -58, 17, -58, 0, -80, c2);
      circle(0, -52, 7, '#f2c14e');
      rect(-6, 16, 12, 22, '#5d3a24');
      break;
    case 'house':
      ctx.scale(s, s);
      rect(-30, -6, 60, 44, c);
      tri(-38, -6, 38, -6, 0, -40, c2);
      rect(-8, 12, 16, 26, '#3a2c1e');
      rect(-24, 4, 13, 13, '#f7e3a1'); rect(12, 4, 13, 13, '#f7e3a1');
      break;
    case 'tree':
      ctx.scale(s, s);
      rect(-6, 6, 12, 42, c2);
      circle(0, -26, 36, c); circle(-28, -4, 24, c); circle(28, -4, 24, c);
      for (const [fx, fy] of [[-16, -34], [14, -44], [4, -14], [-30, -12], [26, -20]])
        circle(fx, fy, 5, '#e94f64');
      break;
    case 'pine':
      ctx.scale(s, s);
      rect(-5, 22, 10, 22, '#6b4226');
      tri(-30, 26, 30, 26, 0, -14, c);
      tri(-24, 2, 24, 2, 0, -36, c);
      tri(-17, -20, 17, -20, 0, -54, c);
      break;
    case 'flower':
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5 - Math.PI / 2;
        circle(Math.cos(a) * s * 0.62, Math.sin(a) * s * 0.62, s * 0.55, c);
      }
      circle(0, 0, s * 0.42, '#f7e3a1');
      break;
    case 'butterfly':
      ctx.beginPath(); ctx.ellipse(-s * 0.62, -s * 0.3, s * 0.62, s * 0.45, -0.6, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(s * 0.62, -s * 0.3, s * 0.62, s * 0.45, 0.6, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-s * 0.5, s * 0.42, s * 0.48, s * 0.36, 0.5, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(s * 0.5, s * 0.42, s * 0.48, s * 0.36, -0.5, 0, 7); ctx.fill(); ctx.stroke();
      rect(-2.5, -s * 0.8, 5, s * 1.6, '#3a2c1e');
      break;
    case 'bird':
      ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.66, 0, 0, 7); ctx.fill(); ctx.stroke();
      circle(s * 0.85, -s * 0.55, s * 0.5, c);
      tri(s * 1.25, -s * 0.55, s * 1.75, -s * 0.35, s * 1.25, -s * 0.2, '#e9a13b');
      circle(s * 0.95, -s * 0.65, 2.4, '#2b2118');
      ctx.beginPath(); ctx.ellipse(-s * 0.15, 0, s * 0.55, s * 0.34, -0.4, 0, 7);
      ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); ctx.stroke();
      tri(-s * 0.9, 0, -s * 1.6, -s * 0.5, -s * 1.5, s * 0.35, c);
      break;
    case 'mushroom':
      rect(-s * 0.32, 0, s * 0.64, s * 0.95, '#f6ead2');
      ctx.beginPath(); ctx.arc(0, 2, s, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = c; ctx.fill(); ctx.stroke();
      circle(-s * 0.45, -s * 0.42, s * 0.17, '#fff8e7');
      circle(s * 0.3, -s * 0.62, s * 0.14, '#fff8e7');
      circle(s * 0.58, -s * 0.2, s * 0.12, '#fff8e7');
      break;
    case 'balloon':
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.82, s, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-s * 0.3, -s * 0.35, s * 0.2, s * 0.34, -0.4, 0, 7);
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
      tri(-4, s, 4, s, 0, s + 7, c);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, s + 7);
      ctx.quadraticCurveTo(7, s + 22, 0, s + 36); ctx.stroke();
      break;
    case 'table':
      rect(-86, 0, 172, 14, c);
      rect(-86, 0, 172, 14, 'rgba(0,0,0,0)');
      for (let i = 0; i < 6; i++) rect(-86 + i * 29, 0, 14, 14, c2);
      rect(-76, 14, 9, 44, '#8a5a3b'); rect(67, 14, 9, 44, '#8a5a3b');
      break;
    case 'cake':
      ctx.scale(s, s);
      rect(-34, -6, 68, 26, c);
      rect(-26, -26, 52, 21, '#fff8e7');
      rect(-34, -6, 68, 8, c2);
      for (const cx of [-16, 0, 16]) {
        rect(cx - 2, -42, 4, 16, '#5aa7c7');
        circle(cx, -46, 4.5, '#f2c14e');
      }
      break;
    case 'stall':
      rect(-42, -8, 84, 62, '#a9764f');
      rect(-42, 22, 84, 12, c2);
      for (let i = 0; i < 5; i++)
        tri(-48 + i * 20, -8, -28 + i * 20, -8, -38 + i * 20, -34, i % 2 ? '#f6ead2' : c);
      rect(-46, -40, 92, 7, c2);
      for (const gx of [-26, -9, 9, 26]) circle(gx, 8, 8, c);
      break;
    case 'sign':
      ctx.scale(s, s);
      rect(-30, -20, 60, 40, '#3a2c4e');
      ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.strokeRect(-30, -20, 60, 40);
      ctx.fillStyle = c; ctx.font = '700 30px Georgia,serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(o.glyph || '★', 0, 2);
      break;
    case 'crate':
      rect(-s, -s * 0.75, s * 2, s * 1.5, c);
      ctx.beginPath();
      ctx.moveTo(-s, -s * 0.75); ctx.lineTo(s, s * 0.75);
      ctx.moveTo(s, -s * 0.75); ctx.lineTo(-s, s * 0.75);
      ctx.stroke();
      break;
    case 'jar':
      ctx.beginPath();
      ctx.moveTo(-s * 0.62, -s * 0.5); ctx.lineTo(s * 0.62, -s * 0.5);
      ctx.lineTo(s * 0.8, s); ctx.lineTo(-s * 0.8, s); ctx.closePath();
      ctx.fill(); ctx.stroke();
      rect(-s * 0.7, -s * 0.85, s * 1.4, s * 0.36, '#5d3a24');
      circle(0, s * 0.25, s * 0.34, 'rgba(255,248,231,.75)');
      break;
    case 'planet':
      ctx.beginPath(); ctx.ellipse(0, s * 0.28, s * 1.55, s * 0.34, -0.18, 0, 7);
      ctx.strokeStyle = c2; ctx.lineWidth = s * 0.22; ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = INK;
      circle(0, 0, s, c);
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.beginPath(); ctx.ellipse(-s * 0.2, -s * 0.34, s * 0.62, s * 0.2, -0.2, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(s * 0.24, s * 0.4, s * 0.5, s * 0.16, -0.15, 0, 7); ctx.fill();
      break;
    case 'rocket':
      ctx.rotate(0.5);
      ctx.beginPath(); ctx.ellipse(0, 0, 21, 46, 0, 0, 7); ctx.fill(); ctx.stroke();
      tri(-20, 22, -44, 52, -14, 44, c2);
      tri(20, 22, 44, 52, 14, 44, c2);
      circle(0, -14, 11, '#a8ddf0');
      tri(-11, 44, 11, 44, 0, 74, '#f2c14e');
      rect(-21, 26, 42, 9, c2);
      break;
    case 'ufo':
      ctx.beginPath(); ctx.ellipse(0, 8, 58, 19, 0, 0, 7); ctx.fillStyle = c2; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 4, 30, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = c; ctx.fill(); ctx.stroke();
      circle(0, -12, 9, '#f7c8d8');
      for (const lx of [-38, -13, 13, 38]) circle(lx, 14, 5.5, '#f2c14e');
      ctx.fillStyle = 'rgba(242,209,146,.28)';
      tri(-26, 24, 26, 24, 46, 74, 'rgba(242,209,146,.28)');
      break;
    case 'asteroid':
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, r = s * (0.78 + ((i * 37) % 10) / 34);
        ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      circle(-s * 0.3, -s * 0.15, s * 0.2, 'rgba(0,0,0,.2)');
      circle(s * 0.32, s * 0.3, s * 0.15, 'rgba(0,0,0,.2)');
      break;
    case 'satellite':
      rect(-10, -10, 20, 20, '#c9d6f2');
      rect(-s * 2.1, -7, s * 1.5, 14, c);
      rect(s * 0.6, -7, s * 1.5, 14, c);
      circle(0, 0, 5, '#e94f64');
      ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 24); ctx.stroke();
      circle(0, 28, 4, '#f2c14e');
      break;
    case 'comet':
      ctx.strokeStyle = c; ctx.lineCap = 'round';
      for (const [w, dy] of [[7, 0], [4.5, -8], [4.5, 8]]) {
        ctx.lineWidth = w;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-s * 2.4, dy - s * 0.7); ctx.stroke();
      }
      ctx.lineWidth = 2; ctx.strokeStyle = INK;
      circle(0, 0, s * 0.55, '#fff3cf');
      break;
    case 'tent':
      ctx.scale(s, s);
      tri(-72, 44, 72, 44, 0, -52, c);
      tri(-26, 44, 26, 44, 0, -18, '#3a2c1e');
      tri(-72, 44, 0, -52, 0, 44, 'rgba(255,255,255,.18)');
      rect(-3, -66, 6, 16, '#5d3a24');
      tri(3, -66, 30, -58, 3, -50, c2);
      break;
    case 'campfire':
      for (const a of [-0.5, 0, 0.5]) {
        ctx.save(); ctx.rotate(a);
        rect(-5, 8, 10, 34, '#6b4226'); ctx.restore();
      }
      tri(-20, 16, 20, 16, 0, -34, '#e97b2e');
      tri(-12, 16, 12, 16, 0, -20, '#f2c14e');
      tri(-6, 16, 6, 16, 0, -8, '#fff3cf');
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * Math.PI * 2;
        circle(Math.cos(a) * 34, 34 + Math.sin(a) * 9, 8, '#9a8a7a');
      }
      break;
    case 'awning':
      for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo(-280 + i * 56, -34); ctx.lineTo(-224 + i * 56, -34);
        ctx.lineTo(-232 + i * 56, 22); ctx.lineTo(-272 + i * 56, 22);
        ctx.closePath();
        ctx.fillStyle = i % 2 ? c2 : c; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(-252 + i * 56, 22, 20, 0, Math.PI);
        ctx.fill(); ctx.stroke();
      }
      break;
    case 'shelf':
      rect(-252, 0, 504, 11, c);
      rect(-252, 11, 504, 5, 'rgba(0,0,0,.22)');
      break;
    case 'cupcake':
      ctx.scale(s, s);
      ctx.beginPath();
      ctx.moveTo(-20, -2); ctx.lineTo(20, -2); ctx.lineTo(14, 26); ctx.lineTo(-14, 26); ctx.closePath();
      ctx.fillStyle = c2; ctx.fill(); ctx.stroke();
      circle(-12, -8, 12, c); circle(12, -8, 12, c); circle(0, -18, 14, c);
      circle(0, -34, 6, '#e94f64');
      break;
    case 'loaf':
      ctx.scale(s, s);
      ctx.beginPath(); ctx.ellipse(0, 4, 32, 19, 0, 0, 7); ctx.fillStyle = '#d99a55'; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#a9764f'; ctx.lineWidth = 3;
      for (const dx of [-16, 0, 16]) {
        ctx.beginPath(); ctx.moveTo(dx - 6, -10); ctx.lineTo(dx + 6, 2); ctx.stroke();
      }
      break;
    case 'donut':
      ctx.scale(s, s);
      circle(0, 0, 24, '#e8b877');
      circle(0, -2, 23, c);
      circle(0, 0, 9, '#f7dfba');
      for (const [dx, dy, col] of [[-13, -10, '#fff'], [11, -14, '#f2c14e'], [15, 8, '#57a773'], [-15, 10, '#5aa7c7'], [0, 16, '#fff']])
        circle(dx, dy, 3, col);
      break;
    case 'fish':
      ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.58, 0, 0, 7); ctx.fill(); ctx.stroke();
      tri(-s * 0.85, 0, -s * 1.55, -s * 0.62, -s * 1.55, s * 0.62, c2 || c);
      tri(-s * 0.1, -s * 0.5, s * 0.35, -s * 0.95, s * 0.5, -s * 0.4, c2 || c);
      ctx.beginPath(); ctx.arc(s * 0.25, 0, s * 0.5, -1.1, 1.1); ctx.stroke();
      circle(s * 0.55, -s * 0.16, s * 0.13, '#2b2118');
      circle(s * 0.58, -s * 0.2, s * 0.05, '#fff');
      break;
    case 'coral':
      ctx.strokeStyle = c; ctx.lineCap = 'round';
      for (const [dx, dy, w] of [[0, -1, 9], [-0.55, -0.72, 7], [0.55, -0.78, 7], [-0.85, -0.4, 6], [0.88, -0.42, 6]]) {
        ctx.lineWidth = w;
        ctx.beginPath(); ctx.moveTo(0, s * 0.7);
        ctx.quadraticCurveTo(dx * s * 0.5, s * 0.1, dx * s, dy * s); ctx.stroke();
      }
      ctx.lineWidth = 2; ctx.strokeStyle = INK;
      for (const [dx, dy] of [[0, -1], [-0.55, -0.72], [0.55, -0.78], [-0.85, -0.4], [0.88, -0.42]])
        circle(dx * s, dy * s, 4.5, '#fff3cf');
      break;
    case 'shell':
      ctx.beginPath(); ctx.arc(0, s * 0.35, s, Math.PI, 0); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
        ctx.beginPath(); ctx.moveTo(0, s * 0.35);
        ctx.lineTo(Math.sin(a) * s, s * 0.35 - Math.cos(a) * s); ctx.stroke();
      }
      circle(0, s * 0.3, s * 0.26, '#fff8e7');
      break;
    case 'jelly':
      ctx.beginPath(); ctx.arc(0, 0, s, Math.PI, 0); ctx.closePath();
      ctx.globalAlpha = 0.88; ctx.fill(); ctx.globalAlpha = 1; ctx.stroke();
      circle(-s * 0.35, -s * 0.4, s * 0.16, 'rgba(255,255,255,.65)');
      ctx.strokeStyle = c; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      for (const dx of [-0.65, -0.25, 0.2, 0.62]) {
        ctx.beginPath(); ctx.moveTo(dx * s, 2);
        ctx.quadraticCurveTo(dx * s + 7, s * 0.7, dx * s - 4, s * 1.35); ctx.stroke();
      }
      break;
    case 'bubble':
      ctx.globalAlpha = 0.5; circle(0, 0, s, c); ctx.globalAlpha = 1;
      circle(-s * 0.35, -s * 0.35, s * 0.28, 'rgba(255,255,255,.9)');
      break;
    case 'turtle':
      ctx.scale(s, s);
      ctx.beginPath(); ctx.ellipse(0, 0, 44, 30, 0, 0, 7); ctx.fillStyle = c2; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -3, 34, 22, 0, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.stroke();
      for (const [hx, hy] of [[-16, -10], [8, -14], [18, 4], [-8, 8], [-26, 6]])
        circle(hx, hy, 7, 'rgba(255,248,231,.55)');
      circle(50, -8, 13, c);
      circle(54, -12, 2.6, '#2b2118');
      for (const [fx, fy, r] of [[-34, 24, 0.7], [30, 24, -0.7], [-38, -20, -0.6]])
        { ctx.save(); ctx.translate(fx, fy); ctx.rotate(r);
          ctx.beginPath(); ctx.ellipse(0, 0, 17, 8, 0, 0, 7);
          ctx.fillStyle = c; ctx.fill(); ctx.stroke(); ctx.restore(); }
      break;
    case 'snowman':
      ctx.scale(s, s);
      circle(0, 22, 24, '#ffffff');
      circle(0, -12, 17, '#ffffff');
      rect(-15, -38, 30, 7, c);
      rect(-10, -56, 20, 20, c);
      circle(-6, -16, 2.4, '#2b2118'); circle(6, -16, 2.4, '#2b2118');
      tri(0, -11, 17, -8, 0, -6, '#e97b2e');
      circle(0, 14, 3, '#2b2118'); circle(0, 26, 3, '#2b2118');
      ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-20, 8); ctx.lineTo(-40, -12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, 8); ctx.lineTo(40, -10); ctx.stroke();
      break;
    case 'gondola':
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -14); ctx.stroke();
      circle(0, -36, 5, '#3a2c1e');
      rect(-24, -14, 48, 40, c);
      rect(-24, -14, 48, 15, '#a8ddf0');
      rect(-3, -14, 6, 40, 'rgba(43,33,24,.5)');
      rect(-24, 18, 48, 8, 'rgba(0,0,0,.2)');
      break;
    case 'snowflake':
      ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * s * 0.62, Math.sin(a) * s * 0.62);
        ctx.lineTo(Math.cos(a + 0.7) * s * 0.88, Math.sin(a + 0.7) * s * 0.88);
        ctx.moveTo(Math.cos(a) * s * 0.62, Math.sin(a) * s * 0.62);
        ctx.lineTo(Math.cos(a - 0.7) * s * 0.88, Math.sin(a - 0.7) * s * 0.88);
        ctx.stroke();
      }
      break;
    default:
      circle(0, 0, 14, c);
  }
  ctx.restore();
}

export function drawPicture(ctx, bg, objects, markers, opts = {}) {
  ctx.clearRect(0, 0, 560, 420);
  BACKDROPS[bg](ctx);
  for (const o of objects) if (!o.gone) shape(ctx, o);
  // Foreground silhouettes in the bottom corners + a soft vignette give the
  // postcard depth without covering anything clickable in the middle.
  ctx.fillStyle = 'rgba(30,24,18,.28)';
  for (const cx of [-18, 578]) {
    ctx.beginPath(); ctx.ellipse(cx, 428, 92, 42, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + (cx < 280 ? 46 : -46), 436, 64, 30, 0, 0, 7); ctx.fill();
  }
  const vig = ctx.createRadialGradient(280, 210, 240, 280, 210, 430);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(43,33,24,.20)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 560, 420);
  // postcard frame
  ctx.strokeStyle = 'rgba(255,248,231,.85)'; ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 550, 410);
  ctx.strokeStyle = 'rgba(43,33,24,.35)'; ctx.lineWidth = 2;
  ctx.strokeRect(11, 11, 538, 398);
  for (const m of markers) {
    ctx.save();
    ctx.strokeStyle = m.hint ? '#f2c14e' : '#e94f64';
    ctx.lineWidth = 4.5;
    ctx.setLineDash(m.hint ? [8, 7] : []);
    ctx.beginPath(); ctx.arc(m.x, m.y, m.hint ? 40 : 31, 0, 7); ctx.stroke();
    ctx.setLineDash([]);
    if (!m.hint) {
      ctx.fillStyle = '#e94f64';
      ctx.beginPath(); ctx.arc(m.x + 24, m.y - 24, 12, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 15px Georgia,serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✓', m.x + 24, m.y - 23);
    }
    ctx.restore();
  }
  if (opts.wrong) {
    const { x, y, t } = opts.wrong;
    ctx.save();
    ctx.strokeStyle = '#2b2118'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const r = 15 + Math.sin(t * 18) * 3;
    ctx.beginPath();
    ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
    ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
    ctx.stroke();
    ctx.restore();
  }
}
