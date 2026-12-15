// markers.js — found-difference rings, wrong-click flashes and the
// keyboard cursor. Markers are drawn on BOTH panels so a find reads
// clearly whichever side the player clicked.

import { circ, line, ring } from './paint.js';

export function drawFoundMarker(ctx, x, y, pulse) {
  const r = 34 + Math.sin(pulse * 4) * 2;
  ring(ctx, x, y, r + 5, 'rgba(46,196,182,0.45)', 9);
  ring(ctx, x, y, r, '#2ec4b6', 6);
  circ(ctx, x + r * 0.72, y - r * 0.72, 15, '#2ec4b6');
  line(ctx, x + r * 0.72 - 7, y - r * 0.72, x + r * 0.72 - 2, y - r * 0.72 + 6, '#ffffff', 5);
  line(ctx, x + r * 0.72 - 2, y - r * 0.72 + 6, x + r * 0.72 + 8, y - r * 0.72 - 6, '#ffffff', 5);
}

export function drawWrongFlash(ctx, x, y, age) {
  const alpha = Math.max(0, 1 - age * 2.2);
  ctx.save();
  ctx.globalAlpha = alpha;
  ring(ctx, x, y, 26 + age * 30, '#ff6b5e', 7);
  line(ctx, x - 13, y - 13, x + 13, y + 13, '#ff6b5e', 8);
  line(ctx, x + 13, y - 13, x - 13, y + 13, '#ff6b5e', 8);
  ctx.restore();
}

export function drawKeyboardCursor(ctx, x, y, pulse) {
  const r = 30 + Math.sin(pulse * 5) * 3;
  ctx.save();
  ctx.setLineDash([10, 8]);
  ring(ctx, x, y, r, '#ffd93d', 5);
  ctx.restore();
  circ(ctx, x, y, 5, '#ffd93d');
}
