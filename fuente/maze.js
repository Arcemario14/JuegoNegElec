// Dungeon roguelike: tres cámaras de combate conectadas por pasillos estrechos.
// Las puertas de paso las abre main.js cuando se despeja cada cámara.
export function maze(level, seed) {
  const width = 31,
    height = 11,
    grid = Array.from({ length: height }, () => Array(width).fill(1)),
    rooms = [
      { id: 0, x1: 1, x2: 8, z1: 2, z2: 8, center: [4, 5] },
      { id: 1, x1: 11, x2: 18, z1: 2, z2: 8, center: [14, 5] },
      { id: 2, x1: 21, x2: 28, z1: 2, z2: 8, center: [24, 5] },
    ];
  for (const room of rooms)
    for (let z = room.z1; z <= room.z2; z++)
      for (let x = room.x1; x <= room.x2; x++) grid[z][x] = 0;
  for (const [x1, x2] of [[9, 10], [19, 20]])
    for (let x = x1; x <= x2; x++) grid[5][x] = 0;

  // Reproducible room contents can use this seed in the game layer.
  let randomSeed = (seed ^ Math.imul(level, 0x45d9f3b)) >>> 0;
  function random() {
    randomSeed = (Math.imul(1664525, randomSeed) + 1013904223) >>> 0;
    return randomSeed / 4294967296;
  }
  const cells = [],
    queue = [rooms[0].center],
    seen = new Set();
  for (let i = 0; i < queue.length; i++) {
    const [x, z] = queue[i], key = `${x},${z}`;
    if (seen.has(key) || grid[z]?.[x] !== 0) continue;
    seen.add(key);
    cells.push([x, z]);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
      queue.push([x + dx, z + dz]);
  }
  return { grid, cells, rooms, random };
}
