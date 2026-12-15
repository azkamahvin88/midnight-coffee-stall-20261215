// paint.js — small vector-shape helpers shared by every scene.
// All scenes draw in panel-local coordinates (604 x 520) and receive an
// origin offset, so the same code paints the left and right panels.

export const PANEL_W = 604;
export const PANEL_H = 520;

export const INK = '#17233b';
export const CREAM = '#fff3d6';
export const AMBER = '#ffb84d';
export const TEAL = '#2ec4b6';
export const CORAL = '#ff6b5e';
export const WOOD = '#8a5a33';
export const WOOD_DARK = '#5d3a1e';

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circ(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ell(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// Deterministic star field: fixed pseudo-random table, never Math.random.
const STAR_TABLE = [
  [38, 34], [96, 62], [150, 26], [214, 48], [268, 30], [330, 58],
  [392, 28], [448, 66], [566, 30], [70, 108], [180, 92], [420, 104],
  [540, 118], [300, 84], [124, 140], [492, 142],
];

export function nightSky(ctx, ox, oy, w, h, top = '#101c3a', bottom = '#27355e') {
  const grad = ctx.createLinearGradient(0, oy, 0, oy + h);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(ox, oy, w, h);
  for (const [sx, sy] of STAR_TABLE) {
    if (sx < w && sy < h) star(ctx, ox + sx, oy + sy, 4, 'rgba(255,243,214,0.85)');
  }
}

export function glow(ctx, x, y, r, color = 'rgba(255,184,77,0.30)') {
  const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, 'rgba(255,184,77,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function hangingLamp(ctx, x, y, lit = true, shade = TEAL) {
  line(ctx, x, y - 44, x, y - 8, INK, 4);
  tri(ctx, x - 26, y + 6, x + 26, y + 6, x, y - 16, shade);
  if (lit) {
    glow(ctx, x, y + 16, 62);
    circ(ctx, x, y + 12, 11, '#ffe9a8');
    circ(ctx, x, y + 12, 6, '#fff7dd');
  } else {
    circ(ctx, x, y + 12, 11, '#5b6a86');
  }
}

export function steam(ctx, x, y, curls = 3, color = 'rgba(255,255,255,0.85)') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < curls; i++) {
    const sx = x + (i - (curls - 1) / 2) * 16;
    ctx.beginPath();
    ctx.moveTo(sx, y);
    ctx.bezierCurveTo(sx - 8, y - 14, sx + 8, y - 24, sx, y - 38);
    ctx.stroke();
  }
}

export function jar(ctx, x, y, w, h, body, fillLevel = 0.7, lid = true) {
  fillRR(ctx, x - w / 2, y - h / 2, w, h, 8, 'rgba(220,238,245,0.92)');
  const fh = (h - 14) * fillLevel;
  fillRR(ctx, x - w / 2 + 5, y + h / 2 - 6 - fh, w - 10, fh, 6, body);
  if (lid) fillRR(ctx, x - w / 2 - 3, y - h / 2 - 10, w + 6, 13, 5, CORAL);
  fillRR(ctx, x - w / 2 + 7, y - h / 2 + 8, 7, h - 22, 3, 'rgba(255,255,255,0.55)');
}

export function mug(ctx, x, y, color, scale = 1) {
  const w = 34 * scale;
  const h = 30 * scale;
  fillRR(ctx, x - w / 2, y - h / 2, w, h, 6 * scale, color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 6 * scale;
  ctx.beginPath();
  ctx.arc(x + w / 2 + 4 * scale, y, 10 * scale, -1.2, 1.2);
  ctx.stroke();
  ell(ctx, x, y - h / 2 + 3 * scale, w / 2 - 3 * scale, 5 * scale, '#4a2c14');
}

export function cupOnSaucer(ctx, x, y, color = CREAM) {
  ell(ctx, x, y + 16, 30, 8, '#d9e6ec');
  mug(ctx, x, y, color, 1.05);
}

export function stool(ctx, x, y, cushion = CORAL) {
  ell(ctx, x, y, 34, 13, cushion);
  ell(ctx, x, y - 4, 34, 12, cushion);
  line(ctx, x - 22, y + 8, x - 28, y + 44, WOOD_DARK, 7);
  line(ctx, x + 22, y + 8, x + 28, y + 44, WOOD_DARK, 7);
  line(ctx, x - 26, y + 34, x + 26, y + 34, WOOD_DARK, 5);
}

export function plant(ctx, x, y, flowers = 3, flowerColor = CORAL) {
  tri(ctx, x - 24, y, x + 24, y, x + 16, y + 38, '#c65b39');
  fillRR(ctx, x - 27, y - 8, 54, 12, 4, '#e07a4f');
  const leaves = [[-20, -30], [0, -44], [20, -30], [-10, -52], [12, -54]];
  for (const [lx, ly] of leaves) {
    ell(ctx, x + lx, y + ly, 13, 20, '#2f9e6e');
  }
  const spots = [[-18, -44], [4, -62], [22, -42], [-4, -34], [14, -66]];
  for (let i = 0; i < Math.min(flowers, spots.length); i++) {
    const [fx, fy] = spots[i];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circ(ctx, x + fx + Math.cos(a) * 7, y + fy + Math.sin(a) * 7, 6, flowerColor);
    }
    circ(ctx, x + fx, y + fy, 5, '#ffd93d');
  }
}

export function cat(ctx, x, y, scarf = TEAL, sleeping = false) {
  // Tail curling up behind the body.
  ctx.strokeStyle = '#f2a65a';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 16);
  ctx.bezierCurveTo(x + 58, y + 10, x + 56, y - 26, x + 38, y - 34);
  ctx.stroke();
  ell(ctx, x, y + 12, 38, 26, '#f2a65a');
  circ(ctx, x - 26, y - 14, 24, '#f7b267');
  tri(ctx, x - 46, y - 28, x - 34, y - 48, x - 24, y - 30, '#f7b267');
  tri(ctx, x - 20, y - 34, x - 8, y - 50, x - 2, y - 28, '#f7b267');
  tri(ctx, x - 41, y - 31, x - 35, y - 42, x - 28, y - 31, '#ffd6c2');
  // Stripes on the back.
  line(ctx, x + 2, y - 8, x + 6, y + 8, '#d97f36', 6);
  line(ctx, x + 18, y - 6, x + 22, y + 10, '#d97f36', 6);
  if (sleeping) {
    line(ctx, x - 38, y - 14, x - 28, y - 14, INK, 4);
    line(ctx, x - 20, y - 14, x - 10, y - 14, INK, 4);
    text(ctx, 'z', x - 52, y - 44, 22, '#bcd3ff');
    text(ctx, 'z', x - 66, y - 62, 30, '#bcd3ff');
  } else {
    circ(ctx, x - 34, y - 16, 4, INK);
    circ(ctx, x - 16, y - 16, 4, INK);
    tri(ctx, x - 28, y - 6, x - 22, y - 6, x - 25, y - 1, CORAL);
  }
  // Scarf around the neck — a favourite difference spot.
  fillRR(ctx, x - 44, y + 2, 38, 13, 6, scarf);
  fillRR(ctx, x - 16, y + 10, 13, 24, 5, scarf);
  ell(ctx, x - 34, y + 36, 14, 7, '#f7b267');
  ell(ctx, x + 6, y + 36, 14, 7, '#f7b267');
}

export function clockFace(ctx, x, y, r, hourAngle, minuteAngle) {
  circ(ctx, x, y, r + 6, WOOD_DARK);
  circ(ctx, x, y, r, CREAM);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, x + Math.sin(a) * (r - 8), y - Math.cos(a) * (r - 8), i % 3 === 0 ? 4 : 2.5, INK);
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, INK, 7);
  line(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.78, y - Math.cos(minuteAngle) * r * 0.78, CORAL, 5);
  circ(ctx, x, y, 5, INK);
}

export function kettle(ctx, x, y, body = '#dfe9ee') {
  ell(ctx, x, y + 30, 44, 10, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(x - 38, y + 28);
  ctx.bezierCurveTo(x - 42, y - 18, x - 20, y - 34, x, y - 34);
  ctx.bezierCurveTo(x + 20, y - 34, x + 42, y - 18, x + 38, y + 28);
  ctx.closePath();
  ctx.fill();
  tri(ctx, x + 30, y - 6, x + 62, y - 26, x + 40, y + 14, body);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y - 30, 30, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  fillRR(ctx, x - 16, y - 44, 32, 12, 5, CORAL);
  circ(ctx, x, y - 48, 7, INK);
  fillRR(ctx, x - 30, y - 16, 12, 38, 6, 'rgba(255,255,255,0.65)');
}

export function stringLights(ctx, ox, oy, w, sag = 26, bulbs = 9) {
  ctx.strokeStyle = 'rgba(23,35,59,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.quadraticCurveTo(ox + w / 2, oy + sag * 2, ox + w, oy);
  ctx.stroke();
  const colors = [AMBER, TEAL, CORAL, '#ffd93d'];
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const bx = ox + w * t;
    const by = oy + 2 * sag * 2 * t * (1 - t) + 8;
    glow(ctx, bx, by + 6, 26, 'rgba(255,200,90,0.35)');
    circ(ctx, bx, by + 6, 7, colors[i % colors.length]);
  }
}

export function shelf(ctx, x, y, w) {
  fillRR(ctx, x - w / 2, y, w, 12, 4, WOOD);
  fillRR(ctx, x - w / 2, y + 10, w, 5, 2, WOOD_DARK);
  tri(ctx, x - w / 2 + 14, y + 12, x - w / 2 + 14, y + 34, x - w / 2 + 36, y + 12, WOOD_DARK);
  tri(ctx, x + w / 2 - 14, y + 12, x + w / 2 - 14, y + 34, x + w / 2 - 36, y + 12, WOOD_DARK);
}
