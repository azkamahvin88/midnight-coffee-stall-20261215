// scenes-stall.js — Scene 1: Stall Front (10 differences).
// drawStall paints one full panel; `right` flips exactly the ten props
// registered for this scene in differences.js, nothing else.

import {
  AMBER, CORAL, CREAM, INK, TEAL, WOOD, WOOD_DARK,
  cat, circ, cupOnSaucer, ell, fillRR, glow, hangingLamp, jar, kettle,
  line, mug, nightSky, plant, ring, shelf, steam, stool, stringLights, text, tri,
} from './paint.js';

function moon(ctx, x, y, right) {
  glow(ctx, x, y, 78, 'rgba(220,232,255,0.35)');
  circ(ctx, x, y, 30, '#f6ecd2');
  circ(ctx, x - 10, y - 8, 6, '#e2d3ac');
  circ(ctx, x + 12, y + 12, 5, '#e2d3ac');
  if (right) {
    // Difference: a cloud slides across the moon.
    ell(ctx, x - 4, y + 6, 38, 15, '#33436e');
    ell(ctx, x + 18, y - 2, 26, 13, '#33436e');
    ell(ctx, x - 26, y - 2, 22, 11, '#33436e');
  }
}

function signBoard(ctx, x, y, right) {
  fillRR(ctx, x - 168, y - 30, 336, 62, 12, WOOD_DARK);
  fillRR(ctx, x - 160, y - 23, 320, 48, 9, '#7c4a24');
  text(ctx, 'KOPI MALAM', x + 42, y + 2, 36, '#ffd93d');
  if (!right) {
    // Difference: the little cup emblem is painted on the left sign only.
    mug(ctx, x - 124, y + 2, TEAL, 1.15);
    steam(ctx, x - 124, y - 20, 2);
  } else {
    star5(ctx, x - 124, y + 2);
  }
}

function star5(ctx, x, y) {
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? 20 : 9;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function awning(ctx, ox, oy, right) {
  const x0 = ox + 28;
  const w = 548;
  const stripes = 12;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    let color = i % 2 === 0 ? TEAL : CREAM;
    if (right && i === 9) color = CORAL; // Difference: one stripe repainted.
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x0 + i * sw, oy + 146);
    ctx.lineTo(x0 + (i + 1) * sw, oy + 146);
    ctx.lineTo(x0 + (i + 1) * sw + 8, oy + 192);
    ctx.lineTo(x0 + i * sw + 8, oy + 192);
    ctx.closePath();
    ctx.fill();
    circ(ctx, x0 + i * sw + sw / 2 + 8, oy + 192, sw / 2, color);
  }
  fillRR(ctx, x0 - 6, oy + 138, w + 12, 12, 5, WOOD_DARK);
}

function menuBoard(ctx, x, y, right) {
  fillRR(ctx, x - 58, y - 68, 116, 140, 8, WOOD_DARK);
  fillRR(ctx, x - 50, y - 60, 100, 124, 6, '#22304a');
  text(ctx, 'MENU', x, y - 42, 21, '#ffd93d');
  const items = right
    ? ['KOPI 8', 'TEH 5', 'SUSU 7', 'ROTI 6']
    : ['KOPI 8', 'TEH 5', 'INDOMIE 10', 'ROTI 6'];
  items.forEach((item, i) => {
    text(ctx, item, x, y - 12 + i * 24, item.length > 7 ? 15 : 17, CREAM);
  });
  // Difference sits on the third line (INDOMIE 10 -> SUSU 7).
}

function bicycle(ctx, x, y, right) {
  ring(ctx, x - 52, y + 26, 30, INK, 7);
  ring(ctx, x + 56, y + 26, 30, INK, 7);
  circ(ctx, x - 52, y + 26, 6, '#9fb4c8');
  circ(ctx, x + 56, y + 26, 6, '#9fb4c8');
  line(ctx, x - 52, y + 26, x - 6, y - 16, CORAL, 8);
  line(ctx, x - 6, y - 16, x + 44, y - 12, CORAL, 8);
  line(ctx, x + 44, y - 12, x + 56, y + 26, CORAL, 8);
  line(ctx, x - 6, y - 16, x + 2, y + 26, CORAL, 8);
  line(ctx, x + 2, y + 26, x - 52, y + 26, CORAL, 6);
  line(ctx, x + 2, y + 26, x + 56, y + 26, CORAL, 6);
  fillRR(ctx, x - 26, y - 28, 34, 10, 5, INK); // saddle
  line(ctx, x + 44, y - 12, x + 52, y - 34, INK, 6);
  line(ctx, x + 40, y - 36, x + 64, y - 36, INK, 6); // handlebar
  if (!right) {
    // Difference: front basket with baguettes, gone on the right.
    tri(ctx, x + 48, y - 26, x + 92, y - 26, x + 84, y + 8, '#c98d4b');
    tri(ctx, x + 48, y - 26, x + 56, y + 8, x + 84, y + 8, '#a9713a');
    line(ctx, x + 58, y - 26, x + 52, y - 46, '#e8b96a', 9);
    line(ctx, x + 74, y - 26, x + 76, y - 48, '#e8b96a', 9);
  }
}

export function drawStall(ctx, ox, oy, right) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox, oy, 604, 520);
  ctx.clip();
  nightSky(ctx, ox, oy, 604, 520);
  moon(ctx, ox + 520, oy + 62, right);
  // Distant rooftops.
  ctx.fillStyle = '#1b2947';
  ctx.fillRect(ox, oy + 196, 90, 90);
  ctx.fillRect(ox + 500, oy + 210, 104, 80);
  tri(ctx, ox - 6, oy + 198, ox + 45, oy + 160, ox + 96, oy + 198, '#16223c');
  tri(ctx, ox + 494, oy + 212, ox + 552, oy + 172, ox + 610, oy + 212, '#16223c');
  fillRR(ctx, ox + 24, oy + 222, 18, 24, 3, '#ffd93d');
  fillRR(ctx, ox + 536, oy + 234, 18, 24, 3, '#ffd93d');

  signBoard(ctx, ox + 302, oy + 96, right);
  awning(ctx, ox, oy, right);

  // Stall back wall and posts.
  fillRR(ctx, ox + 44, oy + 196, 516, 196, 6, '#6e4525');
  fillRR(ctx, ox + 44, oy + 196, 516, 196, 6, 'rgba(255,170,80,0.16)');
  for (let i = 0; i < 7; i++) {
    line(ctx, ox + 44, oy + 224 + i * 26, ox + 560, oy + 224 + i * 26, 'rgba(60,36,16,0.55)', 4);
  }
  fillRR(ctx, ox + 36, oy + 186, 16, 250, 5, WOOD_DARK);
  fillRR(ctx, ox + 552, oy + 186, 16, 250, 5, WOOD_DARK);

  stringLights(ctx, ox + 52, oy + 204, 500, 14, 9);
  hangingLamp(ctx, ox + 150, oy + 214, true, TEAL);
  // Difference: the middle lamp is dark on the right panel.
  hangingLamp(ctx, ox + 302, oy + 220, !right, CORAL);
  hangingLamp(ctx, ox + 454, oy + 214, true, TEAL);

  menuBoard(ctx, ox + 132, oy + 302, right);

  // Shelf of jars behind the counter.
  shelf(ctx, ox + 330, oy + 300, 250);
  jar(ctx, ox + 238, oy + 268, 40, 54, '#6b4226', 0.8);
  // Difference: middle jar holds pale sugar instead of dark coffee.
  jar(ctx, ox + 292, oy + 268, 40, 54, right ? '#f3e5c3' : '#4a2c14', 0.8);
  jar(ctx, ox + 346, oy + 268, 40, 54, '#d9a441', 0.65);
  jar(ctx, ox + 400, oy + 268, 40, 54, '#8a4b2a', 0.75);
  mug(ctx, ox + 452, oy + 278, CORAL, 1);
  mug(ctx, ox + 492, oy + 278, TEAL, 1);

  // Counter.
  fillRR(ctx, ox + 60, oy + 372, 484, 18, 6, WOOD);
  fillRR(ctx, ox + 72, oy + 390, 460, 52, 6, '#7c4a24');
  for (let i = 0; i < 6; i++) {
    fillRR(ctx, ox + 92 + i * 76, oy + 398, 56, 36, 5, 'rgba(0,0,0,0.18)');
  }
  cupOnSaucer(ctx, ox + 196, oy + 352, CREAM);
  steam(ctx, ox + 196, oy + 330, 2);
  cupOnSaucer(ctx, ox + 262, oy + 352, TEAL);
  // Kettle on a small stove at the right end of the counter.
  fillRR(ctx, ox + 438, oy + 356, 84, 16, 5, INK);
  circ(ctx, ox + 480, oy + 352, 10, '#ff8c42');
  kettle(ctx, ox + 480, oy + 322);
  // Difference: three steam curls become one.
  steam(ctx, ox + 480, oy + 268, right ? 1 : 3);

  // Ground.
  ctx.fillStyle = '#22304a';
  ctx.fillRect(ox, oy + 442, 604, 78);
  ell(ctx, ox + 302, oy + 470, 290, 34, 'rgba(255,184,77,0.14)');
  line(ctx, ox, oy + 442, ox + 604, oy + 442, '#31456b', 5);

  // Crate with the stall cat (scarf changes colour).
  fillRR(ctx, ox + 52, oy + 452, 96, 52, 6, WOOD);
  line(ctx, ox + 52, oy + 470, ox + 148, oy + 470, WOOD_DARK, 5);
  line(ctx, ox + 52, oy + 488, ox + 148, oy + 488, WOOD_DARK, 5);
  cat(ctx, ox + 104, oy + 420, right ? CORAL : TEAL);

  stool(ctx, ox + 216, oy + 448, TEAL);
  stool(ctx, ox + 388, oy + 448, AMBER);
  // Difference: three blossoms become one.
  plant(ctx, ox + 302, oy + 462, right ? 1 : 3, CORAL);

  bicycle(ctx, ox + 478, oy + 442, right);
  ctx.restore();
}
