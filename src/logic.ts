export type Board = number[][];
export type Dir = 'left' | 'right' | 'up' | 'down';

export function slideRow(row: number[]): { row: number[]; gained: number } {
  const nums = row.filter(n => n);
  const out: number[] = [];
  let gained = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === nums[i + 1]) {
      out.push(nums[i] * 2);
      gained += nums[i] * 2;
      i++;
    } else out.push(nums[i]);
  }
  while (out.length < row.length) out.push(0);
  return { row: out, gained };
}

const transpose = (b: Board): Board => b[0].map((_, i) => b.map(r => r[i]));
const mirror = (b: Board): Board => b.map(r => [...r].reverse());

export function move(board: Board, dir: Dir) {
  let b = dir === 'up' || dir === 'down' ? transpose(board) : board;
  const flip = dir === 'right' || dir === 'down';
  if (flip) b = mirror(b);
  let gained = 0;
  b = b.map(r => {
    const s = slideRow(r);
    gained += s.gained;
    return s.row;
  });
  if (flip) b = mirror(b);
  if (dir === 'up' || dir === 'down') b = transpose(b);
  const changed = b.some((r, y) => r.some((v, x) => v !== board[y][x]));
  return { board: b, gained, changed };
}

export function addTile(board: Board, random: () => number = Math.random): Board {
  const free = board.flatMap((r, y) => r.flatMap((v, x) => (v ? [] : [[y, x]])));
  const b = board.map(r => [...r]);
  if (free.length) {
    const [y, x] = free[Math.floor(random() * free.length)];
    b[y][x] = random() < 0.9 ? 2 : 4;
  }
  return b;
}

export const canMove = (b: Board): boolean =>
  (['left', 'right', 'up', 'down'] as Dir[]).some(d => move(b, d).changed);
