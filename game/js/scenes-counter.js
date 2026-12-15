// scenes-counter.js — Scene 2: Counter Close-Up (11 differences).
// A tighter crop of the stall: shelves, hanging mugs, a big kettle and
// the tools of the trade. `right` flips the eleven registered props.

import {
  AMBER, CORAL, CREAM, INK, TEAL, WOOD, WOOD_DARK,
  circ, clockFace, cupOnSaucer, ell, fillRR, glow, hangingLamp, jar,
  kettle, line, mug, plant, shelf, steam, text, tri,
} from './paint.js';

function calendar(ctx, x, y, right) {
  fillRR(ctx, x - 42, y - 52, 84, 108, 8, CREAM);
  fillRR(ctx, x - 42, y - 52, 84, 30, 8, CORAL);
  text(ctx, 'DES', x, y - 36, 20, '#ffffff');
  // Difference: the circled date jumps from 15 to 25.
  text(ctx, right ? '25' : '15', x, y + 12, 46, INK);
  ring2(ctx, x, y + 12);
  text(ctx, '2026', x, y + 42, 16, '#7a6a4f');
}

function ring2(ctx, x, y) {
  ctx.strokeStyle = CORAL;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(x, y, 34, 27, -0.12, 0, Math.PI * 2);
  ctx.stroke();
}

function menuChalk(ctx, x, y, right) {
  fillRR(ctx, x - 96, y - 40, 192, 84, 8, WOOD_DARK);
  fillRR(ctx, x - 88, y - 32, 176, 68, 6, '#22304a');
  text(ctx, 'SPESIAL MALAM INI', x, y - 14, 17, '#ffd93d');
  // Difference: tonight's special changes.
  text(ctx, right ? 'KOPI JAHE 10' : 'KOPI TUBRUK 8', x, y + 16, 21, CREAM);
}

function mugRail(ctx, ox, oy, right) {
  line(ctx, ox + 150, oy + 140, ox + 420, oy + 140, WOOD_DARK, 7);
  const colors = [TEAL, AMBER, CORAL, '#7fb069', '#5e8ce6'];
  colors.forEach((color, i) => {
    const x = ox + 182 + i * 54;
    line(ctx, x, oy + 140, x, oy + 156, INK, 4);
    // Difference: the second mug turns purple on the right.
    mug(ctx, x, oy + 176, right && i === 1 ? '#9b5de5' : color, 1.15);
  });
}

function cupStack(ctx, x, y, right) {
  // Difference: a stack of four cups shrinks to three.
  const count = right ? 3 : 4;
  for (let i = 0; i < count; i++) {
    const cy = y - i * 26;
    fillRR(ctx, x - 30, cy - 16, 60, 30, 7, i % 2 ? TEAL : CREAM);
    ell(ctx, x, cy - 14, 30, 7, i % 2 ? '#25a99a' : '#e8dcc0');
  }
  ell(ctx, x, y + 22, 44, 9, '#d9e6ec');
}

function spoonJar(ctx, x, y, right) {
  // Difference: five spoons become three.
  const spoons = right ? 3 : 5;
  for (let i = 0; i < spoons; i++) {
    const sx = x - 24 + i * 12 + (right ? 12 : 0);
    line(ctx, sx, y - 8, sx + (i - 2) * 4, y - 52, '#c8d6df', 6);
    ell(ctx, sx + (i - 2) * 4, y - 58, 8, 12, '#e6f0f5');
  }
  jar(ctx, x, y + 14, 62, 56, 'rgba(160,190,205,0.5)', 0.35, false);
}

function sugarBowl(ctx, x, y, right) {
  ell(ctx, x, y + 26, 48, 10, '#d9e6ec');
  ctx.fillStyle = CORAL;
  ctx.beginPath();
  ctx.moveTo(x - 44, y - 6);
  ctx.bezierCurveTo(x - 40, y + 26, x + 40, y + 26, x + 44, y - 6);
  ctx.closePath();
  ctx.fill();
  ell(ctx, x, y - 6, 44, 10, '#ff8a7a');
  // Difference: three sugar cubes become one.
  const cubes = right ? [[0, -18]] : [[-20, -16], [2, -22], [22, -15]];
  for (const [cx, cy] of cubes) {
    fillRR(ctx, x + cx - 11, y + cy - 11, 22, 22, 4, '#ffffff');
    fillRR(ctx, x + cx - 11, y + cy - 11, 22, 7, 3, '#e8eef2');
  }
}

export function drawCounter(ctx, ox, oy, right) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox, oy, 604, 520);
  ctx.clip();
  // Warm interior wall with a wainscot line.
  const grad = ctx.createLinearGradient(0, oy, 0, oy + 520);
  grad.addColorStop(0, '#3a2c4f');
  grad.addColorStop(0.55, '#5a3a3a');
  grad.addColorStop(1, '#6e4525');
  ctx.fillStyle = grad;
  ctx.fillRect(ox, oy, 604, 520);
  for (let i = 0; i < 9; i++) {
    line(ctx, ox + 34 + i * 68, oy, ox + 34 + i * 68, oy + 372, 'rgba(0,0,0,0.14)', 5);
  }

  // Difference: lamp shade swaps teal for coral.
  hangingLamp(ctx, ox + 140, oy + 58, true, right ? CORAL : TEAL);
  calendar(ctx, ox + 64, oy + 120, right);
  menuChalk(ctx, ox + 312, oy + 84, right);
  // Difference: the clock reads 11:55 on the left, 12:05 on the right.
  clockFace(ctx, ox + 516, oy + 86, 36, right ? 0.05 : -0.05, right ? 0.52 : -0.52);

  mugRail(ctx, ox, oy, right);

  // Jar shelf.
  shelf(ctx, ox + 250, oy + 282, 400);
  jar(ctx, ox + 96, oy + 246, 46, 62, '#6b4226', 0.8);
  // Difference: the second jar loses its red lid.
  jar(ctx, ox + 158, oy + 246, 46, 62, '#d9a441', 0.7, !right);
  jar(ctx, ox + 220, oy + 246, 46, 62, '#4a2c14', 0.85);
  jar(ctx, ox + 282, oy + 246, 46, 62, '#8a4b2a', 0.6);
  jar(ctx, ox + 344, oy + 246, 46, 62, '#b5651d', 0.75);
  // Difference: the shelf plant grows a coral blossom.
  plant(ctx, ox + 520, oy + 252, right ? 3 : 0, CORAL);
  fillRR(ctx, ox + 448, oy + 282, 120, 12, 4, WOOD);

  // Counter block.
  fillRR(ctx, ox + 24, oy + 384, 556, 20, 7, WOOD);
  fillRR(ctx, ox + 36, oy + 404, 532, 116, 8, '#7c4a24');
  for (let i = 0; i < 5; i++) {
    fillRR(ctx, ox + 58 + i * 106, oy + 420, 84, 84, 7, 'rgba(0,0,0,0.16)');
    circ(ctx, ox + 100 + i * 106, oy + 462, 7, AMBER);
  }
  glow(ctx, ox + 302, oy + 340, 260, 'rgba(255,170,80,0.16)');

  // Big kettle on its burner, left of the counter.
  fillRR(ctx, ox + 82, oy + 366, 116, 18, 6, INK);
  circ(ctx, ox + 140, oy + 360, 13, '#ff8c42');
  circ(ctx, ox + 140, oy + 360, 7, '#ffd93d');
  kettle(ctx, ox + 140, oy + 326);
  // Difference: the kettle steams hard on the left, barely on the right.
  steam(ctx, ox + 140, oy + 272, right ? 1 : 3);

  cupOnSaucer(ctx, ox + 252, oy + 362, CREAM);
  steam(ctx, ox + 252, oy + 338, 2);
  spoonJar(ctx, ox + 330, oy + 348, right);
  sugarBowl(ctx, ox + 414, oy + 356, right);
  cupStack(ctx, ox + 510, oy + 356, right);

  // A folded cloth and a small radio for set dressing.
  fillRR(ctx, ox + 52, oy + 470, 90, 40, 8, TEAL);
  line(ctx, ox + 52, oy + 484, ox + 142, oy + 484, '#25a99a', 5);
  line(ctx, ox + 52, oy + 498, ox + 142, oy + 498, '#25a99a', 5);
  fillRR(ctx, ox + 452, oy + 462, 104, 48, 9, '#33436e');
  circ(ctx, ox + 478, oy + 486, 15, '#22304a');
  circ(ctx, ox + 478, oy + 486, 8, '#5e8ce6');
  fillRR(ctx, ox + 504, oy + 474, 40, 10, 4, '#ffd93d');
  line(ctx, ox + 544, oy + 462, ox + 576, oy + 420, '#c8d6df', 5);
  tri(ctx, ox + 576, oy + 420, ox + 566, oy + 432, ox + 584, oy + 430, CORAL);
  ctx.restore();
}
