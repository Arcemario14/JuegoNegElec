import { settings, controls, stick, name as keyName } from "./controls";
import { encounter, spells, removeWarnings } from "./encounters";
import bell from "./bell.wav?inline";
import { maze } from "./maze";
import {
  equip,
  burst,
  portrait,
  build,
  actor,
  camera,
  follow,
  scene,
  orbit,
} from "./world";
import R from "@dimforge/rapier3d-compat";
import { Howl } from "howler";
const sound = new Howl({ src: [bell], format: ["wav"] });
const $ = (id) => document.getElementById(id),
  panel = $("panel"),
  map = $("map"),
  arsenalSlots = $("arsenal-slots"),
  arsenalExtra = $("arsenal-extra"),
  ctx = map.getContext("2d");
const worlds = [
    "Catacumbas del reino olvidado",
    "Bosque ancestral",
    "Reino volcánico",
    "Santuario del vacío helado",
    "El último umbral",
  ],
  colors = [0x90beff, 0x73ffc0, 0xff7740, 0xb19aff, 0xffdb87],
  lords = [
    "Caballero Maldito",
    "Coloso Ancestral",
    "Dragón Infernal",
    "Soberano del Vacío",
    "Dios caído",
  ];
let state,
  hero,
  p,
  pet,
  grid,
  items,
  keys = {},
  hp,
  energy,
  needed,
  world,
  physics,
  body,
  cd,
  hurt,
  jump,
  weapon = 0,
  attack,
  block,
  notice = "",
  until = 0,
  muted = false,
  roomIndex = 0,
  powerCooldown = 0,
  pendingWeapon = null,
  pendingChest = null,
  armorySignature = "";
const weapons = [
  { name: "Espada", kind: "melee", damage: 26, range: 2.7, cooldown: 0.38, price: 8 },
  { name: "Hacha", kind: "melee", damage: 42, range: 3, cooldown: 0.78, price: 10 },
  { name: "Pistola", kind: "bullet", damage: 20, range: 12, cooldown: 0.3, price: 10 },
  { name: "Escopeta", kind: "shotgun", damage: 13, range: 8, cooldown: 0.75, price: 14 },
  { name: "Lanzallamas", kind: "flame", damage: 9, range: 6, cooldown: 0.12, price: 16 },
  { name: "Granadas", kind: "grenade", damage: 60, range: 10, cooldown: 1.4, price: 15 },
  { name: "Escudo", kind: "shield", damage: 18, range: 2.4, cooldown: 0.42, price: 12 },
  { name: "Arco", kind: "bullet", damage: 34, range: 14, cooldown: 0.68, price: 12 },
  { name: "Báculo de rayo", kind: "beam", damage: 48, range: 11, cooldown: 0.9, price: 18 },
  { name: "Dagas dobles", kind: "melee", damage: 15, range: 2.2, cooldown: 0.16, price: 10 },
  { name: "Subfusil", kind: "bullet", damage: 11, range: 10, cooldown: 0.11, price: 17 },
  { name: "Lanzacohetes", kind: "rocket", damage: 75, range: 13, cooldown: 1.8, price: 22 },
],
  weaponKinds = {
    melee: "cuerpo a cuerpo",
    bullet: "proyectil",
    shotgun: "disparo múltiple",
    flame: "fuego continuo",
    grenade: "explosiva",
    shield: "defensa",
    beam: "energía",
    rocket: "explosiva",
  },
  weaponIcons = [
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 36 32 8l8 2-23 29z" fill="#bceaff" stroke="#f3fbff" stroke-width="2"/><path d="m27 15 6 5M9 37l7 6m-3-9-5 5" fill="none" stroke="#ffc76b" stroke-width="4" stroke-linecap="round"/><path d="m34 8 6 2-3 7-6-2z" fill="#7e91ad"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m8 12 25 4-5 15-21-7z" fill="#ff925d" stroke="#ffd294" stroke-width="2"/><path d="m27 23-4 18" stroke="#d6a36a" stroke-width="5" stroke-linecap="round"/><path d="m11 17 17 3" stroke="#fff0c0" stroke-width="2" opacity=".8"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 17h25l7 6v5H25l-4 11h-8l2-11H7z" fill="#51c9f3" stroke="#c9f7ff" stroke-width="2" stroke-linejoin="round"/><path d="M14 17v-5h13v5m-7 14h8" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 17h27l10 5v7H29l-2 12h-7l1-12H5z" fill="#dda850" stroke="#fff0b3" stroke-width="2" stroke-linejoin="round"/><path d="M10 17v-5h25v5M9 23h19" fill="none" stroke="#fff6d5" stroke-width="2.5" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5c5 9-1 11 5 16 3-4 4-6 4-9 9 10 10 17 4 25-7 9-24 7-28-3-4-10 5-15 7-22 3 4 3 7 3 10 5-5 6-10 5-17z" fill="#ff704b" stroke="#ffc66b" stroke-width="2"/><path d="M24 25c5 5 5 8 1 12-3 2-8 0-8-4 0-3 3-5 7-8z" fill="#fff2a0"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 13h14l3 7v15a10 10 0 0 1-20 0V20z" fill="#72cf9c" stroke="#d1ffe0" stroke-width="2"/><path d="M19 13V8h10v5m-5 9v10m-5-5h10" fill="none" stroke="#f5d27b" stroke-width="3" stroke-linecap="round"/><path d="m28 8 8 5" stroke="#d6eaff" stroke-width="3" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 40 12v11c0 10-7 16-16 21C15 39 8 33 8 23V12z" fill="#4caed4" stroke="#c8f6ff" stroke-width="2"/><path d="m24 12 10 5v7c0 6-4 10-10 14-6-4-10-8-10-14v-7z" fill="#f4c769" opacity=".9"/><path d="m20 18 8 12m0-12-8 12" stroke="#fff5dc" stroke-width="2"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M13 7c-9 10-8 26 2 34m20-34c9 10 8 26-2 34M14 10l20 28" fill="none" stroke="#b67bff" stroke-width="3" stroke-linecap="round"/><path d="M13 8 37 39" stroke="#c7f5ff" stroke-width="2"/><path d="m34 35 6 7-9-3z" fill="#ffe18b"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42V17" stroke="#c89c5a" stroke-width="4" stroke-linecap="round"/><path d="M24 4 28 15l11-4-7 10 9 7-12-1-5 11-4-11-12 1 9-7-7-10 11 4z" fill="#bb7cff" stroke="#f3dcff" stroke-width="2"/><circle cx="24" cy="22" r="4" fill="#a8f7ff"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m8 34 22-24 5 3-20 26z" fill="#dff3ff" stroke="#fff" stroke-width="2"/><path d="m14 39 21-25 5 3-20 25z" fill="#86dafa" stroke="#e8fbff" stroke-width="2"/><path d="m7 36 8 6m12-31 7 5m-12 21 7 5" stroke="#ffc76b" stroke-width="3" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 19h28l8 5v7H29l-3 11h-7l1-11H6z" fill="#62c9db" stroke="#cbfaff" stroke-width="2" stroke-linejoin="round"/><path d="M12 19v-6h16v6m-6 9v-7m-6 7v-7" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="25" r="2" fill="#fff"/></svg>',
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 20h10l16-9v26l-16-9H7z" fill="#e85f54" stroke="#ffd09a" stroke-width="2" stroke-linejoin="round"/><path d="m33 17 8-5m-8 24 8 5" stroke="#ffd09a" stroke-width="3" stroke-linecap="round"/><path d="M17 28v11h7l-3-10" fill="#7182a2" stroke="#d9eaff" stroke-width="2"/></svg>',
  ],
  hostileTypes = ["enemy", "shooter", "brute", "mage", "boss"],
  slot = "umbral-v1";
let saved;
try {
  saved = JSON.parse(localStorage.getItem(slot));
} catch {}
function save() {
  saved = structuredClone(state);
  try {
    localStorage.setItem(slot, JSON.stringify(state));
  } catch {
    tell("Guardado solo en memoria");
  }
}
function ensureWeaponInventory() {
  if (!Array.isArray(state.weapons)) {
    state.weapons = [0, 2];
    state.arsenalVersion = 2;
  }
  if (state.arsenalVersion !== 2) {
    const oldIds = [0, 1, 7, 8, 9];
    state.weapons = [...new Set(state.weapons.map((id) => oldIds[id] ?? 0))];
    state.arsenalVersion = 2;
  }
  if (!state.weapons.includes(0)) state.weapons.unshift(0);
  state.weapons = [...new Set(state.weapons)].filter((id) => weapons[id]).slice(0, 5);
  if (!state.weapons.length) state.weapons = [0];
  if (!state.weapons.includes(weapon)) weapon = state.weapons[0];
}
function selectWeapon(slotIndex, fromPanel = false) {
  ensureWeaponInventory();
  if (pendingWeapon != null && fromPanel) {
    replacePendingWeapon(slotIndex);
    return;
  }
  if (state.weapons[slotIndex] != null) {
    weapon = state.weapons[slotIndex];
    tell("Equipaste " + weapons[weapon].name);
  }
}
function tell(t) {
  notice = t;
  until = performance.now() + 1800;
}
function menu(title, desc, buttons) {
  document.body.classList.toggle("cover", title === "UMBRAL");
  keys = {};
  attack = block = false;
  queued = false;
  orbit.enabled = false;
  panel.innerHTML =
    "<small>✦　 L A B E R I N T O　 3 D　 ✦</small><h1>" +
    title +
    "</h1><p>" +
    desc +
    "</p>";
  for (let [label, fn] of buttons) {
    let b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => {
      panel.close();
      document.body.classList.remove("cover");
      orbit.enabled = true;
      fn();
    };
    panel.append(b);
  }
  panel.showModal();
}
panel.oncancel = (e) => e.preventDefault();
let trapTime = 0,
  active = true;
function start() {
  ensureWeaponInventory();
  pendingWeapon = pendingChest = null;
  armorySignature = "";
  roomIndex = 0;
  trapTime = 0;
  active = true;
  physics?.free();
  physics = new R.World({ x: 0, y: 0, z: 0 });
  let n = state.level;
  world = Math.min(4, Math.floor((n - 1) / 10));
  let m = maze(n, state.seed + 17 * n);
  grid = m.grid;
  let arena = n % 10 === 0 || n === 41;
  if (state.practice) {
    grid = Array.from({ length: 9 }, (_, z) =>
      Array.from(
        { length: 9 },
        (_, x) => +(x === 0 || z === 0 || x === 8 || z === 8),
      ),
    );
  } else if (arena) {
    let [cx, cz] = m.cells.at(-1);
    for (
      let z = Math.max(1, cz - 2);
      z <= Math.min(grid.length - 2, cz + 2);
      z++
    )
      for (
        let x = Math.max(1, cx - 2);
        x <= Math.min(grid[0].length - 2, cx + 2);
        x++
      )
        grid[z][x] = 0;
  }
  build(grid, colors[world], world);
  grid.forEach((row, z) =>
    row.forEach((w, x) => {
      if (w)
        physics.createCollider(
          R.ColliderDesc.cuboid(1.5, 2, 1.5).setTranslation(x * 3, 0, z * 3),
        );
    }),
  );
  body = physics.createRigidBody(
    R.RigidBodyDesc.dynamic()
      .setTranslation(state.practice ? 12 : m.rooms[0].center[0] * 3, 0, state.practice ? 15 : m.rooms[0].center[1] * 3)
      .lockRotations(),
  );
  physics.createCollider(R.ColliderDesc.ball(0.48).setFriction(0), body);
  const startX = state.practice ? 12 : m.rooms[0].center[0] * 3,
    startZ = state.practice ? 15 : m.rooms[0].center[1] * 3;
  hero = actor("hero", startX, startZ);
  pet = actor("pet", startX, startZ);
  p = hero.position;
  items = [];
  hp = 100 + state.armor * 15;
  energy = 100;
  hurt = cd = jump = 0;
  needed = 1 + Math.min(2, world);
  let cells = m.cells.slice(6);
  function roomAt(x) {
    return state.practice ? 0 : x < 27 ? 0 : x < 57 ? 1 : 2;
  }
  function addAt(type, x, z, room = roomAt(x * 3)) {
    const obj = actor(type, x * 3, z * 3, colors[world]);
    const item = {
      obj,
      type,
      room,
      pos: obj.position,
      life:
        type === "boss"
          ? 190 + n * 8
          : type === "brute"
            ? 86 + n * 3
            : type === "mage"
              ? 42 + n * 2
              : type === "shooter"
                ? 36 + n * 2
                : 34 + n * 2,
      home: obj.position.clone(),
    };
    if (type === "door")
      item.collider = physics.createCollider(
        R.ColliderDesc.cuboid(1.48, 1.75, 1.48).setTranslation(x * 3, 0, z * 3),
      );
    items.push(item);
    return item;
  }
  function add(type, i) {
    let [x, z] = cells.splice(i, 1)[0];
    return addAt(type, x, z);
  }
  if (state.practice) {
    needed = 0;
    cells = [[4, 3]];
    add("boss", 0);
    body.setTranslation({ x: startX, y: 0, z: startZ }, true);
    p.set(startX, 0, startZ);
    pet.position.copy(p);
  } else {
    const rooms = m.rooms,
      [first, second, final] = rooms;
    addAt("gate", 27, 5, 2);
    addAt("boss", 24, 7, 2);
    for (let i = needed; i; i--)
      addAt("key", [5, 15, 25][needed - i], 7, needed - i);
    addAt("door", 9, 5, 0);
    addAt("door", 19, 5, 1);
    for (let [room, points] of [
      [first, [[3, 4], [6, 6], [6, 3], [3, 7], [6, 4], [7, 6], [5, 3], [2, 6]]],
      [second, [[13, 4], [16, 6], [16, 3], [13, 7], [16, 4], [17, 6], [15, 3], [12, 6]]],
      [final, [[23, 4], [26, 6], [26, 3], [23, 7], [26, 4], [27, 6], [25, 3], [22, 6]]],
    ]) {
      const count = 4 + Math.min(4, Math.floor(n / 8));
      const offset = Math.floor(m.random() * points.length);
      for (let i = 0; i < count; i++) {
        const [x, z] = points[(i + offset) % points.length];
        const type =
          i === count - 1 ? "brute" :
          i % 5 === 2 ? "mage" :
          i % 4 === 1 ? "shooter" : "enemy";
        addAt(type, x, z, room.id);
      }
      addAt("chest", room.x1 + 3, room.z1 + 1, room.id);
      addAt("coin", room.x2 - 1, room.z2 - 1, room.id);
      addAt("trap", room.x1 + 1, room.z1 + 1, room.id);
      addAt("merchant", room.x2 - 1, room.z1 + 1, room.id);
    }
  }
  map.width = grid[0].length * 6;
  map.height = grid.length * 6;
  map.className = "";
  camera.position.set(
    p.x,
    state.practice ? 13 : innerHeight > innerWidth ? 12 : 8.7,
    p.z + 7,
  );
  orbit.target.copy(p);
  follow(
    state.practice && boss() ? p.clone().lerp(boss().pos, 0.48).setY(0.82) : p,
  );
  draw();
}
function home() {
  p.set(3, 1.4, 0);
  equip(hero, 0);
  hero.rotation.y = 0.08;
  hero.blade.rotation.x = 0.13;
  hero.visible = true;
  pet.position.set(p.x - 1.1, p.y + 0.66, p.z - 0.36);
  pet.scale.setScalar(0.46);
  menu(
    "UMBRAL",
    "Cruza tres salas de combate, consigue armas en cofres y tiendas, y derrota al guardián de cada cámara.",
    [
      ...(saved
        ? [
            [
              "Continuar · " + saved.level,
              () => {
                state = structuredClone(saved);
                start();
              },
            ],
          ]
        : []),
      [
        "Nueva aventura",
        () => {
          state = {
            seed: Date.now() % 1000000,
            level: 1,
            gold: 0,
            armor: 0,
            power: 0,
            kills: 0,
            potions: 2,
            weapons: [0, 2],
            arsenalVersion: 2,
            lastSwap: null,
          };
          save();
          start();
        },
      ],
      ["Duelos de jefes", arenas],
      ["Controles", () => help(home)],
    ],
  );
}

function practice(level) {
  state = {
    level,
    practice: true,
    seed: 337,
    gold: 0,
    power: 2,
    armor: 2,
    kills: 0,
    potions: 3,
  };
  start();
  tell("Esquiva las zonas de luz o salta antes del impacto");
}
function arenas() {
  menu(
    "Duelos",
    "Práctica libre · Tu campaña se conserva. Sal de los círculos antes del impacto.",
    [
      ...lords.map((l, i) => [l, () => practice([10, 20, 30, 40, 41][i])]),
      ["Volver", home],
    ],
  );
}
function help(back) {
  settings(back, menu);
}
function pause() {
  menu("Pausa", "El progreso se guarda al entrar en cada nivel.", [
    ["Seguir", () => {}],
    ["Controles", () => help(pause)],
    ["Menú", home],
  ]);
}
function shop() {
  menu(
    "Inventario",
    state.gold +
      " de oro · " +
      state.kills +
      " victorias<br>Fuerza +" +
      state.power +
      " · Armadura +" +
      state.armor +
      " · Pociones " +
      state.potions +
      "<br><b>Armas que llevas:</b><br>" +
      state.weapons
        .map(
          (id, index) =>
            (index + 1) +
            ". " +
            weapons[id].name +
            (id === weapon ? " · equipada" : ""),
        )
        .join("<br>"),
    [
      ["Volver", () => {}],
      ...["power", "armor", "potions"].map((k, i) => {
        let price = [6, 5, 2][i];
        return [
          ["Fuerza", "Armadura", "Poción"][i] + " · " + price,
          () => {
            if (state.gold >= price) {
              state.gold -= price;
              state[k]++;
            }
            shop();
          },
        ];
      }),
    ],
  );
}
function openChest(chest) {
  if (chest.opened) return;
  ensureWeaponInventory();
  chest.opened = true;
  if (chest.found == null) {
    const choices = weapons.map((_, id) => id).filter((id) => !state.weapons.includes(id));
    chest.found = choices[Math.floor(Math.random() * choices.length)];
    chest.dropObj = actor("weaponDrop", chest.pos.x + 0.85, chest.pos.z, chest.found);
  }
  const id = chest.found;
  if (state.weapons.length < 5) {
    state.weapons.push(id);
    weapon = id;
    chest.dead = true;
    if (chest.dropObj) scene.remove(chest.dropObj);
    save();
    armorySignature = "";
    tell("¡" + weapons[id].name + " equipada! Puedes volver a tus otras armas con 1–5");
  } else {
    pendingWeapon = id;
    pendingChest = chest;
    armorySignature = "";
    tell("Nueva arma: " + weapons[id].name + " · pulsa un cuadro del arsenal para sustituir");
  }
}
function replacePendingWeapon(slotIndex) {
  if (pendingWeapon == null || state.weapons[slotIndex] == null) return;
  const previous = state.weapons[slotIndex],
    found = pendingWeapon;
  state.weapons[slotIndex] = found;
  state.lastSwap = { slot: slotIndex, other: previous };
  weapon = found;
  if (pendingChest) {
    pendingChest.dead = true;
    if (pendingChest.dropObj) scene.remove(pendingChest.dropObj);
  }
  pendingWeapon = pendingChest = null;
  save();
  armorySignature = "";
  tell("Equipada " + weapons[found].name + " · puedes deshacer el cambio en el arsenal");
}
function cancelPendingWeapon() {
  if (pendingChest) pendingChest.opened = false;
  pendingWeapon = pendingChest = null;
  armorySignature = "";
  tell("El arma sigue en el cofre");
}
function toggleLastSwap() {
  const swap = state.lastSwap;
  if (!swap || state.weapons[swap.slot] == null) return;
  const current = state.weapons[swap.slot];
  state.weapons[swap.slot] = swap.other;
  swap.other = current;
  weapon = state.weapons[swap.slot];
  save();
  armorySignature = "";
  tell("Ahora tienes equipada " + weapons[weapon].name);
}
function renderArsenal() {
  const swap = state.lastSwap,
    signature = [
      state.weapons.join(","),
      weapon,
      pendingWeapon,
      swap ? swap.slot + ":" + swap.other : "",
    ].join("|");
  if (signature === armorySignature) return;
  armorySignature = signature;
  arsenalSlots.replaceChildren();
  for (let slotIndex = 0; slotIndex < 5; slotIndex++) {
    const id = state.weapons[slotIndex];
    if (id == null) {
      const empty = document.createElement("div");
      empty.className = "weapon-card empty";
      empty.innerHTML =
        '<span class="weapon-key">' + (slotIndex + 1) +
        '</span><span class="weapon-icon">＋</span><span class="weapon-name">Vacío</span>';
      arsenalSlots.append(empty);
      continue;
    }
    const card = document.createElement("button");
    card.type = "button";
    card.className = "weapon-card" + (id === weapon ? " selected" : "");
    card.title =
      "Ranura " + (slotIndex + 1) + " · " + weapons[id].name +
      (pendingWeapon == null ? " · pulsa para equipar" : " · pulsa para reemplazar");
    card.setAttribute("aria-pressed", String(id === weapon));
    card.innerHTML =
      '<span class="weapon-key">' + (slotIndex + 1) +
      '</span><span class="weapon-icon">' + weaponIcons[id] +
      '</span><span class="weapon-name">' + weapons[id].name + "</span>";
    card.onclick = () => selectWeapon(slotIndex, true);
    arsenalSlots.append(card);
  }
  if (pendingWeapon != null) {
    const pending = document.createElement("div");
    pending.className = "weapon-card pending";
    pending.title = "Arma del cofre · elige un cuadro para sustituir";
    pending.innerHTML =
      '<span class="weapon-key">NUEVA</span><span class="weapon-icon">' +
      weaponIcons[pendingWeapon] +
      '</span><span class="weapon-name">' + weapons[pendingWeapon].name + "</span>";
    arsenalSlots.append(pending);
  }
  arsenalExtra.replaceChildren();
  if (pendingWeapon != null) {
    const message = document.createElement("span"),
      cancel = document.createElement("button");
    message.textContent = "Elige un cuadro para cambiar el arma";
    cancel.type = "button";
    cancel.className = "arsenal-action";
    cancel.textContent = "Dejar en cofre";
    cancel.onclick = cancelPendingWeapon;
    arsenalExtra.append(message, cancel);
  } else if (swap) {
    const undo = document.createElement("button");
    undo.type = "button";
    undo.className = "arsenal-action";
    undo.textContent = "↶ Volver a " + weapons[swap.other].name;
    undo.title = "Deshacer el último reemplazo de arma";
    undo.onclick = toggleLastSwap;
    arsenalExtra.append(undo);
  }
}
function buyWeapon(id, price) {
  if (state.gold < price) return tell("Te faltan monedas · necesitas " + price);
  ensureWeaponInventory();
  const complete = (slotIndex = state.weapons.length) => {
    state.gold -= price;
    state.weapons[slotIndex] = id;
    weapon = id;
    save();
    tell("Compraste " + weapons[id].name);
  };
  if (state.weapons.length < 5) return complete();
  menu(
    "Armería · elige qué cambiar",
    weapons[id].name + " cuesta " + price + " monedas.",
    [
      ...state.weapons.map((old, slotIndex) => [
        "Ranura " + (slotIndex + 1) + " · " + weapons[old].name,
        () => complete(slotIndex),
      ]),
      ["Cancelar compra", () => {}],
    ],
  );
}
function merchantShop(merchant) {
  ensureWeaponInventory();
  const stock = weapons
    .map((entry, id) => ({ ...entry, id }))
    .filter((entry) => !state.weapons.includes(entry.id))
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  menu(
    "Tienda · " + state.gold + " monedas",
    "Compra armas, cura tu vida o lleva pociones para el camino.",
    [
      ...stock.map((entry) => [
        entry.name + " · " + entry.price + " monedas",
        () => buyWeapon(entry.id, entry.price),
      ]),
      ["Poción curativa · 5 monedas", () => {
        if (state.gold < 5) return tell("Te faltan monedas");
        state.gold -= 5;
        state.potions++;
        save();
        tell("Poción añadida · " + state.potions);
      }],
      ["Restaurar 40 de vida · 8 monedas", () => {
        if (state.gold < 8) return tell("Te faltan monedas");
        if (hp >= 100 + state.armor * 15) return tell("Ya tienes toda la vida");
        state.gold -= 8;
        hp = Math.min(100 + state.armor * 15, hp + 40);
        save();
        tell("Vida restaurada");
      }],
      ["Salir", () => {}],
    ],
  );
}
function interact() {
  if (panel.open) return;
  const nearby = items
    .filter((o) => !o.dead && ["chest", "merchant"].includes(o.type))
    .sort((a, b) => a.pos.distanceTo(p) - b.pos.distanceTo(p))[0];
  if (nearby && nearby.pos.distanceTo(p) < 2.8) {
    if (nearby.type === "chest") {
      if (items.some((o) => !o.dead && hostileTypes.includes(o.type) && o.room === nearby.room))
        return tell("Derrota a los enemigos de la sala para abrir el cofre");
      openChest(nearby);
    }
    else merchantShop(nearby);
  } else exit();
}
function castPower() {
  if (panel.open) return;
  if (powerCooldown > 0) return tell("Pulso del Umbral · " + Math.ceil(powerCooldown) + " s");
  powerCooldown = 15;
  let hit = 0;
  for (const enemy of items) {
    if (!hostileTypes.includes(enemy.type) || enemy.room !== roomIndex) continue;
    if (enemy.pos.distanceTo(p) <= 7 && clear(enemy.pos, p)) {
      enemy.life -= 55 + state.power * 4;
      burst(enemy.pos, 0x67f7ff);
      hit++;
    }
  }
  energy = Math.min(100, energy + 30);
  tell(hit ? "¡Pulso del Umbral! · enemigos alcanzados: " + hit : "¡Pulso del Umbral! · energía restaurada");
}
const boss = () => items.find((o) => o.type === "boss");
function exit() {
  if (pendingWeapon != null)
    return tell("Elige una ranura del arsenal para equipar el arma del cofre");
  if (!items.some((o) => o.type === "gate" && o.pos.distanceTo(p) < 2))
    return tell("Acércate al portal verde del mapa");
  if (needed || boss()) return tell("Faltan sellos o un guardián");
  if (items.some((o) => !o.dead && hostileTypes.includes(o.type)))
    return tell("Despeja la sala final antes de cruzar el portal");
  if (state.level >= 41 && !state.endless) {
    menu(
      "Tu destino",
      "El dios ha caído. ¿Qué harás con las reliquias?",
      [
        "La redención",
        "El nuevo dios",
        "El último guardián",
        ...(state.kills >= 200 ? ["La verdadera ascensión"] : []),
      ].map((t, i) => [
        t,
        () =>
          menu(
            t,
            [
              "La luz vuelve a los cuatro reinos.",
              "Ocupas el trono y el ciclo comienza de nuevo.",
              "Sellas el portal desde dentro.",
              "Las almas liberadas te elevan más allá del vacío.",
            ][i],
            [
              [
                "Laberinto infinito",
                () => {
                  state.endless = true;
                  advance();
                },
              ],
              ["Menú", home],
            ],
          ),
      ]),
    );
    return;
  }
  advance();
}
function advance() {
  state.level++;
  save();
  start();
  tell(worlds[world]);
}
controls(
  (k) => {
    if (panel.open) return;
    if (k === "KeyF") {
      attack = true;
      queued = true;
    }
    if (k === "KeyG") block = true;
    if (k === "Next") {
      ensureWeaponInventory();
      const owned = state.weapons,
        next = owned[(owned.indexOf(weapon) + 1) % owned.length];
      weapon = next;
    }
    keys[k] = true;
    if (k === "Escape") pause();
    if (k === "KeyI") shop();
    if (k === "KeyM") map.classList.toggle("big");
    if (k === "KeyE") interact();
    if (k === "KeyQ") castPower();
    if (k === "KeyV") {
      muted = !muted;
      sound.mute(muted);
      tell(muted ? "Silencio" : "Sonido activado");
    }
    if (k === "KeyH" && state.potions && hp < 100 + state.armor * 15) {
      state.potions--;
      hp = Math.min(hp + 55, 100 + state.armor * 15);
    }
    if (k === "Space" && p.y === 0) jump = 6;
    if (/^Digit[1-5]$/.test(k)) selectWeapon(Number(k.at(-1)) - 1);
  },
  (k) => {
    keys[k] = false;
    if (k === "KeyF") attack = false;
    if (k === "KeyG") block = false;
  },
);
oncontextmenu = (e) => e.preventDefault();
onblur = () => {
  if (hero && !panel.open) pause();
};
function clear(a, b) {
  let n = Math.ceil(a.distanceTo(b) * 3);
  for (let i = 1; i < n; i++)
    if (
      grid[Math.round((a.z + ((b.z - a.z) * i) / n) / 3)][
        Math.round((a.x + ((b.x - a.x) * i) / n) / 3)
      ]
    )
      return false;
  return true;
}
let queued = false;
function fireWeapon(definition) {
  const targets = items
    .filter((o) => hostileTypes.includes(o.type) && o.room === roomIndex)
    .map((enemy) => ({ enemy, distance: enemy.pos.distanceTo(p) }))
    .filter((o) => o.distance <= definition.range && clear(o.enemy.pos, p))
    .sort((a, b) => a.distance - b.distance);
  const target = targets[0]?.enemy;
  let angle = target
    ? Math.atan2(target.pos.x - p.x, target.pos.z - p.z)
    : hero.rotation.y;
  if (target) hero.rotation.y = angle;
  const pellets = definition.kind === "shotgun" ? 5 : 1;
  for (let i = 0; i < pellets; i++) {
    const shotAngle =
      angle + (i - (pellets - 1) / 2) * (definition.kind === "shotgun" ? 0.11 : 0);
    const obj = actor("shot", p.x, p.z, weapon);
    obj.position.y = 0.88;
    const speed =
      definition.kind === "flame" ? 12 :
      definition.kind === "grenade" ? 9 :
      definition.kind === "rocket" ? 15 : 25;
    items.push({
      type: "projectile",
      room: roomIndex,
      weapon: definition.kind,
      damage: definition.damage * (definition.kind === "shotgun" ? 0.42 : 1),
      radius: definition.kind === "rocket" ? 3.2 : 2.5,
      life: Math.min(
        definition.range / speed,
        definition.kind === "grenade" ? 1.3 : 2,
      ),
      vx: Math.sin(shotAngle) * speed,
      vz: Math.cos(shotAngle) * speed,
      obj,
      pos: obj.position,
    });
  }
}
function tick(dt) {
  let x = +!!keys.KeyD - !!keys.KeyA + stick.x,
    z = +!!keys.KeyS - !!keys.KeyW + stick.z,
    a = orbit.getAzimuthalAngle(),
    run =
      (keys.ShiftLeft || Math.hypot(stick.x, stick.z) > 0.85) &&
      energy > 2 &&
      (x || z),
    v = (run ? 7 : 4.4) / Math.max(1, Math.hypot(x, z));
  energy = Math.max(0, Math.min(100, energy + dt * (run ? -22 : 14)));
  let dx = v * (x * Math.cos(a) + z * Math.sin(a)),
    dz = v * (z * Math.cos(a) - x * Math.sin(a));
  physics.timestep = dt;
  body.setLinvel({ x: dx, y: 0, z: dz }, true);
  physics.step();
  let t = body.translation();
  jump -= dt * 16;
  p.set(t.x, Math.max(0, p.y + jump * dt), t.z);
  if (x || z) hero.rotation.y = Math.atan2(dx, dz);
  pet.position.lerp(p, dt * 3);
  pet.position.y = 1 + 0.16 * Math.sin(performance.now() / 320);
  pet.scale.setScalar(0.55);
  cd -= dt;
  hurt -= dt;
  powerCooldown = Math.max(0, powerCooldown - dt);
  const definition = weapons[weapon],
    swing = (attack || queued) && cd <= 0;
  if (swing) {
    queued = false;
    cd = definition.cooldown;
    sound.rate(0.6);
    sound.play();
    if (!["melee", "shield"].includes(definition.kind))
      fireWeapon(definition);
  }
  equip(hero, weapon);
  const previousRoom = roomIndex;
  roomIndex = state.practice ? 0 : p.x < 27 ? 0 : p.x < 57 ? 1 : 2;
  if (roomIndex > previousRoom) tell(`Cámara ${roomIndex + 1} · Encuentra el cofre y despeja la sala`);
  hero.blade.rotation.x = block ? 1.6 : cd > 0 ? 0.8 + Math.sin(cd * 10) : 0.65;
  hero.visible = hurt < 0.45 || Math.sin(hurt * 45) > 0;
  let target = Infinity;
  for (let o of items) {
    if (o.type === "enemyProjectile") {
      o.pos.x += o.vx * dt;
      o.pos.z += o.vz * dt;
      o.life -= dt;
      const gx = Math.round(o.pos.x / 3),
        gz = Math.round(o.pos.z / 3);
      if (Math.hypot(o.pos.x - p.x, o.pos.z - p.z) < 0.82 && hurt <= 0) {
        hp -= block ? 4 : o.damage;
        hurt = 0.65;
        o.dead = true;
        burst(o.pos, 0xff586e);
      } else if (o.life <= 0 || grid[gz]?.[gx] !== 0) o.dead = true;
      continue;
    }
    if (o.type === "projectile") {
      o.pos.x += o.vx * dt;
      o.pos.z += o.vz * dt;
      o.life -= dt;
      const gx = Math.round(o.pos.x / 3),
        gz = Math.round(o.pos.z / 3);
      const hit = items.find(
        (targetItem) =>
          !targetItem.dead &&
          hostileTypes.includes(targetItem.type) &&
          targetItem.room === o.room &&
          Math.hypot(targetItem.pos.x - o.pos.x, targetItem.pos.z - o.pos.z) < 0.8,
      );
      const explosive = ["grenade", "rocket"].includes(o.weapon);
      if (hit || o.life <= 0 || grid[gz]?.[gx] !== 0) {
        if (explosive) {
          burst(o.pos, o.weapon === "rocket" ? 0xff6a32 : 0xffc34c);
          for (const targetItem of items)
            if (
              !targetItem.dead &&
              hostileTypes.includes(targetItem.type) &&
              targetItem.room === o.room &&
              Math.hypot(targetItem.pos.x - o.pos.x, targetItem.pos.z - o.pos.z) < o.radius
            )
              targetItem.life -= o.damage;
        } else if (hit) {
          hit.life -= o.damage;
          burst(o.pos, o.weapon === "flame" ? 0xff713c : 0x70eaff);
        }
        o.dead = true;
      }
      continue;
    }
    if (o.type === "trap") o.obj.spikes.visible = active;
    let d = o.pos.distanceTo(p),
      enemy = hostileTypes.includes(o.type);
    if (o.type === "boss") {
      let damage = encounter(o, world, p, dt, clear);
      if (damage && hurt <= 0) {
        hp -= block ? 5 : damage;
        hurt = 0.85;
      }
    }
    if (
      enemy &&
      o.room > roomIndex &&
      items.some((d) => d.type === "door" && !d.dead && d.room === roomIndex)
    )
      continue;
    if (enemy && d < 10 && clear(o.pos, p)) {
      o.obj.lookAt(p.x, 0, p.z);
      if (o.type === "shooter" || o.type === "mage") {
        if (d > 5) o.obj.translateZ(dt * (o.type === "mage" ? 1.3 : 1.05));
        o.fireCooldown = (o.fireCooldown ?? (o.type === "mage" ? 1.3 : 1.8)) - dt;
        if (o.fireCooldown <= 0) {
          const angle = Math.atan2(p.x - o.pos.x, p.z - o.pos.z),
            speed = o.type === "mage" ? 8 : 11,
            shot = actor("enemyShot", o.pos.x, o.pos.z);
          shot.position.y = 0.9;
          items.push({
            type: "enemyProjectile",
            room: o.room,
            damage: o.type === "mage" ? 17 : 11,
            life: Math.max(0.8, Math.min(1.7, d / speed)),
            vx: Math.sin(angle) * speed,
            vz: Math.cos(angle) * speed,
            obj: shot,
            pos: shot.position,
          });
          o.fireCooldown = o.type === "mage" ? 1.65 : 2.15;
        }
      } else if (o.type !== "boss" && d > 1.18)
        o.obj.translateZ(dt * (o.type === "brute" ? 0.9 : 1.45));
      if (
        swing &&
        ["melee", "shield"].includes(definition.kind) &&
        d < definition.range &&
        d < target
      ) {
        hero.rotation.y = Math.atan2(o.pos.x - p.x, o.pos.z - p.z);
        target = d;
        burst(o.pos, 0xff4840);
        o.life -= definition.damage + state.power * 3;
      }
      if (o.life <= 0) {
        if (o.type === "boss") {
          removeWarnings(o);
          tell(lords[world] + " · Derrotado");
        }
        state.kills++;
        state.gold += 2;
        o.dead = true;
        continue;
      }
    }
    if (
      hurt <= 0 &&
      ((enemy && d < 1.45) ||
        (active && o.type === "trap" && d < 0.98 && p.y < 0.36))
    ) {
      hp -= block && enemy ? 3 : o.type === "boss" ? 26 : o.type === "brute" ? 22 : 12;
      hurt = 0.85;
    }
    if (["coin", "key"].includes(o.type)) {
      o.obj.rotation.y += dt * 2;
      if (d < 1.24) {
        if (o.type === "key") needed--;
        else state.gold++;
        o.dead = true;
        sound.rate(1.4);
        sound.play();
      }
    }
    if (o.type === "chest") {
      o.obj.rotation.y = Math.sin(performance.now() / 900) * 0.05;
      if (o.dropObj) o.dropObj.rotation.y += dt * 1.2;
    }
    if (o.type === "weaponDrop") o.obj.rotation.y += dt * 1.7;
  }
  items = items.filter((o) => {
    if (o.dead)
      burst(
        o.pos,
        o.type === "coin" ? 0xffbf30 : o.type === "chest" ? 0xffb84a : 0x56ffff,
      );
    if (o.dead) scene.remove(o.obj);
    return !o.dead;
  });
  for (const door of items.filter((o) => o.type === "door")) {
    const roomThreat = items.some(
      (o) =>
        !o.dead &&
        hostileTypes.includes(o.type) &&
        o.room === door.room,
    );
    if (!roomThreat) {
      physics.removeCollider(door.collider, true);
      door.dead = true;
      scene.remove(door.obj);
      if (roomIndex === door.room)
        tell(`¡Sala ${door.room + 1} despejada! La puerta está abierta`);
    }
  }
  items = items.filter((o) => !o.dead);
  if (state.practice && !boss() && hp > 0) {
    menu("Victoria", lords[world] + " ha caído.", [
      ["Otro duelo", arenas],
      ["Menú", home],
    ]);
    return;
  }
  if (hp <= 0)
    menu("Has caído", "Vuelve al inicio de esta cámara.", [
      [
        "Reintentar",
        () => {
          if (state.practice) return practice(state.level);
          state = structuredClone(saved);
          start();
        },
      ],
      ["Menú", home],
    ]);
}
function draw() {
  let b = boss();
  renderArsenal();
  const weaponSlot = Math.max(0, state.weapons.indexOf(weapon)),
    nearestUse = items
      .filter((o) => !o.dead && ["chest", "merchant"].includes(o.type))
      .sort((a, b) => a.pos.distanceTo(p) - b.pos.distanceTo(p))[0];
  $("hud").innerHTML =
    "<small>◆　NIVEL " +
    state.level +
    "</small><br>" +
    worlds[world] +
    '<i><em style="width:' +
    Math.max(0, (hp / (100 + state.armor * 15)) * 100) +
    '%"></em></i>Vida ' +
    Math.max(0, hp) +
    "　 Energía " +
    Math.floor(energy) +
    "<br>" +
    weapons[weapon].name +
    " · Ranura " + (weaponSlot + 1) + "/" + state.weapons.length +
    "<br>◈ " +
    state.gold +
    "　 " +
    keyName("KeyH") +
    " × " +
    state.potions +
    "<br>Q · Poder: " +
    (powerCooldown > 0 ? Math.ceil(powerCooldown) + " s" : "LISTO") +
    (state.practice
      ? ""
      : '<br><span style="color:' +
        (active ? "#ff8278" : "#b3e8da") +
        '">Trampas ' +
        (active ? "activas" : "apagadas") +
        " · " +
        Math.ceil((3000 - (trapTime % 3000)) / 1000) +
        " s</span>") +
    (b
      ? "<br>" +
        lords[world] +
        " · " +
        b.life +
        " · F" +
        (b.phase || 1) +
        (b.zones ? "<br>⚠ " + spells[world] : "")
      : "");
  let objective = "Portal verde · " + keyName("KeyE");
  if (b) objective = "Derrota al guardián";
  if (needed) objective = "Recoge los sellos celestes · Faltan " + needed;
  if (!state.practice && items.some((o) => o.type === "chest" && o.room === roomIndex))
    objective = "Sala despejada · Acércate al cofre para conseguir un arma";
  if (!state.practice && items.some((o) => hostileTypes.includes(o.type) && o.room === roomIndex))
    objective = "Sala " + (roomIndex + 1) + "/3 · Derrota a los enemigos";
  if (pendingWeapon != null)
    objective = "Arma nueva: " + weapons[pendingWeapon].name + " · elige un cuadro del arsenal";
  if (pendingWeapon == null && nearestUse && nearestUse.pos.distanceTo(p) < 2.8) {
    if (nearestUse.type === "merchant") objective = "E · Abrir tienda de armas y pociones";
    else if (items.some((o) => !o.dead && hostileTypes.includes(o.type) && o.room === nearestUse.room))
      objective = "Derrota a los enemigos para abrir el cofre";
    else objective = "E · Abrir cofre y elegir un arma";
  }
  $("guide").textContent =
    (performance.now() < until ? notice : objective) +
    (matchMedia("(pointer:coarse),(max-width:760px)").matches
      ? ""
      : "　 |　 " +
        keyName("KeyF") + " Atacar　 " +
        keyName("KeyQ") + " Poder　 " +
        "1–5 Armas　 " +
        keyName("KeyM") +
        " Mapa　 " +
        keyName("KeyI") +
        " Tienda　 " +
        keyName("Escape") +
        " Pausa");
  grid.forEach((r, z) =>
    r.forEach((w, x) => {
      ctx.fillStyle = w ? "#101624" : "#505973";
      ctx.fillRect(x * 6, z * 6, 6, 6);
    }),
  );
  function dot(pos, c, r) {
    ctx.fillStyle = c;
    ctx.fillRect(pos.x * 2 + 3 - r, pos.z * 2 + 3 - r, r * 2, r * 2);
  }
  items.forEach((o) =>
    dot(
      o.pos,
      {
        gate: "#59ff90",
        key: "#46fbff",
        coin: "#ffc343",
        chest: "#ffb84a",
        door: "#e45b61",
        projectile: "#74eaff",
        enemyProjectile: "#ff405c",
        trap: active ? "#ff3429" : "#929bab",
        enemy: "#ff76a0",
        shooter: "#65dfff",
        brute: "#ff8955",
        mage: "#cd79ff",
        merchant: "#8dffc0",
        boss: "#fc47bd",
      }[o.type],
      o.type === "trap" ? 1 : 2,
    ),
  );
  dot(p, "white", 3);
}
let last = 0,
  ui = 0;
function frame(now) {
  let dt = Math.min(0.05, (now - last) / 1000);
  const elapsed = now - last;
  last = now;
  if (panel.open && document.body.classList.contains("cover")) portrait(p);
  if (!panel.open && dt > 0) {
    trapTime = (trapTime + elapsed) % 6000;
    if (active !== trapTime < 3000) ui = -100;
    active = trapTime < 3000;
    tick(dt);
    follow(
      state.practice && boss()
        ? p.clone().lerp(boss().pos, 0.48).setY(0.82)
        : p,
    );
    if (now - ui > 90) {
      draw();
      ui = now;
    }
  }
  requestAnimationFrame(frame);
}
R.init().then(() => {
  state = { level: 1, seed: 87, armor: 0, potions: 2, gold: 0 };
  start();
  home();
  requestAnimationFrame(frame);
});
