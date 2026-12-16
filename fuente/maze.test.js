import { maze } from "./maze.js";
import assert from "node:assert/strict";
for (let i = 1; i <= 41; i++)
  for (let s = 1; s <= 100; s++) {
    let { grid, cells } = maze(i, s);
    assert.equal(grid.flat().filter((v) => !v).length, cells.length);
    assert.ok(cells.length >= 49);
    assert.deepEqual(cells, maze(i, s).cells);
  }
