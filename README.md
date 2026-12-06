# Rubik's Cube solver — make.fun rubiks-cube-solver-01-run-20261206

Kociemba two-phase solver. `cube.mjs` / `twophase.mjs` are the cubejs 1.3.2
implementation (MIT, see NOTICE; original copyright Petri Lehtinen 2013-2017
and Ludovic Fernandez 2018), with one change: `solve()` accepts a move
ordering so the driver can try several orderings. `main.ts` is our driver: it
takes a guaranteed first solution (max 22 moves), then keeps searching for
shorter ones under a fixed move ordering with a fixed node budget
(20M nodes), keeping the shortest. Node budgets only — no clock —
so repeated runs are byte-identical.

Run locally on the practice set:

    MAKEFUN_INPUT_DIR=../kit/rubiks-cube-solver-01-run-20261206-kit/practice/input \
    MAKEFUN_OUTPUT_DIR=out node main.ts

Repo name: `rubiks-cube-solver-02` (under allenMe3, created after
2026-12-06T00:00:00Z). Payout wallet: 84dQBfYhuow1Ft6qhjuVyd9Q43KyUYgg7faYspozA85b.
