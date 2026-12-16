import * as T from "three";
import { scene, burst } from "./world";
const circle = new T.RingGeometry(0.91, 1, 36),
  disc = new T.CircleGeometry(1, 36);
const colors = [0xff415d, 0xb3ff42, 0xff6200, 0xc273ff, 0xffda65];
export const spells = [
  "Onda oscura",
  "Raíces",
  "Aliento de fuego",
  "Salto del vacío",
  "Juicio solar",
];
export function encounter(o, w, p, dt, clear) {
  o.total ??= o.life;
  o.phase = Math.min(
    w === 4 ? 3 : 2,
    1 + Math.floor((1 - o.life / o.total) * (w === 4 ? 3 : 2)),
  );
  o.timer ??= 1;
  o.timer -= dt;
  let d = p.distanceTo(o.pos),
    visible = d < 10 && clear(o.pos, p);
  if (o.zones) {
    if (o.timer > 0) {
      for (let z of o.zones)
        z.children[1].material.opacity = 0.25 + 0.2 * Math.sin(o.timer * 20);
      return 0;
    }
    let hit = false;
    for (let z of o.zones) {
      if (Math.hypot(z.position.x - p.x, z.position.z - p.z) < z.scale.x)
        hit = true;
      burst(z.position, colors[w]);
      scene.remove(z);
      z.children.forEach((m) => m.material.dispose());
    }
    if (w === 3 || (w === 4 && o.phase === 3)) {
      o.pos.copy(o.home);
      burst(o.pos, colors[w]);
    }
    o.zones = null;
    o.timer = 2.2 - 0.36 * o.phase;
    return hit && p.y < 0.57 ? 15 + 3 * w : 0;
  }
  if (!visible) return 0;
  if (o.timer > 0) {
    if (d > 1.55) o.obj.translateZ(dt * [2.15, 1.35, 1.9, 1.7, 2.4][w]);
    return 0;
  }
  o.timer = [0.92, 1.15, 1, 0.85, 1.1][w] - 0.09 * (o.phase - 1);
  o.zones = [];
  function mark(x, z, r) {
    let g = new T.Group();
    g.position.set(x, 0.115, z);
    g.scale.setScalar(r);
    for (let geometry of [circle, disc]) {
      let m = new T.Mesh(
        geometry,
        new T.MeshBasicMaterial({
          color: colors[w],
          side: T.DoubleSide,
          transparent: true,
          opacity: geometry === circle ? 1 : 0.3,
          depthWrite: false,
        }),
      );
      m.rotation.x = -Math.PI / 2;
      g.add(m);
    }
    scene.add(g);
    o.zones.push(g);
  }
  if (w === 0) {
    mark(o.pos.x, o.pos.z, 2.65);
    if (o.phase === 2 || d > 2.6) mark(p.x, p.z, 1.25);
  }
  if (w === 1 || w === 4) {
    mark(p.x, p.z, 1.62);
    for (let i = 0; i < 2 + o.phase; i++) {
      let a = (i * 2 * Math.PI) / (2 + o.phase) + o.life;
      mark(p.x + Math.cos(a) * 2.55, p.z + Math.sin(a) * 2.55, 1.05);
    }
    if (w === 4 && o.phase >= 2) mark(o.pos.x, o.pos.z, 2.75);
  }
  if (w === 2) {
    for (let i = 1; i <= 7; i++)
      mark(
        o.pos.x + (((p.x - o.pos.x) * i) / Math.max(d, 0.1)) * 1.25,
        o.pos.z + (((p.z - o.pos.z) * i) / Math.max(d, 0.1)) * 1.25,
        0.76 + i * 0.08 + o.phase * 0.12,
      );
  }
  if (w === 3) {
    mark(p.x, p.z, 1.85);
    if (o.phase === 2) mark(o.home.x, o.home.z, 2.2);
  }
  return 0;
}
export function removeWarnings(o) {
  for (let g of o.zones || []) {
    scene.remove(g);
    g.children.forEach((m) => m.material.dispose());
  }
}
