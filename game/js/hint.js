// hint.js — limited hints. A hint pulses a soft spotlight over the
// quadrant of one remaining difference without giving it away exactly.

import { ring } from './paint.js';

export const HINTS_PER_SCENE = 3;
export const HINT_SECONDS = 2.6;

export function pickHintTarget(scene, found) {
  // Deterministic: the first unfound difference in registry order.
  for (let i = 0; i < scene.differences.length; i++) {
    if (!found.has(i)) return i;
  }
  return -1;
}

export function drawHintPulse(ctx, x, y, age) {
  const t = age / HINT_SECONDS;
  if (t >= 1) return;
  const fade = Math.sin(Math.min(1, t) * Math.PI);
  ctx.save();
  ctx.globalAlpha = 0.25 + fade * 0.55;
  const grad = ctx.createRadialGradient(x, y, 8, x, y, 110);
  grad.addColorStop(0, 'rgba(255,217,61,0.55)');
  grad.addColorStop(1, 'rgba(255,217,61,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.setLineDash([14, 10]);
  ring(ctx, x, y, 78 + Math.sin(age * 7) * 8, '#ffd93d', 6);
  ctx.restore();
}
