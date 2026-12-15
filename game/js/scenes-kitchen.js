// scenes-kitchen.js — Scene 4: Back Kitchen (12 differences).
// Pots, pans, plates and plumbing — the busiest panel, saved for last.

import {
  AMBER, CORAL, CREAM, INK, TEAL, WOOD, WOOD_DARK,
  circ, ell, fillRR, glow, hangingLamp, jar, line, mug, nightSky,
  ring, shelf, steam, text, tri,
} from './paint.js';

function pipeValve(ctx, x, y, right) {
  fillRR(ctx, x - 8, y - 52, 16, 110, 6, '#7d8fa3');
  fillRR(ctx, x - 8, y - 52, 90, 16, 6, '#7d8fa3');
  // Difference: the valve wheel turns from red to teal.
  const color = right ? TEAL : '#e63946';
  ring(ctx, x, y, 24, color, 9);
  line(ctx, x - 22, y, x + 22, y, color, 7);
  line(ctx, x, y - 22, x, y + 22, color, 7);
  circ(ctx, x, y, 8, INK);
}

function kitchenWindow(ctx, x, y, right) {
  fillRR(ctx, x - 78, y - 58, 156, 118, 9, WOOD_DARK);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - 68, y - 48, 136, 98);
  ctx.clip();
  nightSky(ctx, x - 68, y - 48, 136, 98);
  // Difference: a fat moon shrinks to a crescent.
  circ(ctx, x + 34, y - 18, 20, '#f6ecd2');
  if (right) circ(ctx, x + 46, y - 24, 17, '#27355e');
  ctx.fillStyle = '#1b2947';
  ctx.fillRect(x - 68, y + 26, 136, 24);
  ctx.restore();
  line(ctx, x, y - 48, x, y + 50, WOOD_DARK, 7);
  line(ctx, x - 68, y + 1, x + 68, y + 1, WOOD_DARK, 7);
  fillRR(ctx, x - 86, y + 58, 172, 12, 5, WOOD);
  mug(ctx, x - 44, y + 44, CORAL, 0.9);
  jar(ctx, x + 46, y + 38, 34, 44, '#d9a441', 0.7);
}

function hangingPans(ctx, ox, oy, right) {
  line(ctx, ox + 44, oy + 140, ox + 272, oy + 140, WOOD_DARK, 7);
  const pans = [
    { x: 88, r: 34, color: '#5e8ce6' },
    { x: 162, r: 40, color: '#c8d6df' },
    { x: 238, r: 32, color: '#e07a4f' },
  ];
  pans.forEach((pan, i) => {
    // Difference: the big steel pan is missing on the right.
    if (right && i === 1) {
      line(ctx, ox + pan.x, oy + 140, ox + pan.x, oy + 162, INK, 5);
      ring(ctx, ox + pan.x, oy + 168, 7, INK, 4);
      return;
    }
    line(ctx, ox + pan.x, oy + 140, ox + pan.x, oy + 158, INK, 6);
    circ(ctx, ox + pan.x, oy + 158 + pan.r, pan.r, pan.color);
    circ(ctx, ox + pan.x, oy + 158 + pan.r, pan.r - 10, 'rgba(0,0,0,0.22)');
    circ(ctx, ox + pan.x, oy + 158 + pan.r, 9, 'rgba(255,255,255,0.35)');
  });
}

function plateShelf(ctx, ox, oy, right) {
  shelf(ctx, ox + 474, oy + 196, 210);
  // Difference: the plate stack loses two plates.
  const plates = right ? 3 : 5;
  for (let i = 0; i < plates; i++) {
    ell(ctx, ox + 414, oy + 188 - i * 11, 36, 10, i % 2 ? '#d9e6ec' : CREAM);
  }
  jar(ctx, ox + 486, oy + 162, 40, 56, '#6b4226', 0.8);
  // Difference: this jar is nearly empty on the right.
  jar(ctx, ox + 540, oy + 162, 40, 56, '#d9a441', right ? 0.2 : 0.85);
}

function fridge(ctx, x, y, right) {
  fillRR(ctx, x - 56, y - 122, 112, 244, 12, '#b8ccd6');
  fillRR(ctx, x - 56, y - 122, 112, 84, 12, '#c9dae2');
  line(ctx, x - 56, y - 38, x + 56, y - 38, '#8fa9b8', 6);
  fillRR(ctx, x + 38, y - 108, 9, 44, 4, '#7d8fa3');
  fillRR(ctx, x + 38, y - 24, 9, 58, 4, '#7d8fa3');
  // Shopping note held by magnets; the note text changes.
  fillRR(ctx, x - 40, y - 104, 58, 66, 4, '#fff8e1');
  circ(ctx, x - 34, y - 98, 6, CORAL);
  circ(ctx, x + 12, y - 98, 6, TEAL);
  text(ctx, right ? 'GULA' : 'KOPI', x - 11, y - 78, 17, INK);
  text(ctx, right ? 'SUSU' : 'JAHE', x - 11, y - 56, 17, INK);
  circ(ctx, x - 30, y + 30, 9, AMBER);
  circ(ctx, x + 2, y + 52, 9, CORAL);
  circ(ctx, x - 16, y + 84, 9, TEAL);
}

function stove(ctx, ox, oy, right) {
  fillRR(ctx, ox + 48, oy + 356, 184, 96, 10, '#33436e');
  fillRR(ctx, ox + 48, oy + 344, 184, 18, 7, INK);
  fillRR(ctx, ox + 66, oy + 382, 148, 52, 8, '#22304a');
  fillRR(ctx, ox + 76, oy + 390, 128, 36, 6, '#ff8c42');
  glow(ctx, ox + 140, oy + 408, 90, 'rgba(255,140,66,0.35)');
  for (let i = 0; i < 4; i++) circ(ctx, ox + 78 + i * 42, oy + 368, 9, '#c8d6df');
  // Big stock pot; its lid knob changes colour.
  fillRR(ctx, ox + 66, oy + 292, 92, 56, 10, '#9fb4c8');
  ell(ctx, ox + 112, oy + 292, 46, 12, '#c8d6df');
  circ(ctx, ox + 112, oy + 282, 11, right ? TEAL : CORAL);
  steam(ctx, ox + 112, oy + 264, 2);
  // Smaller saucepan.
  fillRR(ctx, ox + 168, oy + 306, 56, 42, 9, '#e07a4f');
  ell(ctx, ox + 196, oy + 306, 28, 9, '#c65b39');
  line(ctx, ox + 224, oy + 314, ox + 252, oy + 300, INK, 8);
  steam(ctx, ox + 196, oy + 290, 1);
}

function sink(ctx, ox, oy, right) {
  fillRR(ctx, ox + 262, oy + 356, 170, 20, 7, WOOD);
  fillRR(ctx, ox + 274, oy + 376, 146, 76, 8, '#7c4a24');
  fillRR(ctx, ox + 288, oy + 330, 118, 30, 10, '#c8d6df');
  ell(ctx, ox + 347, oy + 338, 46, 11, '#8fa9b8');
  // Faucet with a drip that only falls on the right.
  line(ctx, ox + 347, oy + 330, ox + 347, oy + 282, '#9fb4c8', 11);
  ctx.strokeStyle = '#9fb4c8';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(ox + 367, oy + 282, 20, Math.PI, Math.PI * 1.55);
  ctx.stroke();
  line(ctx, ox + 384, oy + 292, ox + 384, oy + 306, '#9fb4c8', 11);
  circ(ctx, ox + 347, oy + 272, 10, CORAL);
  if (right) {
    tri(ctx, ox + 378, oy + 314, ox + 390, oy + 314, ox + 384, oy + 300, '#7fd4ff');
    circ(ctx, ox + 384, oy + 318, 7, '#7fd4ff');
    ell(ctx, ox + 384, oy + 336, 16, 5, 'rgba(127,212,255,0.7)');
  }
  mug(ctx, ox + 300, oy + 342, TEAL, 0.9);
  fillRR(ctx, ox + 396, oy + 336, 26, 16, 5, '#ffd93d'); // sponge
}

function crateAndSack(ctx, ox, oy, right) {
  // Bottle crate: one bottle changes from green to amber.
  fillRR(ctx, ox + 40, oy + 462, 116, 46, 7, WOOD);
  line(ctx, ox + 40, oy + 478, ox + 156, oy + 478, WOOD_DARK, 5);
  const bottleColors = ['#2f9e6e', '#2f9e6e', '#5e8ce6', '#2f9e6e'];
  bottleColors.forEach((color, i) => {
    const bx = ox + 62 + i * 26;
    const c = right && i === 1 ? '#e8a13a' : color;
    fillRR(ctx, bx - 9, oy + 428, 18, 40, 6, c);
    fillRR(ctx, bx - 4, oy + 412, 8, 18, 3, c);
    fillRR(ctx, bx - 5, oy + 408, 10, 7, 2, CORAL);
  });
  // Coffee sack with a stencilled label that changes.
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath();
  ctx.moveTo(ox + 196, oy + 508);
  ctx.bezierCurveTo(ox + 188, oy + 446, ox + 214, oy + 424, ox + 244, oy + 424);
  ctx.bezierCurveTo(ox + 274, oy + 424, ox + 300, oy + 446, ox + 292, oy + 508);
  ctx.closePath();
  ctx.fill();
  fillRR(ctx, ox + 218, oy + 408, 52, 22, 8, '#a9834f');
  ell(ctx, ox + 244, oy + 470, 34, 26, '#e8dcc0');
  text(ctx, right ? 'TEH' : 'KOPI', ox + 244, oy + 470, 19, '#6e4525');
}

function broomAndBowl(ctx, ox, oy, right) {
  // Difference: the broom leans the other way.
  const topX = right ? ox + 470 : ox + 430;
  line(ctx, topX, oy + 330, ox + 450, oy + 452, WOOD, 9);
  const bx = ox + 450;
  tri(ctx, bx - 8, oy + 448, bx + 8, oy + 448, bx + 26, oy + 508, '#e8b96a');
  tri(ctx, bx - 8, oy + 448, bx - 26, oy + 508, bx + 26, oy + 508, '#d9a441');
  line(ctx, bx - 14, oy + 478, bx + 14, oy + 478, CORAL, 6);
  // Cat bowl: a fish appears in it on the right.
  ell(ctx, ox + 356, oy + 492, 44, 14, CORAL);
  ell(ctx, ox + 356, oy + 486, 44, 13, '#ff8a7a');
  ell(ctx, ox + 356, oy + 485, 32, 9, '#8a5a33');
  if (right) {
    ell(ctx, ox + 356, oy + 484, 16, 7, '#c8d6df');
    tri(ctx, ox + 370, oy + 484, ox + 382, oy + 476, ox + 382, oy + 492, '#c8d6df');
    circ(ctx, ox + 346, oy + 482, 2.5, INK);
  }
}

export function drawKitchen(ctx, ox, oy, right) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox, oy, 604, 520);
  ctx.clip();
  const grad = ctx.createLinearGradient(0, oy, 0, oy + 520);
  grad.addColorStop(0, '#26324a');
  grad.addColorStop(0.65, '#3d3a4a');
  grad.addColorStop(1, '#4a3428');
  ctx.fillStyle = grad;
  ctx.fillRect(ox, oy, 604, 520);
  // Wall tiles.
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 604; x += 52) {
    ctx.beginPath();
    ctx.moveTo(ox + x, oy);
    ctx.lineTo(ox + x, oy + 356);
    ctx.stroke();
  }
  for (let y = 0; y <= 356; y += 52) {
    ctx.beginPath();
    ctx.moveTo(ox, oy + y);
    ctx.lineTo(ox + 604, oy + y);
    ctx.stroke();
  }
  ctx.fillStyle = '#54402c';
  ctx.fillRect(ox, oy + 452, 604, 68);
  line(ctx, ox, oy + 452, ox + 604, oy + 452, WOOD_DARK, 6);

  pipeValve(ctx, ox + 64, oy + 70, right);
  kitchenWindow(ctx, ox + 330, oy + 104, right);
  hangingLamp(ctx, ox + 540, oy + 66, true, AMBER);
  hangingPans(ctx, ox, oy, right);
  plateShelf(ctx, ox, oy, right);

  // Mid shelf with jars under the window.
  shelf(ctx, ox + 330, oy + 252, 220);
  jar(ctx, ox + 258, oy + 218, 38, 52, '#8a4b2a', 0.7);
  jar(ctx, ox + 306, oy + 218, 38, 52, '#6b4226', 0.8);
  jar(ctx, ox + 354, oy + 218, 38, 52, '#b5651d', 0.6);
  mug(ctx, ox + 404, oy + 230, TEAL, 1);

  stove(ctx, ox, oy, right);
  sink(ctx, ox, oy, right);
  fridge(ctx, ox + 528, oy + 330, right);
  crateAndSack(ctx, ox, oy, right);
  broomAndBowl(ctx, ox, oy, right);
  ctx.restore();
}
