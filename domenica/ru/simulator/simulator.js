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
  seat: "Сидушки",
  pillows: "Подушки"
};

const masks = {
  back: [
    [[690, 720], [995, 710], [1010, 860], [690, 860]],
    [[1000, 715], [1245, 720], [1270, 875], [1000, 875]],
    [[1250, 720], [1470, 705], [1515, 880], [1260, 900]]
  ],
  seat: [
    [[690, 840], [1000, 840], [1015, 1010], [690, 1015]],
    [[1000, 845], [1260, 845], [1490, 900], [1495, 1020], [1010, 1015]]
  ],
  body: [
    [[690, 970], [1010, 970], [1010, 1100], [690, 1095]],
    [[1010, 970], [1495, 970], [1510, 1100], [1010, 1100]]
  ],
  arms: [
    [[640, 835], [705, 830], [735, 1045], [665, 1045]],
    [[1490, 820], [1550, 825], [1555, 1080], [1495, 1065]]
  ],
  pillows: [
    [[1060, 735], [1140, 720], [1215, 800], [1160, 855], [1070, 830]],
    [[1135, 720], [1235, 725], [1260, 810], [1200, 860], [1145, 820]],
    [[1250, 715], [1370, 700], [1480, 735], [1510, 860], [1430, 900], [1300, 860]]
  ]
};

const imageUrl = function(code) { return "/domenica/media/alba/" + code + ".webp"; };
const defaultCode = "407";
const stateKey = "domenica-photo-simulator-v1";
let selectedCode = defaultCode;
let activePart = "seat";
let hoveredPart = "";
let renderVersion = 0;
let assignments = { body: defaultCode, arms: defaultCode, back: defaultCode, seat: defaultCode, pillows: defaultCode };
const textures = {};
const canvas = document.getElementById("sofa-canvas");
const context = canvas.getContext("2d");
const baseImage = new Image();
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
function loadTexture(code) {
  if (textures[code]) return textures[code];
  const image = new Image();
  const promise = new Promise(function(resolve) {
    image.onload = function() { resolve(image); };
    image.onerror = function() { resolve(null); };
  });
  image.src = imageUrl(code);
  textures[code] = promise;
  return promise;
}
function tracePolygon(poly) {
  context.beginPath();
  context.moveTo(poly[0][0], poly[0][1]);
  poly.slice(1).forEach(function(point) { context.lineTo(point[0], point[1]); });
  context.closePath();
}
function tracePart(part) {
  (masks[part] || []).forEach(tracePolygon);
}
function paintPart(part, fabric, version) {
  return loadTexture(fabric.code).then(function(texture) {
    if (!texture || !baseImage.complete || version !== renderVersion) return;
    context.save();
    (masks[part] || []).forEach(function(poly) {
      context.save();
      tracePolygon(poly);
      context.clip();
      context.globalCompositeOperation = "color";
      context.globalAlpha = .84;
      context.fillStyle = fabric.hex;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = "multiply";
      context.globalAlpha = .24;
      const scale = Math.max(canvas.width / texture.naturalWidth, canvas.height / texture.naturalHeight);
      const width = texture.naturalWidth * scale;
      const height = texture.naturalHeight * scale;
      context.drawImage(texture, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      context.restore();
    });
    context.restore();
  });
}
function drawFocus() {
  const focusPart = hoveredPart || activePart;
  if (!focusPart) return;
  context.save();
  context.globalCompositeOperation = "source-over";
  context.globalAlpha = .92;
  context.strokeStyle = hoveredPart ? "#f0bd66" : "#c39d59";
  context.lineWidth = hoveredPart ? 6 : 3;
  context.setLineDash(hoveredPart ? [12, 7] : []);
  (masks[focusPart] || []).forEach(function(poly) {
    tracePolygon(poly);
    context.stroke();
  });
  context.restore();
}
function renderCanvas() {
  if (!baseImage.complete) return;
  const version = ++renderVersion;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.globalCompositeOperation = "source-over";
  context.globalAlpha = 1;
  context.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
  Promise.all(Object.keys(parts).map(function(part) {
    return paintPart(part, getFabric(assignments[part]), version);
  })).then(function() {
    if (version === renderVersion) drawFocus();
  });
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
  setText(selectedFamily, fabric.family + " · перетащите на фото или нажмите «Применить»");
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
  renderInspector();
  renderCanvas();
}
function applyPart(part, code, announce) {
  if (!parts[part] || !getFabric(code)) return;
  assignments[part] = code;
  activePart = part;
  renderInspector();
  writeState();
  loadTexture(code).then(renderCanvas);
  if (announce !== false) setText(statusText, getFabric(code).code + " применён к зоне «" + parts[part].toLowerCase() + "».");
}
function updateFromForm() {
  applyPart(activePart, applyCode.value);
}
function resetAll() {
  Object.keys(parts).forEach(function(part) { assignments[part] = defaultCode; });
  setActivePart("seat");
  writeState();
  updateShareUrl();
  loadTexture(defaultCode).then(renderCanvas);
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
function pointForEvent(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height
  };
}
function pointInside(point, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersects = ((yi > point.y) !== (yj > point.y)) &&
      (point.x < (xj - xi) * (point.y - yi) / (yj - yi) + xi);
    if (intersects) inside = !inside;
  }
  return inside;
}
function partAt(point) {
  const order = ["pillows", "seat", "back", "arms", "body"];
  return order.find(function(part) {
    return (masks[part] || []).some(function(poly) { return pointInside(point, poly); });
  });
}
function dropOnPart(part, code) {
  if (!part || !getFabric(code)) return;
  selectFabric(code);
  setActivePart(part);
  applyPart(part, code);
}
palette.forEach(function(fabric) { applyCode.add(new Option("Alba " + fabric.code, fabric.code)); });
readState();
renderPalette();
selectFabric(defaultCode);
renderInspector();
baseImage.onload = renderCanvas;
baseImage.src = "./sofa-base.jpg";
canvas.addEventListener("click", function(event) {
  const part = partAt(pointForEvent(event));
  if (part) setActivePart(part);
});
canvas.addEventListener("mousemove", function(event) {
  const nextPart = partAt(pointForEvent(event)) || "";
  if (nextPart === hoveredPart) return;
  hoveredPart = nextPart;
  canvas.style.cursor = nextPart ? "pointer" : "default";
  renderCanvas();
});
canvas.addEventListener("mouseleave", function() {
  if (!hoveredPart) return;
  hoveredPart = "";
  canvas.style.cursor = "default";
  renderCanvas();
});
canvas.addEventListener("dragover", function(event) {
  event.preventDefault();
  sofaWrap.classList.add("drop-ready");
});
canvas.addEventListener("dragleave", function() { sofaWrap.classList.remove("drop-ready"); });
canvas.addEventListener("drop", function(event) {
  event.preventDefault();
  sofaWrap.classList.remove("drop-ready");
  dropOnPart(partAt(pointForEvent(event)), event.dataTransfer.getData("text/plain"));
});
document.querySelectorAll(".part-button, .inspector-row").forEach(function(node) {
  node.addEventListener("click", function() { setActivePart(node.dataset.part); });
});
document.getElementById("apply").addEventListener("click", updateFromForm);
document.getElementById("reset").addEventListener("click", resetAll);
document.getElementById("share").addEventListener("click", shareLook);
search.addEventListener("input", renderPalette);
familyFilter.addEventListener("change", renderPalette);