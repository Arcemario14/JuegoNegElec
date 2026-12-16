const labels = {
  KeyW: "Avanzar",
  KeyS: "Retroceder",
  KeyA: "Izquierda",
  KeyD: "Derecha",
  ShiftLeft: "Correr",
  Space: "Saltar",
  KeyF: "Atacar",
  KeyG: "Defender",
  KeyH: "Poción",
  KeyE: "Interactuar / portal",
  KeyQ: "Poder especial",
  KeyI: "Tienda",
  KeyM: "Mapa",
  KeyV: "Sonido",
  Escape: "Pausa",
  Digit1: "Ranura de arma 1",
  Digit2: "Ranura de arma 2",
  Digit3: "Ranura de arma 3",
  Digit4: "Ranura de arma 4",
  Digit5: "Ranura de arma 5",
};
const defaults = Object.fromEntries(Object.keys(labels).map((k) => [k, k]));
const mouseActions = {
    KeyF: "Atacar",
    KeyG: "Defender",
    KeyQ: "Poder especial",
    KeyE: "Interactuar",
    KeyH: "Poción",
    Next: "Cambiar arma",
  },
  defaultMouseBinds = { KeyF: 0, KeyG: 2 },
  mouseNames = ["Izquierdo", "Central", "Derecho", "Lateral atrás", "Lateral adelante"];
let binds = { ...defaults },
  waiting = null,
  waitingMouse = null,
  suppressConfigClickUntil = 0,
  mouseBinds = { ...defaultMouseBinds };
try {
  Object.assign(binds, JSON.parse(localStorage.umbralKeys));
} catch {}
try {
  Object.assign(mouseBinds, JSON.parse(localStorage.umbralMouseKeys));
} catch {}
export const name = (k) => binds[k].replace(/^(Key|Digit)/, "");
const mouseName = (button) => mouseNames[button] || "Sin asignar";
export function settings(back, menu) {
  function render() {
    waiting = null;
    waitingMouse = null;
    menu(
      "Controles",
      "Configura el teclado y los botones del ratón. En mouse gamer puedes asignar los botones laterales a acciones.<br>Ratón · izquierdo ataca, derecho defiende, central gira si no lo reasignas.<br>En celular arrastra para girar y pellizca para acercar.",
      [
        ["Volver", back],
        [
          "Restablecer",
          () => {
            binds = { ...defaults };
            mouseBinds = { ...defaultMouseBinds };
            save();
            saveMouse();
            render();
          },
        ],
      ],
    );
    let box = document.createElement("section");
    box.className = "bindings";
    panel.prepend(box);
    panel.querySelector("p").after(box);
    for (let k in labels) {
      let b = document.createElement("button");
      b.textContent = labels[k] + " · " + name(k);
      b.onclick = () => {
        render();
        waiting = (code) => {
          let old = action(code);
          if (old) binds[old] = binds[k];
          binds[k] = code;
          save();
          render();
        };
        panel.querySelector("p").textContent = labels[k] + " · Pulsa una tecla";
      };
      box.append(b);
    }
    let mouseBox = document.createElement("section");
    mouseBox.className = "bindings mouse-bindings";
    mouseBox.innerHTML = "<b>Botones del ratón</b>";
    panel.querySelector("p").after(mouseBox);
    for (let k in mouseActions) {
      let b = document.createElement("button");
      b.textContent = mouseActions[k] + " · " + mouseName(mouseBinds[k]);
      b.onclick = () => {
        if (performance.now() < suppressConfigClickUntil) return;
        waiting = null;
        waitingMouse = k;
        panel.querySelector("p").textContent =
          mouseActions[k] + " · Pulsa el botón del ratón que quieres asignar";
      };
      mouseBox.append(b);
    }
  }
  function save() {
    try {
      localStorage.umbralKeys = JSON.stringify(binds);
    } catch {}
  }
  function saveMouse() {
    try {
      localStorage.umbralMouseKeys = JSON.stringify(mouseBinds);
    } catch {}
  }
  render();
}
const panel = document.querySelector("dialog"),
  action = (code) => Object.keys(binds).find((k) => binds[k] === code);
export let stick = { x: 0, z: 0 };
export function controls(press, release) {
  window.addEventListener(
    "mousedown",
    (e) => {
      if (waitingMouse && panel.open) {
        e.preventDefault();
        e.stopPropagation();
        for (let k of Object.keys(mouseBinds))
          if (k !== waitingMouse && mouseBinds[k] === e.button) mouseBinds[k] = null;
        mouseBinds[waitingMouse] = e.button;
        suppressConfigClickUntil = performance.now() + 250;
        waitingMouse = null;
        try {
          localStorage.umbralMouseKeys = JSON.stringify(mouseBinds);
        } catch {}
        panel.querySelectorAll(".mouse-bindings button").forEach((button, index) => {
          const key = Object.keys(mouseActions)[index];
          button.textContent = mouseActions[key] + " · " + mouseName(mouseBinds[key]);
        });
        const current = panel.querySelector("p");
        if (current) current.textContent = "Botón del ratón guardado.";
        return;
      }
      if (panel.open || e.target.closest?.("#arsenal, dialog, #touch, button")) return;
      const k = Object.keys(mouseBinds).find((actionKey) => mouseBinds[actionKey] === e.button);
      if (k) {
        e.preventDefault();
        e.stopPropagation();
        press(k);
      }
    },
    true,
  );
  window.addEventListener(
    "mouseup",
    (e) => {
      const k = Object.keys(mouseBinds).find((actionKey) => mouseBinds[actionKey] === e.button);
      if (k) release(k);
    },
    true,
  );
  window.addEventListener(
    "auxclick",
    (e) => {
      if (Object.values(mouseBinds).includes(e.button)) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  window.onkeydown = (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (waiting && panel.open) {
      e.preventDefault();
      waiting(e.code);
      return;
    }
    if (panel.open) return;
    let k = action(e.code);
    if (k) {
      e.preventDefault();
      press(k);
    }
  };
  window.onkeyup = (e) => release(action(e.code));
  let touch = document.createElement("div");
  touch.id = "touch";
  document.body.append(touch);
  touch.innerHTML =
    '<div id="pad"><div></div></div><div id="tools"></div><div id="moves"></div>';
  let pad = document.getElementById("pad");
  pad.onpointerdown = (e) => {
    if (pad.idTouch != null) return;
    pad.idTouch = e.pointerId;
    pad.setPointerCapture(e.pointerId);
    pad.onpointermove(e);
  };
  pad.onpointermove = (e) => {
    if (e.pointerId !== pad.idTouch) return;
    let r = pad.getBoundingClientRect(),
      x = ((e.clientX - r.left) * 2) / r.width - 1,
      z = ((e.clientY - r.top) * 2) / r.height - 1,
      d = Math.max(1, Math.hypot(x, z));
    stick = { x: x / d, z: z / d };
    pad.firstChild.style.transform =
      "translate(" + (x / d) * 80 + "%," + (z / d) * 80 + "%)";
  };
  pad.onlostpointercapture = () => {
    pad.idTouch = null;
    stick = { x: 0, z: 0 };
    pad.firstChild.style.transform = "";
  };
  for (let [k, text] of Object.entries({
    Escape: "Pausa",
    KeyI: "Tienda",
    KeyM: "Mapa",
    KeyV: "♫",
    KeyH: "Poción",
    KeyE: "Usar",
    KeyQ: "Poder",
    Next: "Arma",
    KeyG: "Escudo",
    Space: "Salto",
    KeyF: "Atacar",
  })) {
    let b = document.createElement("button");
    b.textContent = text;
    document
      .getElementById(
        ["Escape", "KeyI", "KeyM", "KeyV"].includes(k) ? "tools" : "moves",
      )
      .append(b);
    if (!["KeyF", "KeyG"].includes(k)) {
      b.onclick = () => {
        press(k);
        release(k);
      };
      continue;
    }
    b.onpointerdown = (e) => {
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      press(k);
    };
    b.onlostpointercapture = () => release(k);
  }
}
