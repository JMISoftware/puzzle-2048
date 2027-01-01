import { Board, Dir, move, addTile, canMove } from './logic.js';

const grid = document.querySelector<HTMLElement>('#grid')!;
const info = document.querySelector<HTMLElement>('#info')!;
let board: Board, score: number, previous: { board: Board; score: number } | null;

function loadBest(): number {
  try { return Number(localStorage.getItem('best2048')) || 0; } catch { return 0; }
}
let best = loadBest();

function render() {
  grid.replaceChildren(...board.flat().map(v => {
    const cell = document.createElement('div');
    cell.textContent = v ? String(v) : '';
    if (v) cell.style.background = `hsl(${50 - Math.log2(v) * 12} 85% 60%)`;
    return cell;
  }));
  info.textContent = `Puntos: ${score} · Récord: ${best}` + (canMove(board) ? '' : ' · Fin del juego');
}

function reset() {
  board = addTile(addTile(Array.from({ length: 4 }, () => [0, 0, 0, 0])));
  score = 0;
  previous = null;
  render();
}

function play(dir: Dir) {
  const result = move(board, dir);
  if (!result.changed) return;
  previous = { board, score };
  board = addTile(result.board);
  score += result.gained;
  best = Math.max(best, score);
  try { localStorage.setItem('best2048', String(best)); } catch { /* sin almacenamiento */ }
  render();
}

let start: PointerEvent | null = null;
grid.addEventListener('pointerdown', e => { start = e; });
grid.addEventListener('pointerup', e => {
  if (!start) return;
  const dx = e.clientX - start.clientX, dy = e.clientY - start.clientY;
  start = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;
  play(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
});
addEventListener('keydown', e => {
  const dir = ({ ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' } as Record<string, Dir>)[e.key];
  if (dir) { e.preventDefault(); play(dir); }
});
document.querySelector('#new')!.addEventListener('click', reset);
document.querySelector('#undo')!.addEventListener('click', () => {
  if (!previous) return;
  ({ board, score } = previous);
  previous = null;
  render();
});
reset();
