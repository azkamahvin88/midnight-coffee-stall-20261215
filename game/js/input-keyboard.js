// input-keyboard.js — full keyboard play: arrows move a cursor over
// the active panel, Tab swaps panels, Enter/Space marks, H hints,
// M toggles the magnifier.

export function attachKeyboard(state, actions) {
  window.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 42 : 18;
    switch (event.key) {
      case 'ArrowLeft':
        state.cursor.x = Math.max(20, state.cursor.x - step);
        state.cursorVisible = true;
        event.preventDefault();
        break;
      case 'ArrowRight':
        state.cursor.x = Math.min(584, state.cursor.x + step);
        state.cursorVisible = true;
        event.preventDefault();
        break;
      case 'ArrowUp':
        state.cursor.y = Math.max(20, state.cursor.y - step);
        state.cursorVisible = true;
        event.preventDefault();
        break;
      case 'ArrowDown':
        state.cursor.y = Math.min(500, state.cursor.y + step);
        state.cursorVisible = true;
        event.preventDefault();
        break;
      case 'Tab':
        state.cursorPanel = state.cursorPanel === 0 ? 1 : 0;
        state.cursorVisible = true;
        event.preventDefault();
        break;
      case 'Enter':
      case ' ':
        if (state.phase === 'playing') {
          actions.mark(state.cursorPanel, state.cursor.x, state.cursor.y);
        } else {
          actions.advance();
        }
        event.preventDefault();
        break;
      case 'h':
      case 'H':
        actions.useHint();
        break;
      case 'm':
      case 'M':
        actions.toggleMagnifier();
        break;
      default:
        break;
    }
  });
}
