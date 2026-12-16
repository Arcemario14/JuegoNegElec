import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
export const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(48, 1, 0.1, 100),
  renderer = new T.WebGLRenderer({ antialias: true });
document.body.append(renderer.domElement);
renderer.setPixelRatio(
  Math.min(devicePixelRatio, navigator.maxTouchPoints ? 1 : 1.5),
);
onresize = () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
};
onresize();
export const orbit = new OrbitControls(camera, renderer.domElement);
orbit.mouseButtons = { MIDDLE: T.MOUSE.ROTATE };
orbit.enablePan = false;
orbit.minDistance = 5;
orbit.maxDistance = 24;
orbit.maxPolarAngle = 1.05;
orbit.minPolarAngle = 0.12;
const cube = new T.BoxGeometry(),
  gem = new T.OctahedronGeometry(),
  ring = new T.TorusGeometry(1, 0.065, 8, 32),
  materials = new Map();
function mat(color, lit = true) {
  let key = color + "_" + lit;
  if (!materials.has(key))
    materials.set(
      key,
      lit
        ? new T.MeshStandardMaterial({ color })
        : new T.MeshBasicMaterial({ color }),
    );
  return materials.get(key);
}
function piece(parent, color, x, y, z, w, h, d, geo = cube, lit = true) {
  let m = new T.Mesh(geo, mat(color, lit));
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  parent.add(m);
  return m;
}
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
const stone = new RoundedBoxGeometry(1, 1, 1, 1, 0.055),
  sphere = new T.IcosahedronGeometry(1, 1),
  cone = new T.ConeGeometry(1, 1, 6),
  gold = 0xffbc50,
  ice = 0x46faff;
const canvas = document.createElement("canvas");
canvas.width = canvas.height = 128;
const ctx = canvas.getContext("2d"),
  grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
for (let [s, c] of [
  [0, "#ffffffff"],
  [0.18, "#ffffffaa"],
  [0.5, "#ffffff33"],
  [1, "#ffffff00"],
])
  grad.addColorStop(s, c);
ctx.fillStyle = grad;
ctx.fillRect(0, 0, 128, 128);
const halo = new T.CanvasTexture(canvas),
  sprites = new Map();
function glow(parent, x, y, z, c, size) {
  if (!sprites.has(c))
    sprites.set(
      c,
      new T.SpriteMaterial({
        map: halo,
        color: c,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        opacity: 0.8,
      }),
    );
  let m = new T.Sprite(sprites.get(c));
  m.scale.setScalar(size);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
function group(parent, x = 0, y = 0, z = 0) {
  let g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
let motes = [],
  fx = [],
  accent,
  biome;
export function build(grid, tint, index) {
  scene.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
  });
  scene.clear();
  biome = index;
  accent = [0x45eaff, 0x73ff9b, 0xff641c, 0xc699ff, gold][index];
  fx = [];
  motes = [];
  const voidColor = [0x21183e, 0x073937, 0x551626, 0x241b58, 0x452741][index];
  scene.background = new T.Color(voidColor);
  scene.fog = new T.FogExp2(voidColor, 0.035);
  scene.add(new T.HemisphereLight(0xd6edff, 0x8770bd, 1.33));
  let sun = new T.DirectionalLight(tint, 2.1);
  sun.position.set(-4, 8, -5);
  scene.add(sun);
  let batches = new Map(),
    dummy = new T.Object3D();
  function put(geo, c, x, y, z, w, h, d, rot = 0, lit = true) {
    let key = geo.id + "_" + lit;
    if (geo === stone && grid.length > 12) {
      geo = cube;
      key = geo.id + "_" + lit;
    }
    if (!batches.has(key)) batches.set(key, { geo, lit, arr: [] });
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, 0, rot);
    dummy.updateMatrix();
    batches.get(key).arr.push([dummy.matrix.clone(), new T.Color(c)]);
  }
  let seed = 77;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  grid.forEach((row, j) =>
    row.forEach((wall, i) => {
      let x = i * 3,
        z = j * 3;
      if (!wall) {
        put(cube, 0x191729, x, -0.26, z, 3, 0.34, 3);
        for (let u of [-1, 0, 1])
          for (let v of [-1, 0, 1]) {
            let shade = 1 + rand() * 0.26;
            if (grid[j + v][i] || grid[j][i + u]) shade *= 0.61;
            put(
              stone,
              new T.Color(
                [0x55527a, 0x44756a, 0x714448, 0x7577a2, 0x746075][index],
              ).multiplyScalar(shade),
              x + u,
              -0.108,
              z + v,
              0.986,
              0.21,
              0.986,
            );
            if (rand() < 0.15)
              put(gem, 0x9990ae, x + u, 0.012, z + v, 0.12, 0.05, 0.084);
          }
        return;
      }
      if (i % 2 || j % 2) {
        if (index === 0) {
          put(stone, 0x494360, x, 1.56, z, 1.1, 0.3, 2.15);
          put(cube, 0xc3a064, x, 1.73, z, 0.11, 0.05, 1.45);
          put(cube, 0xc3a064, x, 1.73, z - 0.31, 0.7, 0.05, 0.11);
          for (let a of [-1, 1]) {
            put(cube, 0xffdfab, x + a * 0.75, 1.61, z, 0.15, 0.48, 0.15);
            put(
              gem,
              0xff972e,
              x + a * 0.75,
              1.98,
              z,
              0.09,
              0.21,
              0.09,
              0,
              false,
            );
          }
        } else if (index === 1) {
          for (let k = 0; k < 6; k++)
            put(
              sphere,
              [0x29704e, 0x449e5a, 0x85bd52][k % 3],
              x + rand() * 2 - 1,
              1.57,
              z + rand() * 2 - 1,
              0.62,
              0.56,
              0.65,
            );
        } else if (index === 2) {
          put(cube, 0xff5413, x, 1.41, z, 2.66, 0.06, 2.63, 0, false);
          for (let a of [-1, 1])
            for (let b of [-1, 1])
              put(
                cone,
                0x321f3d,
                x + a * 0.86,
                1.78,
                z + b * 0.86,
                0.62,
                0.78 + rand(),
                0.63,
              );
          put(cube, 0xffca58, x, 1.46, z, 0.2, 0.04, 2.48, 0, false);
        } else if (index === 3) {
          for (let k = -2; k <= 2; k++)
            put(
              gem,
              k % 2 ? 0x84eaff : 0xe8ebff,
              x + k * 0.42,
              1.58,
              z,
              0.32,
              rand() + 0.42,
              0.38,
              -k * 0.22,
            );
        } else {
          put(ring, gold, x, 1.68, z, 0.68, 0.68, 0.68, 0.2, false);
          put(gem, 0xf578ff, x, 1.77, z, 0.24, 0.48, 0.22, 0, false);
        }
      }
      let base = [0x39325b, 0x22504c, 0x4e293b, 0x4c5189, 0x514161][index];
      put(cube, 0x17162c, x, 0.54, z, 2.94, 1.16, 2.94);
      for (let a of [-0.75, 0.75])
        for (let b of [-0.75, 0.75]) {
          for (let l = 0; l < 3; l++)
            put(
              stone,
              new T.Color(base).multiplyScalar(0.62 + l * 0.38 + rand() * 0.25),
              x + a,
              0.2 + l * 0.415,
              z + b,
              1.485,
              0.406,
              1.485,
            );
          put(
            stone,
            new T.Color(base).multiplyScalar(2.1 + rand()),
            x + a,
            1.31,
            z + b,
            1.49,
            0.16,
            1.49,
          );
        }
      if (!(i % 2 || j % 2)) {
        for (let [y, w, h, c] of [
          [1.46, 1.49, 0.17, base],
          [1.57, 1.22, 0.08, 0xb37949],
          [1.72, 1.11, 0.25, base],
          [1.87, 1.23, 0.08, 0xe7a853],
        ])
          put(stone, c, x, y, z, w, h, w);
        if (index === 1) {
          for (let k = 0; k < 3; k++)
            put(
              cone,
              [0x105542, 0x208458, 0x69bc68][k],
              x,
              2.25 + k * 0.39,
              z,
              0.96 - k * 0.18,
              1.25,
              0.96 - k * 0.18,
            );
        } else {
          for (let k = -1; k <= 1; k++)
            put(
              gem,
              k ? accent : 0xffffff,
              x + k * 0.32,
              2.13,
              z,
              0.19,
              k ? 0.55 : 0.81,
              0.21,
              -k * 0.5,
              false,
            );
        }
        glow(scene, x, 2.46, z, accent, 2.8);
      } else {
        for (let k = 0; k < 9; k++)
          put(
            gem,
            index === 1 ? 0x89cf56 : base,
            x + rand() * 2.6 - 1.3,
            1.4,
            z + rand() * 2.6 - 1.3,
            0.14,
            rand() * 0.36,
            0.14,
            rand() - 0.5,
          );
        if (index === 2) put(cube, accent, x, 1.4, z, 0.07, 0.02, 3, 0, false);
      }
    }),
  );
  for (let { geo, lit, arr } of batches.values()) {
    let m = new T.InstancedMesh(geo, mat(0xffffff, lit), arr.length);
    arr.forEach(([matrix, c], i) => {
      m.setMatrixAt(i, matrix);
      m.setColorAt(i, c);
    });
    scene.add(m);
  }
  for (let i = 0; i < 92; i++)
    motes.push(
      glow(scene, 0, 0, 0, i % 3 ? accent : gold, 0.06 + rand() * 0.18),
    );
}
const palette = {
  G: gold,
  W: 0xfff5cf,
  C: ice,
  B: 0x107cc0,
  D: 0x171534,
  R: 0xff3851,
  P: 0xa246ff,
};
const weapons = [
  [
    "...W...",
    "..CWC..",
    "..CWC..",
    "..CWC..",
    "..CWC..",
    "..CWC..",
    "G.CWC.G",
    ".GGGGG.",
    "...B...",
    "...G...",
  ],
  [
    ".W...W.",
    "WWGGGWW",
    "WCGGGCW",
    "WC.G.CW",
    "W..G..W",
    "...G...",
    "...G...",
    "...G...",
  ],
  [
    ".G....",
    "..GC..",
    "..CCG.",
    "..C.GG",
    "..C..G",
    "..C.GG",
    "..CCG.",
    "..GC..",
    ".G....",
  ],
  [
    "..P..",
    ".PWP.",
    "G.P.G",
    ".GGG.",
    "..G..",
    "..P..",
    "..G..",
    "..G..",
    "..G..",
  ],
  ["...W", "..WW", ".WWC", ".WC.", "GGG.", ".B..", ".G.."],
  ["....GGG", "...GCCC", "...DGG.", "...DD..", "....D.."],
  ["..GGGGG.", ".GCCCCCC", ".GGGGGGG", "...DD...", "...DD..."],
  ["..GGG", ".GCCC", "GCDCG", ".DDD.", "..D.."],
  ["GGGGGGG", "GCCCCCG", "GCCCCCG", "GGGGGGG", "...DD.."],
  ["...R...", "..RRR..", ".RGRGR.", "..RRR..", "...D..."],
  ["..DD...", ".DCCD..", "DCCCCD.", ".DCCD..", "..DD..."],
  [".G....", "..GC..", "..CCG.", "..C.GG", "..C..G", "..C.GG", "..CCG.", "..GC..", ".G...."],
  ["..P..", ".PWP.", "G.P.G", ".GGG.", "..G..", "..P..", "..G..", "..G.."],
  ["...W", "..WW", ".WWC", ".WC.", "GGG.", ".B..", ".G.."],
  ["..GGGGG", ".GCCCCG", ".GGGGG.", "...DDD.", "...D.D."],
  ["...RRR...", "..RCCCCR..", ".RCCCCCCR.", "...GGGG...", "...DD.DD.."],
];
const weaponArt = [0, 1, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
function voxel(rows, parent, size, depth, enemy = false) {
  let cells = [];
  rows.forEach((r, y) =>
    [...r].forEach((ch, x) => {
      if (ch !== ".")
        cells.push([
          x - (r.length - 1) / 2,
          rows.length - y - 1,
          enemy && "CW".includes(ch) ? 0xff3949 : palette[ch],
        ]);
    }),
  );
  let mesh = new T.InstancedMesh(cube, mat(0xffffff, false), cells.length);
  cells.forEach(([x, y, c], i) => {
    mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(x, y, 0));
    mesh.setColorAt(i, new T.Color(c));
  });
  mesh.scale.set(size, size, depth);
  parent.add(mesh);
  return mesh;
}
export function equip(g, id) {
  if (g.weapon === id) return;
  g.weapon = id;
  g.blade.children.forEach((o) => {
    if (o.isInstancedMesh) o.dispose();
  });
  g.blade.clear();
  let blade = voxel(weapons[weaponArt[id] ?? 0], g.blade, 0.123, 0.105, !g.hero);
  blade.position.y = -0.16;
  glow(
    g.blade,
    0,
    0.76,
    0,
    g.hero
      ? [ice, gold, 0x67eaff, 0xffd46a, 0xff713c, 0xffc34c, 0x62d4ff, 0x9ffaff, 0xb454ff, 0xfff1cf, 0x69eaff, 0xff693f][id]
      : 0xff183d,
    0.82,
  );
}
export function actor(type, x, z, extra = 0) {
  let g = group(scene, x, 0, z);
  g.kind = type;
  function light(c, n) {
    let l = new T.PointLight(c, n, 6);
    l.position.y = 1.95;
    g.add(l);
  }
  if (type === "enemyShot") {
    piece(g, 0xff405c, 0, 0, 0, 0.34, 0.34, 0.48, gem, false);
    glow(g, 0, 0, 0, 0xff304e, 0.72);
  } else if (type === "shot") {
    const colors = [ice, gold, 0x67eaff, 0xffd46a, 0xff713c, 0xffc34c, 0x62d4ff, 0x9ffaff, 0xb454ff, 0xfff1cf, 0x69eaff, 0xff693f],
      c = colors[extra] || ice;
    piece(g, c, 0, 0, 0, 0.3, 0.3, 0.62, gem, false);
    glow(g, 0, 0, 0, c, 0.65);
  } else if (type === "weaponDrop") {
    const id = Math.max(0, Math.min(weaponArt.length - 1, Number(extra) || 0)),
      color = [ice, gold, 0x67eaff, 0xffd46a, 0xff713c, 0xffc34c, 0x62d4ff, 0x9ffaff, 0xb454ff, 0xfff1cf, 0x69eaff, 0xff693f][id];
    g.float = group(g, 0, 1, 0);
    voxel(weapons[weaponArt[id]], g.float, 0.12, 0.11);
    glow(g.float, 0, 0.55, 0, color, 1.15);
  } else if (type === "merchant") {
    piece(g, 0x573927, 0, 0.55, 0, 0.94, 0.9, 0.72, stone);
    piece(g, 0xe6a94e, 0, 1.27, 0, 1.5, 0.18, 1.18, cube, false);
    piece(g, 0x402a57, 0, 1.42, 0, 1.6, 0.16, 1.24, cube);
    piece(g, 0xffdf92, 0, 0.98, 0.38, 0.24, 0.35, 0.08, gem, false);
    glow(g, 0, 1.75, 0, gold, 1.25);
  } else if (type === "trap") {
    piece(g, 0x242035, 0, 0.028, 0, 1.72, 0.08, 1.72, stone);
    g.spikes = group(g);
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        piece(
          g,
          0x767088,
          i * 0.51,
          0.085,
          j * 0.51,
          0.18,
          0.035,
          0.18,
          sphere,
        );
        piece(
          g.spikes,
          0xff344b,
          i * 0.51,
          0.38,
          j * 0.51,
          0.17,
          0.65,
          0.17,
          cone,
          false,
        );
      }
    glow(g.spikes, 0, 0.6, 0, 0xff1924, 2.1);
  } else if (type === "gate") {
    for (let i = 0; i < 3; i++)
      piece(
        g,
        i === 2 ? gold : 0x39ffc3,
        0,
        1.45,
        0,
        1.3 - i * 0.17,
        1.3 - i * 0.17,
        0.6,
        ring,
        false,
      );
    for (let i = 0; i < 12; i++)
      piece(
        g,
        gold,
        Math.sin((i * Math.PI) / 6) * 1.3,
        1.45 + Math.cos((i * Math.PI) / 6) * 1.3,
        0,
        0.105,
        0.17,
        0.13,
        gem,
        false,
      );
    glow(g, 0, 1.4, 0, 0x1effab, 4);
    light(0x2affca, 23);
  } else if (type === "door") {
    piece(g, 0x281b36, 0, 1.05, 0, 2.7, 2.08, 0.26, cube);
    for (let x of [-0.9, 0, 0.9])
      piece(g, 0xe99a52, x, 1.05, 0.2, 0.12, 1.9, 0.12, cube, false);
    piece(g, 0xffd687, 0, 1.05, 0.29, 0.42, 0.56, 0.08, gem, false);
    glow(g, 0, 1.12, 0.38, 0xff754e, 1.25);
  } else if (type === "chest") {
    // Cofre tridimensional con bandas metálicas y una gema luminosa.
    piece(g, 0x633a29, 0, 0.38, 0, 0.92, 0.62, 0.72, cube);
    piece(g, 0x9b5932, 0, 0.69, 0, 0.96, 0.18, 0.76, cube);
    piece(g, 0xf2bd55, 0, 0.4, 0.385, 0.13, 0.36, 0.045, cube, false);
    piece(g, 0xffe28a, 0, 0.76, 0.39, 0.2, 0.11, 0.05, gem, false);
    glow(g, 0, 1.08, 0, 0xffb84a, 1.7);
    light(0xffb84a, 5);
  } else if (["key", "coin", "pet"].includes(type)) {
    let c = type === "coin" ? gold : type === "pet" ? 0x6bffba : ice;
    g.float = group(g, 0, 1, 0);
    if (type === "coin") {
      piece(g.float, 0xffac12, 0, 0, 0, 0.33, 0.33, 0.075, sphere, false);
      piece(g.float, 0xffef76, 0, 0, 0, 0.294, 0.294, 0.42, ring, false);
      piece(g.float, 0xfff2bc, 0, 0, 0, 0.105, 0.2, 0.1, gem, false);
    } else {
      piece(g.float, c, 0, 0, 0, 0.29, 0.59, 0.29, gem, false);
      if (type === "pet")
        for (let k of [-1, 1])
          piece(
            g.float,
            0xccffff,
            k * 0.45,
            0.18,
            0,
            0.47,
            0.14,
            0.18,
            gem,
            false,
          ).rotation.z = k * 0.6;
      else {
        piece(g.float, gold, 0, 0, 0, 0.56, 0.56, 0.5, ring, false);
        light(c, 10);
      }
    }
    glow(g.float, 0, 0, 0, c, 1.75);
  } else {
    let h = (g.hero = type === "hero"),
      boss = type === "boss",
      armor = h
        ? 0x125689
        : boss
          ? [0x463279, 0x73422c, 0xbd241b, 0x362392, 0xf4dfac][biome]
          : type === "shooter"
            ? 0x286b84
            : type === "brute"
              ? 0x873e36
              : type === "mage"
                ? 0x65418e
                : 0x592345,
      trim = h
        ? gold
        : boss
          ? [0xddbcff, 0x7bbc37, 0xffb41a, 0x88edff, gold][biome]
          : type === "shooter"
            ? 0x67dfff
            : type === "brute"
              ? 0xff8c55
              : type === "mage"
                ? 0xd286ff
                : 0xff6743,
      eye = h ? ice : 0xff3042;
    g.body = group(g);
    let b = g.body;
    piece(g, 0x171128, 0, 0.024, 0, 0.59, 0.03, 0.49, sphere, false);
    piece(b, armor, 0, 0.83, 0, 0.38, 0.53, 0.3, sphere);
    piece(
      b,
      h ? 0x03a6b3 : 0x9a1743,
      0,
      0.89,
      -0.31,
      0.84,
      1.14,
      0.16,
      stone,
    ).rotation.x = 0.27;
    piece(b, trim, 0, 0.69, 0, 0.69, 0.12, 0.58, stone);
    piece(b, trim, 0, 1.04, 0.29, 0.19, 0.2, 0.08, gem);
    piece(b, eye, 0, 1.04, 0.36, 0.09, 0.12, 0.04, gem, false);
    piece(b, armor, 0, 1.57, 0, 0.53, 0.55, 0.48, sphere);
    piece(b, 0x100f28, 0, 1.51, 0.26, 0.43, 0.34, 0.28, sphere, false);
    piece(b, trim, 0, 1.83, 0.37, 0.115, 0.16, 0.08, gem);
    g.feet = [];
    for (let k of [-1, 1]) {
      let leg = group(g, k * 0.19, 0.62, 0);
      g.feet.push(leg);
      piece(leg, 0x27223c, 0, -0.33, 0.04, 0.3, 0.54, 0.4, stone);
      piece(leg, trim, 0, -0.24, 0, 0.32, 0.09, 0.4, stone);
      piece(b, trim, k * 0.405, 1.15, 0, 0.26, 0.21, 0.33, sphere);
      piece(b, armor, k * 0.44, 0.91, 0.1, 0.2, 0.23, 0.2, sphere);
      piece(
        b,
        eye,
        k * 0.158,
        1.54,
        0.526,
        0.088,
        0.049,
        0.035,
        stone,
        false,
      ).rotation.z = -k * 0.25;
      glow(b, k * 0.158, 1.54, 0.55, eye, 0.35);
      piece(
        b,
        trim,
        k * 0.41,
        1.89,
        0,
        0.125,
        h ? 0.36 : 0.53,
        0.13,
        gem,
      ).rotation.z = -k * 0.52;
    }
    g.blade = group(b, 0.57, 0.95, 0.29);
    g.blade.rotation.z = -0.24;
    equip(g, h ? 0 : type === "shooter" ? 2 : type === "mage" ? 8 : type === "brute" ? 1 : 9);
    if (h) {
      light(0xffce87, 13);
      piece(b, 0x12c7b5, 0, 1.25, 0.02, 0.51, 0.14, 0.41, sphere);
    }
    if (boss) {
      g.scale.setScalar(1.42);
      light(accent, 16);
      if (biome === 0) {
        equip(g, 0);
        g.blade.scale.setScalar(1.58);
        piece(b, 0x271d44, -0.61, 0.99, 0.39, 0.55, 0.68, 0.18, sphere);
        piece(b, trim, -0.61, 0.99, 0.57, 0.46, 0.57, 0.94, ring);
        piece(b, 0xff3042, -0.61, 0.99, 0.6, 0.16, 0.35, 0.1, gem, false);
        for (let i = -2; i <= 2; i++)
          piece(
            b,
            trim,
            i * 0.16,
            2.08,
            0,
            0.11,
            0.39 - 0.07 * Math.abs(i),
            0.11,
            cone,
          );
      } else if (biome === 1) {
        g.scale.set(2.25, 1.65, 1.92);
        g.blade.visible = false;
        for (let k of [-1, 1]) {
          piece(b, armor, k * 0.62, 0.84, 0.23, 0.32, 0.53, 0.36, stone);
          piece(b, 0x41842c, k * 0.48, 1.33, 0, 0.42, 0.27, 0.42, sphere);
          for (let i = 0; i < 3; i++)
            piece(
              b,
              0xaf7332,
              k * (0.34 + i * 0.18),
              2.09,
              0,
              0.085,
              0.61,
              0.08,
              gem,
            ).rotation.z = -k * 0.65;
        }
      } else if (biome === 2) {
        g.blade.visible = false;
        g.wings = [];
        piece(b, armor, 0, 1.31, 0.64, 0.63, 0.33, 0.68, stone);
        for (let k of [-1, 1]) {
          piece(b, 0xff9f29, k * 0.18, 1.47, 0.92, 0.05, 0.05, 0.1, gem, false);
          let wing = group(b, k * 0.4, 1.3, -0.3);
          g.wings.push(wing);
          for (let j = 0; j < 6; j++)
            piece(
              wing,
              j % 2 ? 0xff6330 : 0x991622,
              k * (0.22 + j * 0.23),
              0.13 + j * 0.1,
              0,
              0.21,
              0.87 - j * 0.077,
              0.12,
              gem,
            ).rotation.z = -k * 0.48;
        }
      } else if (biome === 3) {
        equip(g, 3);
        piece(b, 0x332066, 0, 0.72, 0, 0.75, 1.45, 0.66, cone);
        for (let k of [-1, 1])
          piece(
            b,
            trim,
            0,
            1.27,
            -0.22,
            0.82,
            1.41,
            0.46,
            ring,
            false,
          ).rotation.z = k * 0.67;
      } else {
        g.blade.visible = false;
        piece(b, gold, 0, 1.51, -0.51, 1.27, 1.27, 1, ring, false);
        for (let i = 0; i < 16; i++) {
          let a = (i * Math.PI) / 8;
          piece(
            b,
            i % 2 ? gold : 0xfff6cf,
            1.45 * Math.sin(a),
            1.51 + 1.45 * Math.cos(a),
            -0.51,
            0.11,
            0.45,
            0.11,
            gem,
            false,
          ).rotation.z = -a;
        }
      }
    }
    if (type === "brute") g.scale.setScalar(1.2);
    if (type === "mage") {
      light(0xb454ff, 7);
      piece(b, 0xb454ff, 0, 1.92, 0, 0.28, 0.18, 0.28, cone, false);
    }
  }
  return g;
}
export function burst(pos, c) {
  for (let i = 0; i < 12; i++) {
    let s = glow(scene, pos.x, pos.y + 1, pos.z, c, 0.46);
    fx.push({
      s,
      age: 0,
      v: new T.Vector3(
        Math.sin(i * 2.4) * 2,
        Math.random() * 4,
        Math.cos(i * 2.4) * 2,
      ),
    });
  }
}
let before = 0;
function animate(p) {
  let t = performance.now() / 1000,
    dt = Math.min(0.05, t - before);
  before = t;
  motes.forEach((s, i) =>
    s.position.set(
      p.x + Math.sin(i * 47 + t * 0.09) * 8,
      (i * 0.67 + t * 0.47) % 4,
      p.z + Math.cos(i * 24 + t * 0.11) * 7,
    ),
  );
  fx = fx.filter((f) => {
    f.age += dt;
    f.s.position.addScaledVector(f.v, dt);
    f.s.scale.setScalar(Math.max(0, 0.48 - f.age));
    if (f.age >= 0.48) scene.remove(f.s);
    return f.age < 0.48;
  });
  for (let g of scene.children) {
    if (!g.kind) continue;
    g.visible = g.position.distanceToSquared(p) < 460;
    if (g.float) g.float.position.y = 1 + Math.sin(t * 3 + g.position.x) * 0.16;
    if (g.spikes) g.spikes.scale.y = 0.91 + 0.12 * Math.cos(t * 10);
    if (g.kind === "gate") g.children[1].rotation.y = Math.sin(t) * 0.6;
    if (g.body) {
      let moving =
        g.lastPos && g.position.distanceToSquared(g.lastPos) > 0.000001;
      g.lastPos ??= g.position.clone();
      g.lastPos.copy(g.position);
      g.feet.forEach(
        (leg, i) =>
          (leg.rotation.x = moving ? Math.sin(t * 14 + i * Math.PI) * 0.62 : 0),
      );
      g.body.position.y = moving
        ? Math.abs(Math.sin(t * 14)) * 0.095
        : Math.sin(t * 3) * 0.028;
      if (g.wings) {
        g.wings.forEach(
          (wing, i) =>
            (wing.rotation.z = (i ? 1 : -1) * Math.sin(t * 6) * 0.43),
        );
        g.body.position.y = 0.28 + 0.2 * Math.sin(t * 4);
      }
      if (g.kind === "boss" && biome >= 3)
        g.body.position.y = 0.26 + 0.14 * Math.sin(t * 3);
      if (!g.hero) g.blade.rotation.x = 0.5 + Math.sin(t * 4) * 0.33;
    }
  }
}
export function follow(p) {
  camera.position.sub(orbit.target).add(p);
  orbit.target.copy(p);
  orbit.update();
  animate(p);
  renderer.render(scene, camera);
}
export function portrait(p) {
  animate(p);
  camera.position.set(p.x + 1.1, p.y + 1.88, p.z + 3.6);
  if (camera.aspect < 1) {
    camera.position.set(p.x + 0.8, p.y + 1.85, p.z + 4.85);
    camera.lookAt(p.x, p.y + 0.11, p.z);
  } else camera.lookAt(p.x - 0.55 * camera.aspect, p.y + 1.04, p.z + 0.27);
  renderer.render(scene, camera);
}
