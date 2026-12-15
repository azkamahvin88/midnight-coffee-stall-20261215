// scenes-seating.js — Scene 3: Seating Corner (11 differences).
// The cosy corner where regulars sit: window, posters, bookshelf, a
// sleeping cat and one very patient ceiling fan.

import {
  AMBER, CORAL, CREAM, INK, TEAL, WOOD, WOOD_DARK,
  cat, circ, clockFace, cupOnSaucer, ell, fillRR, glow, hangingLamp,
  line, mug, nightSky, plant, ring, steam, stool, stringLights, text, tri,
} from './paint.js';

function windowView(ctx, ox, oy, right) {
  const x = ox + 52;
  const y = oy + 66;
  const w = 196;
  const h = 204;
  fillRR(ctx, x - 10, y - 10, w + 20, h + 20, 10, WOOD_DARK);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  nightSky(ctx, x, y, w, h);
  circ(ctx, x + 150, y + 48, 24, '#f6ecd2');
  glow(ctx, x + 150, y + 48, 60, 'rgba(220,232,255,0.35)');
  ctx.fillStyle = '#1b2947';
  ctx.fillRect(x, y + 150, w, 54);
  tri(ctx, x + 8, y + 152, x + 52, y + 116, x + 96, y + 152, '#16223c');
  tri(ctx, x + 104, y + 152, x + 150, y + 120, x + 196, y + 152, '#16223c');
  fillRR(ctx, x + 40, y + 166, 14, 18, 3, '#ffd93d');
  fillRR(ctx, x + 140, y + 170, 14, 18, 3, '#ffd93d');
  ctx.restore();
  line(ctx, x + w / 2, y, x + w / 2, y + h, WOOD_DARK, 8);
  line(ctx, x, y + h / 2, x + w, y + h / 2, WOOD_DARK, 8);
  // Difference: the curtain hangs on the left, then the right.
  const cx = right ? x + w - 34 : x + 2;
  fillRR(ctx, cx, y - 6, 34, h + 12, 8, CORAL);
  for (let i = 0; i < 3; i++) {
    line(ctx, cx + 8 + i * 9, y, cx + 8 + i * 9, y + h, 'rgba(0,0,0,0.2)', 4);
  }
  fillRR(ctx, x - 14, y - 18, w + 28, 10, 5, WOOD);
}

function poster(ctx, x, y, right) {
  fillRR(ctx, x - 52, y - 66, 104, 132, 6, CREAM);
  fillRR(ctx, x - 44, y - 58, 88, 92, 4, right ? '#27355e' : '#f7d08a');
  if (right) {
    // Difference: sunrise poster becomes a night poster.
    circ(ctx, x + 16, y - 28, 17, '#f6ecd2');
    circ(ctx, x - 20, y - 40, 4, CREAM);
    circ(ctx, x - 28, y - 12, 3, CREAM);
    tri(ctx, x - 44, y + 34, x - 6, y - 6, x + 20, y + 34, '#1b2947');
    tri(ctx, x + 2, y + 34, x + 30, y + 2, x + 44, y + 34, '#22304a');
  } else {
    circ(ctx, x, y - 16, 22, '#ff8c42');
    tri(ctx, x - 44, y + 34, x - 10, y - 2, x + 16, y + 34, '#8a5a33');
    tri(ctx, x - 2, y + 34, x + 26, y + 6, x + 44, y + 34, '#6e4525');
  }
  text(ctx, right ? 'MALAM' : 'PAGI', x, y + 50, 19, INK);
}

function ceilingFan(ctx, x, y, right) {
  line(ctx, x, y - 40, x, y, INK, 7);
  // Difference: three blades become four.
  const blades = right ? 4 : 3;
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI * 2 + 0.4;
    ell(ctx, x + Math.cos(a) * 44, y + Math.sin(a) * 13, 40, 11, '#9fb4c8');
  }
  circ(ctx, x, y, 13, WOOD_DARK);
  circ(ctx, x, y, 6, AMBER);
}

function bookshelf(ctx, x, y, right) {
  fillRR(ctx, x - 64, y - 118, 128, 236, 8, WOOD_DARK);
  const shelfRows = [-58, 6, 70];
  const palette = [CORAL, TEAL, AMBER, '#5e8ce6', '#7fb069', '#9b5de5'];
  shelfRows.forEach((rowY, row) => {
    fillRR(ctx, x - 56, y + rowY + 34, 112, 9, 4, WOOD);
    let bx = x - 50;
    for (let i = 0; i < 6; i++) {
      const bw = 13 + ((i * 7 + row * 3) % 5);
      const bh = 40 + ((i * 11 + row * 5) % 12);
      // Difference: one green book on the top shelf turns red.
      const color = right && row === 0 && i === 4 ? '#e63946' : palette[(i + row * 2) % palette.length];
      fillRR(ctx, bx, y + rowY + 34 - bh, bw, bh, 3, color);
      bx += bw + 4;
    }
  });
}

function tableSet(ctx, ox, oy, right) {
  const x = ox + 216;
  const y = oy + 392;
  ell(ctx, x, y + 66, 120, 16, 'rgba(0,0,0,0.3)');
  fillRR(ctx, x - 10, y + 6, 20, 58, 6, WOOD_DARK);
  ell(ctx, x, y, 108, 26, WOOD);
  ell(ctx, x, y - 6, 108, 25, '#a9713a');
  cupOnSaucer(ctx, x - 44, y - 26, CREAM);
  // Difference: the coffee stops steaming.
  if (!right) steam(ctx, x - 44, y - 50, 2);
  mug(ctx, x + 30, y - 24, TEAL, 1.05);
  // A small vase with one flower.
  tri(ctx, x + 66, y - 8, x + 84, y - 8, x + 79, y - 34, TEAL);
  line(ctx, x + 75, y - 34, x + 75, y - 52, '#2f9e6e', 5);
  circ(ctx, x + 75, y - 58, 10, CORAL);
  circ(ctx, x + 75, y - 58, 4, '#ffd93d');
  // Difference: the tote bag loses its front pocket.
  const bagX = x + 6;
  const bagY = y - 44;
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(bagX, bagY - 14, 17, Math.PI, 0);
  ctx.stroke();
  fillRR(ctx, bagX - 26, bagY - 16, 52, 44, 7, '#e8b96a');
  if (!right) fillRR(ctx, bagX - 15, bagY + 2, 30, 20, 5, CORAL);
  stool(ctx, ox + 118, oy + 436, TEAL);
  // Difference: this stool cushion swaps amber for purple.
  stool(ctx, ox + 322, oy + 436, right ? '#9b5de5' : AMBER);
}

export function drawSeating(ctx, ox, oy, right) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox, oy, 604, 520);
  ctx.clip();
  const grad = ctx.createLinearGradient(0, oy, 0, oy + 520);
  grad.addColorStop(0, '#2c3550');
  grad.addColorStop(0.7, '#4a3a4a');
  grad.addColorStop(1, '#5d3a1e');
  ctx.fillStyle = grad;
  ctx.fillRect(ox, oy, 604, 520);
  // Floor boards.
  ctx.fillStyle = '#6e4525';
  ctx.fillRect(ox, oy + 442, 604, 78);
  for (let i = 0; i < 8; i++) {
    line(ctx, ox + i * 86, oy + 442, ox + i * 86 - 30, oy + 520, 'rgba(0,0,0,0.25)', 5);
  }
  line(ctx, ox, oy + 442, ox + 604, oy + 442, WOOD_DARK, 6);

  stringLights(ctx, ox + 270, oy + 34, 310, 16, 7);
  ceilingFan(ctx, ox + 392, oy + 58, right);
  windowView(ctx, ox, oy, right);
  poster(ctx, ox + 338, oy + 168, right);
  // Difference: the wall clock jumps an hour.
  clockFace(ctx, ox + 448, oy + 150, 32, right ? 1.05 : 0.52, 0);
  hangingLamp(ctx, ox + 540, oy + 92, true, AMBER);

  bookshelf(ctx, ox + 516, oy + 330, right);

  // Rug with a bold centre stripe (the stripe changes colour).
  ell(ctx, ox + 240, oy + 486, 190, 30, '#7a2e3f');
  ell(ctx, ox + 240, oy + 486, 150, 22, '#93354a');
  fillRR(ctx, ox + 110, oy + 478, 260, 15, 7, right ? TEAL : AMBER);

  tableSet(ctx, ox, oy, right);

  // Corner plant: blossoms appear on the right.
  plant(ctx, ox + 58, oy + 452, right ? 3 : 0, '#ffd93d');

  // Bench with the sleeping cat under a blanket (blanket colour flips).
  fillRR(ctx, ox + 392, oy + 452, 150, 20, 7, WOOD);
  fillRR(ctx, ox + 404, oy + 472, 14, 34, 5, WOOD_DARK);
  fillRR(ctx, ox + 516, oy + 472, 14, 34, 5, WOOD_DARK);
  fillRR(ctx, ox + 404, oy + 420, 126, 36, 12, right ? TEAL : CORAL);
  cat(ctx, ox + 470, oy + 410, AMBER, true);
  ring(ctx, ox + 470, oy + 410, 0.1, 'rgba(0,0,0,0)', 1);
  ctx.restore();
}
