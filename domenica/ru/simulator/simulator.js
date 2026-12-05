const palette = [
  { code: "09", family: "Бежевый", hex: "#9e8f7b" },
  { code: "11", family: "Коричневый", hex: "#67594c" },
  { code: "266", family: "Красный", hex: "#751c1f" },
  { code: "27", family: "Коричневый", hex: "#554538" },
  { code: "271", family: "Серый", hex: "#525152" },
  { code: "30", family: "Красный", hex: "#832616" },
  { code: "300", family: "Серый", hex: "#7d7d7d" },
  { code: "302", family: "Розовый", hex: "#582e37" },
  { code: "324", family: "Розовый", hex: "#7a4a4a" },
  { code: "336", family: "Серый", hex: "#cdcdcd" },
  { code: "347", family: "Синий", hex: "#58646e" },
  { code: "357", family: "Оранжевый", hex: "#bc863f" },
  { code: "407", family: "Зелёный", hex: "#66613c" },
  { code: "434", family: "Синий", hex: "#1a4c77" },
  { code: "51", family: "Бежевый", hex: "#dcd2bf" },
  { code: "53", family: "Серый", hex: "#353b40" },
  { code: "56", family: "Белый", hex: "#eceadd" },
  { code: "60", family: "Чёрный", hex: "#242e36" },
  { code: "90", family: "Бежевый", hex: "#bdb298" },
  { code: "93", family: "Зелёный", hex: "#323a33" }
];

const parts = {
  body: "Корпус",
  arms: "Подлокотники",
  back: "Спинка",
  seat: "Сидушка",
  pillows: "Подушки"
};
const imageUrl = function(code) { return "/domenica/media/alba/" + code + ".webp"; };
const defaultCode = "407";
const stateKey = "domenica-simulator-v1";
let selectedCode = defaultCode;
let activePart = "seat";
let assignments = { body: defaultCode, arms: defaultCode, back: defaultCode, seat: defaultCode, pillows: defaultCode };

const paletteList = document.getElementById("fabric-list");
const search = document.getElementById("fabric-search");
const familyFilter = document.getElementById("family-filter");
const selectedName = document.getElementById("selected-name");
const selectedFamily = document.getElementById("selected-family");
const selectedPhoto = document.getElementById("selected-photo");
const activeZone = document.getElementById("active-zone");
const statusText = document.getElementById("simulator-status");
const sofaWrap = document.querySelector(".sofa-wrap");
const applyCode = document.getElementById("apply-code");

function getFabric(code) {
  return palette.find(function(item) { return item.code === code; }) || palette[0];
}
function setText(node, value) {
  if (node) node.textContent = value;
}
function readState() {
  try {
    const params = new URLSearchParams(location.search);
    const look = params.get("look");
    if (look) {
      look.split(",").forEach(function(pair) {
        const bits = pair.split(":");
        if (parts[bits[0]] && getFabric(bits[1])) assignments[bits[0]] = bits[1];
      });
      return;
    }
    const saved = JSON.parse(localStorage.getItem(stateKey) || "null");
    if (saved && saved.assignments) {
      Object.keys(parts).forEach(function(part) {
        if (getFabric(saved.assignments[part])) assignments[part] = saved.assignments[part];
      });
    }
  } catch (error) {}
}
function writeState() {
  try { localStorage.setItem(stateKey, JSON.stringify({ assignments: assignments })); } catch (error) {}
}
function updateShareUrl() {
  const query = Object.keys(parts).map(function(part) { return part + ":" + assignments[part]; }).join(",");
  const url = new URL(location.href);
  url.search = "?look=" + encodeURIComponent(query);
  history.replaceState(null, "", url);
}
function updatePattern(part, fabric) {
  const color = document.getElementById("color-" + part);
  const texture = document.getElementById("texture-" + part);
  if (color) color.setAttribute("fill", fabric.hex);
  if (texture) texture.setAttribute("href", imageUrl(fabric.code));
  document.querySelectorAll('[data-part="' + part + '"]').forEach(function(node) {
    node.style.setProperty("--fabric-color", fabric.hex);
  });
}
function applyPart(part, code, announce) {
  if (!parts[part]) return;
  assignments[part] = code;
  activePart = part;
  updatePattern(part, getFabric(code));
  renderInspector();
  writeState();
  if (announce !== false) setText(statusText, getFabric(code).code + " применён к зоне «" + parts[part].toLowerCase() + "».");
}
function renderPatterns() {
  Object.keys(parts).forEach(function(part) { updatePattern(part, getFabric(assignments[part])); });
}
function selectFabric(code) {
  if (!getFabric(code)) return;
  selectedCode = code;
  document.querySelectorAll(".fabric-card").forEach(function(card) {
    card.setAttribute("aria-pressed", String(card.dataset.code === code));
  });
  const fabric = getFabric(code);
  selectedPhoto.src = imageUrl(fabric.code);
  selectedPhoto.alt = "Alba " + fabric.code;
  if (applyCode) applyCode.value = fabric.code;
  setText(selectedName, "Alba " + fabric.code);
  setText(selectedFamily, fabric.family + " · перенесите на зону или нажмите «Применить»");
}
function renderPalette() {
  const query = search.value.trim().toLowerCase();
  const family = familyFilter.value;
  const shown = palette.filter(function(fabric) {
    return (!query || fabric.code.indexOf(query) > -1 || fabric.family.toLowerCase().indexOf(query) > -1) &&
      (!family || fabric.family === family);
  });
  paletteList.innerHTML = "";
  if (!shown.length) {
    paletteList.innerHTML = '<p class="empty">Ничего не найдено.</p>';
    return;
  }
  shown.forEach(function(fabric) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "fabric-card";
    card.draggable = true;
    card.dataset.code = fabric.code;
    card.setAttribute("aria-pressed", String(selectedCode === fabric.code));
    card.setAttribute("aria-label", "Alba " + fabric.code + ", " + fabric.family);
    card.innerHTML = '<img class="fabric-photo" src="' + imageUrl(fabric.code) + '" alt="">'
      + '<span class="fabric-meta"><strong>' + fabric.code + '</strong><span>' + fabric.family + '</span></span>';
    card.addEventListener("click", function() { selectFabric(fabric.code); });
    card.addEventListener("dragstart", function(event) {
      selectedCode = fabric.code;
      event.dataTransfer.setData("text/plain", fabric.code);
      event.dataTransfer.effectAllowed = "copy";
      selectFabric(fabric.code);
    });
    paletteList.appendChild(card);
  });
}
function renderInspector() {
  setText(activeZone, parts[activePart]);
  document.querySelectorAll(".part-button, .inspector-row").forEach(function(node) {
    node.classList.toggle("is-active", node.dataset.part === activePart);
  });
  Object.keys(parts).forEach(function(part) {
    const fabric = getFabric(assignments[part]);
    const row = document.querySelector('.inspector-row[data-part="' + part + '"]');
    if (!row) return;
    row.querySelector(".inspector-dot").style.setProperty("--fabric-color", fabric.hex);
    row.querySelector(".inspector-code").textContent = fabric.code;
  });
}
function setActivePart(part) {
  if (!parts[part]) return;
  activePart = part;
  document.querySelectorAll(".part").forEach(function(node) { node.classList.toggle("is-active", node.dataset.part === part); });
  renderInspector();
}
function dropOnPart(part, code) {
  if (!getFabric(code)) return;
  selectFabric(code);
  setActivePart(part);
  applyPart(part, code);
}
function updateFromForm() {
  const code = applyCode.value;
  applyPart(activePart, code);
}
function resetAll() {
  Object.keys(parts).forEach(function(part) { assignments[part] = defaultCode; });
  renderPatterns();
  setActivePart("seat");
  writeState();
  updateShareUrl();
  setText(statusText, "Все зоны возвращены к Alba 407.");
}
function shareLook() {
  updateShareUrl();
  const value = location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(function() {
      setText(statusText, "Ссылка на эту конфигурацию скопирована.");
    }).catch(function() { setText(statusText, value); });
  } else {
    setText(statusText, value);
  }
}
function bindPart(node) {
  const part = node.dataset.part;
  node.addEventListener("click", function() { setActivePart(part); });
  node.addEventListener("dragover", function(event) {
    event.preventDefault();
    node.classList.add("is-drop-target");
    sofaWrap.classList.add("drop-ready");
  });
  node.addEventListener("dragleave", function() {
    node.classList.remove("is-drop-target");
    sofaWrap.classList.remove("drop-ready");
  });
  node.addEventListener("drop", function(event) {
    event.preventDefault();
    node.classList.remove("is-drop-target");
    sofaWrap.classList.remove("drop-ready");
    dropOnPart(part, event.dataTransfer.getData("text/plain"));
  });
}
palette.forEach(function(fabric) { applyCode.add(new Option("Alba " + fabric.code, fabric.code)); });
readState();
renderPatterns();
renderPalette();
selectFabric(defaultCode);
renderInspector();
document.querySelectorAll(".part").forEach(bindPart);
document.querySelectorAll(".part-button, .inspector-row").forEach(function(node) {
  node.addEventListener("click", function() { setActivePart(node.dataset.part); });
});
document.getElementById("apply").addEventListener("click", updateFromForm);
document.getElementById("reset").addEventListener("click", resetAll);
document.getElementById("share").addEventListener("click", shareLook);
search.addEventListener("input", renderPalette);
familyFilter.addEventListener("change", renderPalette);