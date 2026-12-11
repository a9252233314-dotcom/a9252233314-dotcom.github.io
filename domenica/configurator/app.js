"use strict";
// Sofa configurator: one rendered frame per fabric, shown part by part through zones.png.
// A swatch is dragged onto a part with a finger or the mouse, or applied to the chosen part by a tap.

const CONFIG = window.CONFIG;
const LAYERS = "/domenica/ru/thick-piping-demo/";
const WIDTH = 1800, HEIGHT = 1200;
const ZONES = ["seat", "back-left", "back-right", "arm-left", "arm-right"]; // ids 1..5 in zones.png
const BASE = "base";

const FAMILIES = [
  { id: "monaco", name: "Monaco", collection: "monaco",
    codes: ["6", "7", "11", "18", "24", "25", "27", "29", "36", "40", "47", "48", "49", "66", "68", "76", "80", "82", "87", "90", "152-66", "152-80", "152-95"],
    thumb: code => `/domenica/media/monaco/${code}-thumb.webp` },
  { id: "yanki", name: "YANKI", collection: "yanki",
    codes: ["01-06", "01-03", "01-04", "14-01", "55-14", "14-02", "55-11", "55-05", "55-07", "55-18", "01-01", "55-19"],
    thumb: code => `${LAYERS}yanki/${code}/swatch.webp` },
];

const stage = document.querySelector("#stage");
const canvas = document.querySelector("#sofa");
const context = canvas.getContext("2d");
const status = document.querySelector("#status");
const chips = document.querySelector("#zones");
const tabs = document.querySelector("#tabs");
const strip = document.querySelector("#swatches");
const more = document.querySelector("#more");
const narrow = matchMedia("(max-width: 800px)");

const images = new Map();        // fabric -> Promise of a decoded image
const ready = new Map();         // fabric -> decoded image
const state = new Map(ZONES.map(zone => [zone, BASE]));
const masks = new Map(), tints = new Map();
let solid, partition;            // zone ids per pixel: upholstery itself, and the clip areas
let selected = "all", hover = null, family = FAMILIES[0], drag = null, revision = 0;
const scratch = Object.assign(document.createElement("canvas"), { width: WIDTH, height: HEIGHT });

const source = fabric => fabric === BASE ? "/domenica/configurator/base.webp"
  : `${LAYERS}${fabric.split(":")[0]}/${fabric.split(":")[1]}/sofa.webp?v=3`;

function load(fabric) {
  if (!images.has(fabric)) {
    const image = new Image();
    image.src = source(fabric);
    images.set(fabric, image.decode().then(() => { ready.set(fabric, image); return image; })
      .catch(error => { images.delete(fabric); throw error; }));
  }
  return images.get(fabric);
}

function label(fabric) {
  if (fabric === BASE) return CONFIG.text.base;
  const [id, code] = fabric.split(":");
  return `${FAMILIES.find(item => item.id === id).name} ${code}`;
}

// ---------- drawing ----------

/** Part of the frame shown: the whole room on a wide screen, closer to the sofa on a phone. */
const view = () => narrow.matches ? { x: 180, y: 430, w: 1400, h: 740 } : { x: 0, y: 0, w: WIDTH, h: HEIGHT };

function maskFor(zone, ids, colour) {
  const id = ZONES.indexOf(zone) + 1;
  const mask = Object.assign(document.createElement("canvas"), { width: WIDTH, height: HEIGHT });
  const data = new ImageData(WIDTH, HEIGHT);
  for (let i = 0; i < ids.length; i++) {
    if (ids[i] === id) data.data.set(colour, i * 4);
  }
  mask.getContext("2d").putImageData(data, 0, 0);
  return mask;
}

function draw() {
  const box = view();
  if (canvas.width !== box.w || canvas.height !== box.h) { canvas.width = box.w; canvas.height = box.h; }
  const base = ready.get(BASE);
  if (!base) return;
  const fabrics = new Set(state.values());
  const paint = (target, image) => target.drawImage(image, box.x, box.y, box.w, box.h, 0, 0, box.w, box.h);
  const only = fabrics.size === 1 ? ready.get([...fabrics][0]) : null;
  paint(context, only || base);
  if (!only && partition) {
    const work = scratch.getContext("2d");
    for (const zone of ZONES) {
      const image = ready.get(state.get(zone));
      if (state.get(zone) === BASE || !image) continue;
      if (!masks.has(zone)) masks.set(zone, maskFor(zone, partition, [255, 255, 255, 255]));
      work.globalCompositeOperation = "copy";
      work.drawImage(image, 0, 0);
      work.globalCompositeOperation = "destination-in";
      work.drawImage(masks.get(zone), 0, 0);
      paint(context, scratch);
    }
  }
  const marked = hover || (selected === "all" ? null : selected);
  if (marked && solid) {
    for (const zone of marked === "all" ? ZONES : [marked]) {
      if (!tints.has(zone)) tints.set(zone, maskFor(zone, solid, [255, 255, 255, 255]));
      context.globalAlpha = hover ? 0.38 : 0.16;
      paint(context, tints.get(zone));
    }
    context.globalAlpha = 1;
  }
}

/** Load whatever the current choice needs, then show it at once. */
async function show() {
  const current = ++revision;
  controls();
  const needed = [...new Set([BASE, ...state.values()])];
  if (needed.some(fabric => !ready.has(fabric))) setStatus(CONFIG.text.loading);
  try {
    await Promise.all(needed.map(load));
  } catch {
    if (current === revision) setStatus(CONFIG.text.failed);
    return;
  }
  if (current === revision) { setStatus(""); draw(); }
}

const setStatus = message => { status.textContent = message; };

function apply(zone, fabric) {
  for (const id of zone === "all" ? ZONES : [zone]) state.set(id, fabric);
  show();
  remember();
}

// ---------- controls ----------

function controls() {
  const values = new Set(state.values());
  for (const chip of chips.children) {
    const zone = chip.dataset.zone;
    const fabric = zone === "all" ? (values.size === 1 ? [...values][0] : null) : state.get(zone);
    chip.setAttribute("aria-pressed", String(zone === selected));
    chip.querySelector("small").textContent = fabric ? label(fabric) : CONFIG.text.mixed;
  }
  const chosen = selected === "all" ? (values.size === 1 ? [...values][0] : null) : state.get(selected);
  for (const button of strip.children) button.setAttribute("aria-pressed", String(button.dataset.fabric === chosen));
}

function select(zone) {
  selected = zone;
  controls();
  draw();
}

function showFamily(next) {
  family = next;
  for (const tab of tabs.children) tab.setAttribute("aria-selected", String(tab.dataset.family === next.id));
  strip.replaceChildren(...next.codes.map(code => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "swatch";
    button.dataset.fabric = `${next.id}:${code}`;
    button.setAttribute("aria-label", `${next.name} ${code}`);
    const image = new Image();
    image.src = next.thumb(code);
    image.alt = "";
    image.draggable = false;
    image.loading = "lazy";
    const text = document.createElement("span");
    text.textContent = code;
    button.append(image, text);
    return button;
  }));
  strip.scrollLeft = 0;
  more.href = `/domenica/${CONFIG.lang}/fabric/${next.collection}/`;
  more.textContent = `${CONFIG.text.collection} ${next.name} →`;
  controls();
}

// ---------- which part is under a point of the screen ----------

function zoneAt(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  if (!solid || clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  const box = view();
  const x = box.x + (clientX - rect.left) / rect.width * box.w;
  const y = box.y + (clientY - rect.top) / rect.height * box.h;
  // a finger is not precise: look at the point first, then in growing rings around it
  for (const radius of [0, 14, 28]) {
    for (let step = 0; step < (radius ? 8 : 1); step++) {
      const px = Math.round(x + radius * Math.cos(step * Math.PI / 4));
      const py = Math.round(y + radius * Math.sin(step * Math.PI / 4));
      const id = px >= 0 && px < WIDTH && py >= 0 && py < HEIGHT ? solid[py * WIDTH + px] : 0;
      if (id) return ZONES[id - 1];
    }
  }
  return null;
}

// ---------- drag and drop (finger, pen and mouse alike) ----------

function moveDrag(event) {
  if (!drag || event.pointerId !== drag.id) return;
  if (!drag.ghost) {
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
    drag.ghost = document.createElement("div");
    drag.ghost.className = "ghost";
    drag.ghost.append(drag.button.querySelector("img").cloneNode(), document.createElement("b"));
    document.body.append(drag.ghost);
    load(drag.button.dataset.fabric).catch(() => {});
    document.body.classList.add("dragging");
  }
  event.preventDefault();
  // under a finger the sample would be hidden, so it floats above and drops where it is seen
  const x = event.clientX, y = event.clientY - (event.pointerType === "mouse" ? 0 : 56);
  drag.ghost.style.transform = `translate(${x}px, ${y}px)`;
  const zone = zoneAt(x, y);
  drag.ghost.querySelector("b").textContent = zone ? CONFIG.zones[zone] : "";
  if (zone !== drag.zone) {
    drag.zone = zone;
    hover = zone;
    draw();
  }
}

function endDrag(event) {
  if (!drag || event.pointerId !== drag.id) return;
  const { ghost, zone, button } = drag;
  drag = null;
  if (!ghost) return;
  ghost.remove();
  document.body.classList.remove("dragging");
  hover = null;
  strip.dataset.dragged = "1";                       // the click that may follow is not a tap
  setTimeout(() => delete strip.dataset.dragged, 60);
  if (zone && event.type === "pointerup") {
    selected = zone;
    apply(zone, button.dataset.fabric);
  } else {
    draw();
  }
}

strip.addEventListener("pointerdown", event => {
  const button = event.target.closest(".swatch");
  if (button && event.isPrimary && event.button === 0) {
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, button, ghost: null, zone: null };
  }
});
addEventListener("pointermove", moveDrag, { passive: false });
addEventListener("pointerup", endDrag);
addEventListener("pointercancel", endDrag);
strip.addEventListener("contextmenu", event => event.preventDefault()); // long press must not open a menu

strip.addEventListener("click", event => {
  const button = event.target.closest(".swatch");
  if (button && !strip.dataset.dragged) apply(selected, button.dataset.fabric);
});

canvas.addEventListener("click", event => {
  const zone = zoneAt(event.clientX, event.clientY);
  select(zone && zone !== selected ? zone : "all");
});

// ---------- address, reset, share ----------

function remember() {
  const url = new URL(location.href);
  url.search = "";
  if ([...state.values()].some(fabric => fabric !== BASE)) {
    url.searchParams.set("set", ZONES.map(zone => state.get(zone)).join(","));
  }
  history.replaceState(null, "", url);
}

function restore() {
  const known = new Set([BASE, ...FAMILIES.flatMap(item => item.codes.map(code => `${item.id}:${code}`))]);
  const query = new URLSearchParams(location.search);
  const set = (query.get("set") || "").split(",");
  if (set.length === ZONES.length && set.every(fabric => known.has(fabric))) {
    ZONES.forEach((zone, i) => state.set(zone, set[i]));
  }
  const one = `${query.get("fabric")}:${query.get("color")}`;   // links like ?fabric=monaco&color=48
  if (known.has(one)) ZONES.forEach(zone => state.set(zone, one));
}

document.querySelector("#reset").addEventListener("click", () => { selected = "all"; apply("all", BASE); });
document.querySelector("#share").addEventListener("click", async () => {
  try {
    if (navigator.share && narrow.matches) await navigator.share({ url: location.href });
    else { await navigator.clipboard.writeText(location.href); setStatus(CONFIG.text.copied); }
  } catch { /* closed by the visitor */ }
});

// ---------- start ----------

async function readZones() {
  const image = new Image();
  image.src = "/domenica/configurator/zones.png?v=1";
  await image.decode();
  const sheet = Object.assign(document.createElement("canvas"), { width: WIDTH, height: HEIGHT });
  const pen = sheet.getContext("2d", { willReadFrequently: true });
  pen.drawImage(image, 0, 0);
  const pixels = pen.getImageData(0, 0, WIDTH, HEIGHT).data;
  solid = new Uint8Array(WIDTH * HEIGHT);
  partition = new Uint8Array(WIDTH * HEIGHT);
  for (let i = 0; i < solid.length; i++) {
    solid[i] = Math.round(pixels[i * 4] / 40);          // red: the upholstery itself
    partition[i] = Math.round(pixels[i * 4 + 1] / 40);  // green: the same parts with a margin
  }
}

for (const zone of ["all", ...ZONES]) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.dataset.zone = zone;
  const title = document.createElement("span");
  title.textContent = CONFIG.zones[zone];
  chip.append(title, document.createElement("small"));
  chip.addEventListener("click", () => select(zone));
  chips.append(chip);
}
for (const item of FAMILIES) {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.setAttribute("role", "tab");
  tab.dataset.family = item.id;
  tab.textContent = `${item.name} · ${item.codes.length}`;
  tab.addEventListener("click", () => showFamily(item));
  tabs.append(tab);
}
restore();
showFamily(FAMILIES.find(item => [...state.values()][0].startsWith(item.id + ":")) || family);
narrow.addEventListener("change", draw);
show();
readZones().then(draw).catch(() => setStatus(CONFIG.text.failed));
