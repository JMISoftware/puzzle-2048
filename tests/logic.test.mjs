import test from 'node:test';
import assert from 'node:assert/strict';
import { slideRow, move, canMove } from '../public/js/logic.js';

test('cada ficha se fusiona una sola vez por jugada', () => {
  assert.deepEqual(slideRow([2, 2, 2, 2]), { row: [4, 4, 0, 0], gained: 8 });
});

test('mueve hacia abajo', () => {
  const r = move([[2, 0], [2, 0]], 'down');
  assert.deepEqual(r.board, [[0, 0], [4, 0]]);
  assert.equal(r.changed, true);
});

test('detecta el fin del juego', () => {
  assert.equal(canMove([[2, 4], [4, 2]]), false);
});
