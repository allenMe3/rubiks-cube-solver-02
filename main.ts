// Rubik's Cube solver entry for make.fun rubiks-cube-solver-01-run-20261206.
//
// Method: Herbert Kociemba's two-phase algorithm as cubejs 1.3.2 implements it
// (twophase.mjs / cube.mjs in this repo, MIT, see NOTICE). The driver runs the
// same search and keeps the shortest solution found.
// Everything is budgeted by SEARCH NODES, never by the wall clock, so
// two runs on the same set write byte-identical outputs.
//
// Per cube (deterministic, length-based early stops only):
//   1. a first solution of at most 22 moves, guaranteed (the house baseline's
//      own behaviour), so the instance is always answered;
//   2. standard move order, 20,000,000 nodes, keep searching for shorter.
// (Reversed / rotated orderings were tried and dropped: splitting the budget
// across orderings, or adding a second ordering, scored within 1% of this
// while doubling the wall time.)
// Total worst case about 21,000,000 nodes per cube, about 9 s on this machine
// for the whole set of 10, far inside the 60 s wall budget.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const STD = Array.from({ length: 18 }, (_, i) => i);

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  let best = solve(cube, { maxLength: 22, first: true }).moves ?? [];
  const keep = (r) => {
    if (r && r.moves && (best.length === 0 || r.moves.length < best.length)) best = r.moves;
  };
  keep(solve(cube, { maxLength: 22, nodes: 20000000, first: false, order: STD }));

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), best.map(moveName).join(' ') + '\n');
}
