// audio.js — tiny WebAudio blips, no audio assets. Sound starts only
// after the first user gesture, as browsers require.

let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function blip(freq, delay, length, type = 'sine', gain = 0.12) {
  if (!enabled) return;
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + delay;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.001, start + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + length + 0.02);
}

export function soundFound(streak) {
  const base = 660 + Math.min(streak, 8) * 45;
  blip(base, 0, 0.16);
  blip(base * 1.335, 0.09, 0.22);
}

export function soundWrong() {
  blip(196, 0, 0.22, 'triangle', 0.14);
  blip(147, 0.1, 0.26, 'triangle', 0.12);
}

export function soundHint() {
  blip(1046, 0, 0.14);
  blip(1318, 0.1, 0.18);
}

export function soundSceneComplete() {
  [523, 659, 784, 1046].forEach((f, i) => blip(f, i * 0.12, 0.3));
}

export function soundWin() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => blip(f, i * 0.14, 0.36));
}

export function toggleSound() {
  enabled = !enabled;
  return enabled;
}

export function soundEnabled() {
  return enabled;
}
