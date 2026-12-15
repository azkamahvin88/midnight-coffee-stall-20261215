// timer.js — per-scene countdown, wrong-click penalty and formatting.

export const SCENE_SECONDS = 180;
export const WRONG_PENALTY_SECONDS = 5;

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${m}:${String(rest).padStart(2, '0')}`;
}

export function timerFraction(secondsLeft) {
  return Math.max(0, Math.min(1, secondsLeft / SCENE_SECONDS));
}

export function timerColor(secondsLeft) {
  if (secondsLeft <= 20) return '#ff6b5e';
  if (secondsLeft <= 45) return '#ffb84d';
  return '#2ec4b6';
}
