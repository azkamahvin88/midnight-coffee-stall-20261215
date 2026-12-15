// main.js — Midnight Coffee Stall engine: state, HUD, panels, input,
// magnifier, shot modes for screenshots, scene flow and the win screen.

import { SCENES, TOTAL_DIFFERENCES, hitDifference } from './differences.js';
import { drawStall } from './scenes-stall.js';
import { drawCounter } from './scenes-counter.js';
import { drawSeating } from './scenes-seating.js';
import { drawKitchen } from './scenes-kitchen.js';
import { drawFoundMarker, drawKeyboardCursor, drawWrongFlash } from './markers.js';
import { HINTS_PER_SCENE, HINT_SECONDS, drawHintPulse, pickHintTarget } from './hint.js';
import { SCENE_SECONDS, WRONG_PENALTY_SECONDS, formatClock, timerColor, timerFraction } from './timer.js';
import { attachKeyboard } from './input-keyboard.js';
import {
  soundEnabled, soundFound, soundHint, soundSceneComplete, soundWin,
  soundWrong, toggleSound,
} from './audio.js';
import { AMBER, CORAL, CREAM, INK, TEAL, circ, fillRR, line, rr, star, text } from './paint.js';

const DRAWERS = [drawStall, drawCounter, drawSeating, drawKitchen];
const W = 1280;
const H = 720;
const PANEL_Y = 118;
const PANEL_X = [24, 652];
const PANEL_W = 604;
const PANEL_H = 520;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  hintsLeft: HINTS_PER_SCENE,
  secondsLeft: SCENE_SECONDS,
  phase: 'playing', // playing | sceneDone | won | timeUp
  magnifier: false,
  mouse: { x: -100, y: -100 },
  cursor: { x: 302, y: 260 },
  cursorPanel: 0,
  cursorVisible: false,
  hint: null, // { index, age }
  wrong: null, // { panel, x, y, age }
  shake: 0,
  toast: '',
  toastAge: 99,
  totalFound: 0,
  startedAt: performance.now(),
  shotMode: false,
};

function scene() {
  return SCENES[state.sceneIndex];
}

function remain() {
  return scene().differences.length - state.found.size;
}

function startScene(index) {
  state.sceneIndex = index;
  state.found = new Set();
  state.hintsLeft = HINTS_PER_SCENE;
  state.secondsLeft = SCENE_SECONDS;
  state.phase = 'playing';
  state.hint = null;
  state.wrong = null;
  state.toast = `${scene().name} — find ${scene().differences.length} differences!`;
  state.toastAge = 0;
}

function mark(panel, px, py) {
  if (state.phase !== 'playing') return;
  const hit = hitDifference(scene(), state.found, px, py);
  if (hit >= 0) {
    state.found.add(hit);
    state.totalFound += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.toast = `${scene().differences[hit].label}  +${gained}`;
    state.toastAge = 0;
    if (state.hint && state.hint.index === hit) state.hint = null;
    soundFound(state.streak);
    if (remain() === 0) {
      const bonus = Math.ceil(state.secondsLeft) * 2;
      state.score += bonus;
      if (state.sceneIndex === SCENES.length - 1) {
        state.phase = 'won';
        soundWin();
      } else {
        state.phase = 'sceneDone';
        soundSceneComplete();
      }
      state.toast = `Scene complete! Time bonus +${bonus}`;
      state.toastAge = 0;
    }
  } else {
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - WRONG_PENALTY_SECONDS);
    state.wrong = { panel, x: px, y: py, age: 0 };
    state.shake = 0.35;
    state.toast = `Not there — minus ${WRONG_PENALTY_SECONDS} seconds!`;
    state.toastAge = 0;
    soundWrong();
  }
}

function useHint() {
  if (state.phase !== 'playing' || state.hintsLeft <= 0) return;
  const target = pickHintTarget(scene(), state.found);
  if (target < 0) return;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hint = { index: target, age: 0 };
  state.toast = 'Hint: look inside the glowing ring…';
  state.toastAge = 0;
  soundHint();
}

function advance() {
  if (state.phase === 'sceneDone') startScene(state.sceneIndex + 1);
  else if (state.phase === 'won' || state.phase === 'timeUp') {
    state.score = 0;
    state.streak = 0;
    state.totalFound = 0;
    startScene(0);
  }
}

const actions = {
  mark,
  advance,
  useHint,
  toggleMagnifier() {
    state.magnifier = !state.magnifier;
  },
};
attachKeyboard(state, actions);

// ---- layout helpers -------------------------------------------------

const BUTTONS = [
  { id: 'hint', x: 24, label: () => `Hint (${state.hintsLeft} left)` },
  { id: 'magnifier', x: 224, label: () => (state.magnifier ? 'Magnifier: ON' : 'Magnifier: off') },
  { id: 'restart', x: 464, label: () => 'Restart scene' },
  { id: 'sound', x: 664, label: () => (soundEnabled() ? 'Sound: ON' : 'Sound: off') },
];
const BUTTON_Y = 652;
const BUTTON_W = 188;
const BUTTON_H = 52;

function drawHud(now) {
  fillRR(ctx, 0, 0, W, 106, 0, '#101c3a');
  text(ctx, 'MIDNIGHT COFFEE STALL', 24, 30, 30, '#ffd93d', 'left');
  text(ctx, `Scene ${state.sceneIndex + 1}/4 · ${scene().name}`, 24, 72, 24, CREAM, 'left');

  // Big remain counter in the middle — readable at thumbnail size.
  fillRR(ctx, 452, 10, 376, 86, 16, '#1d2c52');
  text(
    ctx,
    `${state.found.size} of ${scene().differences.length} found`,
    640, 38, 34, '#ffffff',
  );
  text(ctx, `${remain()} remain`, 640, 76, 28, remain() === 0 ? TEAL : AMBER);

  // Timer bar + clock on the right.
  text(ctx, formatClock(state.secondsLeft), 1180, 34, 40, timerColor(state.secondsLeft), 'right');
  fillRR(ctx, 896, 62, 360, 18, 9, '#2a3a63');
  const frac = timerFraction(state.secondsLeft);
  if (frac > 0) fillRR(ctx, 896, 62, 360 * frac, 18, 9, timerColor(state.secondsLeft));
  text(ctx, `Score ${state.score}`, 896, 30, 24, CREAM, 'left');
  if (state.streak >= 2) {
    star(ctx, 1146, 92, 12, AMBER);
    text(ctx, `Streak x${state.streak}`, 1256, 93, 22, AMBER, 'right');
  }
  void now;
}

function drawPanel(panel, now) {
  const ox = PANEL_X[panel];
  const oy = PANEL_Y;
  ctx.save();
  rr(ctx, ox, oy, PANEL_W, PANEL_H, 18);
  ctx.clip();
  DRAWERS[state.sceneIndex](ctx, ox, oy, panel === 1);
  for (const index of state.found) {
    const d = scene().differences[index];
    drawFoundMarker(ctx, ox + d.x, oy + d.y, now / 1000);
    if (d.alt) drawFoundMarker(ctx, ox + d.alt.x, oy + d.alt.y, now / 1000);
  }
  if (state.hint) {
    const d = scene().differences[state.hint.index];
    drawHintPulse(ctx, ox + d.x, oy + d.y, state.hint.age);
  }
  if (state.wrong && state.wrong.panel === panel) {
    drawWrongFlash(ctx, ox + state.wrong.x, oy + state.wrong.y, state.wrong.age);
  }
  if (state.cursorVisible && state.cursorPanel === panel && state.phase === 'playing') {
    drawKeyboardCursor(ctx, ox + state.cursor.x, oy + state.cursor.y, now / 1000);
  }
  ctx.restore();
  ctx.strokeStyle = panel === 0 ? TEAL : AMBER;
  ctx.lineWidth = 5;
  rr(ctx, ox, oy, PANEL_W, PANEL_H, 18);
  ctx.stroke();
  fillRR(ctx, ox + 14, oy + 12, 118, 36, 18, panel === 0 ? TEAL : AMBER);
  text(ctx, panel === 0 ? 'ORIGINAL' : 'CHANGED', ox + 73, oy + 31, 19, INK);
}

function drawFooter() {
  fillRR(ctx, 0, 644, W, 76, 0, '#101c3a');
  for (const button of BUTTONS) {
    const active = button.id === 'magnifier' && state.magnifier;
    fillRR(ctx, button.x, BUTTON_Y, BUTTON_W, BUTTON_H, 14, active ? TEAL : '#22345e');
    text(ctx, button.label(), button.x + BUTTON_W / 2, BUTTON_Y + 27, 21, active ? INK : CREAM);
  }
  text(ctx, 'Click either picture where they differ', 1256, 666, 19, '#9fb4c8', 'right');
  text(ctx, 'Arrows + Enter · H hint · M magnifier', 1256, 692, 19, '#9fb4c8', 'right');
  if (state.toastAge < 3.2 && state.toast) {
    const alpha = state.toastAge > 2.6 ? 1 - (state.toastAge - 2.6) / 0.6 : 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    const w = Math.min(900, 60 + state.toast.length * 13);
    fillRR(ctx, 640 - w / 2, 586, w, 48, 24, 'rgba(16,28,58,0.92)');
    text(ctx, state.toast, 640, 611, 23, '#ffd93d');
    ctx.restore();
  }
}

function drawOverlay() {
  if (state.phase === 'playing') return;
  ctx.fillStyle = 'rgba(10,16,34,0.62)';
  ctx.fillRect(0, 106, W, 538);
  const boxW = 640;
  const boxH = 330;
  const bx = 640 - boxW / 2;
  const by = 372 - boxH / 2;
  fillRR(ctx, bx, by, boxW, boxH, 26, '#16264a');
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 5;
  rr(ctx, bx, by, boxW, boxH, 26);
  ctx.stroke();
  if (state.phase === 'won') {
    star(ctx, 640, by + 58, 30, '#ffd93d');
    text(ctx, 'WARUNG MASTER!', 640, by + 122, 46, '#ffd93d');
    text(ctx, `All ${TOTAL_DIFFERENCES} differences found across 4 scenes`, 640, by + 168, 25, CREAM);
    text(ctx, `Final score ${state.score} · Best streak x${state.bestStreak}`, 640, by + 206, 25, TEAL);
    fillRR(ctx, 640 - 170, by + 238, 340, 60, 18, TEAL);
    text(ctx, 'Play again', 640, by + 269, 27, INK);
  } else if (state.phase === 'sceneDone') {
    text(ctx, `${scene().name} — complete!`, 640, by + 84, 42, '#ffd93d');
    text(ctx, `${scene().differences.length} of ${scene().differences.length} found · Score ${state.score}`, 640, by + 140, 26, CREAM);
    text(ctx, `Next: ${SCENES[state.sceneIndex + 1].name}`, 640, by + 186, 25, AMBER);
    fillRR(ctx, 640 - 170, by + 224, 340, 60, 18, TEAL);
    text(ctx, 'Next scene →', 640, by + 255, 27, INK);
  } else if (state.phase === 'timeUp') {
    text(ctx, 'Time up!', 640, by + 84, 46, CORAL);
    text(ctx, `${remain()} differences were still hiding in ${scene().name}.`, 640, by + 144, 25, CREAM);
    text(ctx, `Score ${state.score}`, 640, by + 188, 25, TEAL);
    fillRR(ctx, 640 - 170, by + 224, 340, 60, 18, TEAL);
    text(ctx, 'Try again', 640, by + 255, 27, INK);
  }
}

function drawMagnifier() {
  if (!state.magnifier || state.phase !== 'playing') return;
  const { x, y } = state.mouse;
  const panel = x >= PANEL_X[1] ? 1 : 0;
  const ox = PANEL_X[panel];
  if (x < ox || x > ox + PANEL_W || y < PANEL_Y || y > PANEL_Y + PANEL_H) return;
  const radius = 104;
  const zoom = 1.9;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#101c3a';
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.translate(x, y);
  ctx.scale(zoom, zoom);
  ctx.translate(-x, -y);
  DRAWERS[state.sceneIndex](ctx, ox, PANEL_Y, panel === 1);
  for (const index of state.found) {
    const d = scene().differences[index];
    drawFoundMarker(ctx, ox + d.x, PANEL_Y + d.y, performance.now() / 1000);
  }
  ctx.restore();
  ctx.strokeStyle = '#ffd93d';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, x + radius * 0.72, y + radius * 0.72, x + radius * 1.18, y + radius * 1.18, '#8a5a33', 17);
  circ(ctx, x, y, 4, '#ffd93d');
}

function render(now) {
  ctx.save();
  if (state.shake > 0) {
    const s = state.shake * 22;
    ctx.translate(Math.sin(now / 18) * s, 0);
  }
  ctx.fillStyle = '#0b1428';
  ctx.fillRect(-30, 0, W + 60, H);
  drawHud(now);
  drawPanel(0, now);
  drawPanel(1, now);
  drawFooter();
  drawOverlay();
  drawMagnifier();
  ctx.restore();
}

// ---- input ----------------------------------------------------------

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('pointermove', (event) => {
  state.mouse = canvasPoint(event);
});

canvas.addEventListener('pointerdown', (event) => {
  const p = canvasPoint(event);
  state.mouse = p;
  if (state.phase !== 'playing') {
    advance();
    return;
  }
  for (const button of BUTTONS) {
    if (p.x >= button.x && p.x <= button.x + BUTTON_W && p.y >= BUTTON_Y && p.y <= BUTTON_Y + BUTTON_H) {
      if (button.id === 'hint') useHint();
      else if (button.id === 'magnifier') actions.toggleMagnifier();
      else if (button.id === 'restart') startScene(state.sceneIndex);
      else if (button.id === 'sound') toggleSound();
      return;
    }
  }
  for (let panel = 0; panel < 2; panel++) {
    const ox = PANEL_X[panel];
    if (p.x >= ox && p.x <= ox + PANEL_W && p.y >= PANEL_Y && p.y <= PANEL_Y + PANEL_H) {
      state.cursorPanel = panel;
      state.cursor.x = p.x - ox;
      state.cursor.y = p.y - PANEL_Y;
      mark(panel, p.x - ox, p.y - PANEL_Y);
      return;
    }
  }
});

// ---- shot modes (real game state, timer frozen) ---------------------

function applyShotMode() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return;
  state.shotMode = true;
  if (shot === '1') {
    // Cover: Counter Close-Up mid-game, 4 found, 7 remain.
    startScene(1);
    state.found = new Set([0, 2, 4, 7]);
    state.totalFound = 4;
    state.score = 1240;
    state.streak = 4;
    state.bestStreak = 4;
    state.hintsLeft = 2;
    state.secondsLeft = 132;
    state.toast = 'Second mug turns purple  +175';
    state.toastAge = 0.4;
  } else if (shot === '2') {
    startScene(0);
    state.found = new Set([0, 3]);
    state.totalFound = 2;
    state.score = 225;
    state.streak = 2;
    state.secondsLeft = 168;
    state.toast = 'The middle lamp goes dark  +125';
    state.toastAge = 0.4;
  } else if (shot === '3') {
    startScene(3);
    state.found = new Set([0, 1, 2, 4, 6]);
    state.totalFound = 5;
    state.score = 2875;
    state.streak = 5;
    state.bestStreak = 6;
    state.hintsLeft = 1;
    state.secondsLeft = 96;
    state.hint = { index: 7, age: 0.9 };
    state.toast = 'Hint: look inside the glowing ring…';
    state.toastAge = 0.4;
  } else if (shot === '4') {
    startScene(3);
    state.found = new Set(scene().differences.map((_, i) => i));
    state.totalFound = TOTAL_DIFFERENCES;
    state.score = 5120;
    state.streak = 8;
    state.bestStreak = 9;
    state.hintsLeft = 1;
    state.secondsLeft = 74;
    state.phase = 'won';
    state.toast = '';
    state.toastAge = 99;
  }
}

// ---- main loop ------------------------------------------------------

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!state.shotMode && state.phase === 'playing') {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      state.phase = 'timeUp';
      soundWrong();
    }
  }
  if (state.hint) {
    state.hint.age += dt;
    if (state.hint.age > HINT_SECONDS) state.hint = null;
  }
  if (state.wrong) {
    state.wrong.age += dt;
    if (state.wrong.age > 0.6) state.wrong = null;
  }
  state.shake = Math.max(0, state.shake - dt);
  state.toastAge += dt;
  render(now);
  requestAnimationFrame(frame);
}

startScene(0);
applyShotMode();
requestAnimationFrame(frame);
