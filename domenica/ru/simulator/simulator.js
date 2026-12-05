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
  "seatL": "Левое сиденье",
  "seatR": "Правое сиденье",
  "baseL": "Корпус слева",
  "baseR": "Корпус справа",
  "arm": "Подлокотник",
  "backL": "Левая спинка",
  "backR": "Правая спинка",
  "pinkL": "Малая подушка слева",
  "pinkR": "Малая подушка справа",
  "sideRear": "Задняя боковая подушка",
  "sideFront": "Передняя боковая подушка"
};

// Visible upholstery boundaries in source-photo pixels (1800 × 1201).
const masks = {
  baseL: [
    [1005,982], [1002,980], [996,982], [967,981], [617,985], [602,983], [602,1047],
    [870,1047], [1003,1045], [1003,1001]
  ],
  baseR: [
    [1011,1042], [1010,1068], [1018,1118], [1023,1123], [1075,1121], [1222,1123], [1461,1123],
    [1463,1120], [1463,1047], [1458,1045], [1017,1046]
  ],
  arm: [
    [1459,871], [1451,877], [1452,878], [1443,887], [1440,895], [1440,904], [1438,906],
    [1436,904], [1435,897], [1430,908], [1426,912], [1423,930], [1426,932], [1424,934],
    [1414,934], [1423,938], [1428,938], [1456,957], [1461,962], [1463,967], [1463,1026],
    [1465,1028], [1465,1039], [1463,1041], [1463,1045], [1465,1047], [1465,1120], [1467,1118],
    [1526,1119], [1529,1115], [1533,1118], [1537,1112], [1537,897], [1534,891], [1517,883],
    [1512,885], [1500,880], [1498,877], [1492,876], [1489,873]
  ],
  seatL: [
    [602,907], [601,977], [603,982], [996,980], [1004,978], [1002,964], [1002,927],
    [1004,919], [1002,917], [1002,909], [988,859], [985,855], [947,851], [688,852],
    [684,848], [685,846], [678,842], [678,839], [676,844], [671,844], [632,872],
    [613,891], [607,900], [606,899]
  ],
  seatR: [
    [995,729], [995,848], [992,851], [969,849], [948,850], [967,850], [985,853],
    [990,859], [993,874], [998,887], [1004,909], [1004,917], [1006,919], [1004,927],
    [1005,979], [1007,982], [1005,1001], [1005,1045], [1009,1057], [1009,1067], [1009,1042],
    [1011,1040], [1017,1044], [1461,1044], [1463,1039], [1463,1028], [1461,1026], [1461,967],
    [1456,959], [1430,941], [1423,940], [1412,934], [1402,935], [1399,939], [1394,939],
    [1395,940], [1393,942], [1370,947], [1365,950], [1361,950], [1357,945], [1352,947],
    [1346,942], [1346,938], [1342,938], [1321,912], [1313,905], [1298,896], [1290,893],
    [1288,895], [1281,893], [1279,891], [1281,888], [1280,885], [1276,885], [1274,883],
    [1275,876], [1271,878], [1268,875], [1244,875], [1235,871], [1209,866], [1206,869],
    [1195,867], [1174,867], [1167,869], [1146,868], [1144,865], [1142,869], [1137,869],
    [1131,864], [1123,864], [1113,860], [1086,861], [1079,860], [1077,858], [1079,856],
    [1086,856], [1061,856], [1053,854], [1043,855], [1041,853], [1007,856], [1005,854],
    [997,854], [995,852], [997,831], [997,728]
  ],
  backL: [
    [690,753], [690,776], [688,779], [688,821], [686,823], [686,838], [688,840],
    [683,843], [687,846], [686,848], [688,850], [946,850], [948,848], [969,847],
    [980,849], [993,848], [994,730], [987,724], [972,722], [948,724], [937,722],
    [908,722], [898,724], [896,722], [871,723], [843,721], [829,723], [797,723],
    [791,721], [778,721], [772,723], [758,721], [748,723], [739,721], [727,721],
    [725,723], [703,723], [698,741], [696,743], [694,742], [695,746], [692,748]
  ],
  backR: [
    [997,852], [1005,852], [1007,854], [1020,852], [1040,852], [1047,845], [1056,815],
    [1063,801], [1064,788], [1075,755], [1075,749], [1078,740], [1081,737], [1086,737],
    [1101,743], [1115,745], [1159,745], [1166,742], [1182,740], [1185,743], [1185,748],
    [1187,751], [1204,753], [1227,753], [1239,749], [1259,746], [1273,741], [1275,743],
    [1275,747], [1270,758], [1266,762], [1264,778], [1260,787], [1262,792], [1262,789],
    [1277,768], [1274,764], [1297,744], [1295,739], [1295,729], [1290,725], [1260,722],
    [1240,724], [1238,722], [1199,723], [1192,721], [1165,721], [1160,723], [1156,721],
    [1149,723], [1124,722], [1120,724], [1113,722], [1109,724], [1101,721], [1047,721],
    [1004,724], [999,728], [999,831]
  ],
  sideRear: [
    [1387,727], [1380,729], [1366,724], [1360,727], [1353,721], [1338,721], [1329,725],
    [1325,722], [1319,724], [1316,732], [1314,732], [1276,764], [1279,768], [1264,789],
    [1256,811], [1256,844], [1252,846], [1252,874], [1268,873], [1272,876], [1274,873],
    [1272,871], [1276,865], [1284,869], [1286,867], [1289,855], [1303,838], [1308,829],
    [1323,813], [1349,780], [1345,777], [1352,771], [1354,763], [1360,760], [1362,749],
    [1368,745], [1373,747], [1375,745], [1373,743], [1375,741], [1374,739], [1381,736],
    [1379,733], [1382,730], [1389,730]
  ],
  sideFront: [
    [1522,759], [1515,759], [1508,756], [1483,756], [1478,753], [1470,753], [1467,751],
    [1452,749], [1447,745], [1448,744], [1439,740], [1432,729], [1428,727], [1396,725],
    [1389,727], [1391,729], [1389,732], [1382,732], [1381,733], [1383,736], [1376,739],
    [1377,741], [1375,743], [1377,745], [1373,749], [1371,747], [1364,749], [1362,760],
    [1358,764], [1356,763], [1354,771], [1347,777], [1351,780], [1325,813], [1310,829],
    [1305,838], [1291,855], [1288,867], [1284,871], [1276,867], [1274,871], [1277,876],
    [1276,883], [1280,883], [1283,888], [1281,891], [1285,893], [1290,891], [1313,903],
    [1323,912], [1341,935], [1348,938], [1348,942], [1350,944], [1354,945], [1357,943],
    [1362,947], [1361,948], [1393,940], [1392,939], [1394,937], [1399,937], [1398,936],
    [1402,933], [1413,933], [1416,931], [1424,932], [1421,930], [1424,912], [1435,895],
    [1438,898], [1438,904], [1438,895], [1443,884], [1460,868], [1477,866], [1473,864],
    [1464,864], [1462,862], [1498,817], [1509,797], [1515,775], [1518,771], [1520,773],
    [1520,790], [1525,767]
  ],
  pinkR: [
    [1273,743], [1259,748], [1239,751], [1227,755], [1204,755], [1197,753], [1186,753],
    [1184,755], [1181,753], [1182,765], [1178,780], [1171,792], [1170,801], [1161,825],
    [1156,830], [1156,840], [1153,846], [1153,854], [1146,866], [1171,867], [1174,865],
    [1195,865], [1206,867], [1209,864], [1249,873], [1251,871], [1250,846], [1253,843],
    [1254,844], [1254,811], [1261,793], [1258,787], [1262,778], [1264,762], [1272,750]
  ],
  pinkL: [
    [1081,739], [1067,784], [1065,801], [1058,815], [1054,831], [1051,835], [1050,843],
    [1042,852], [1086,857], [1088,858], [1086,860], [1079,860], [1086,861], [1113,864],
    [1123,867], [1131,869], [1137,871], [1142,872], [1142,865], [1148,861], [1151,854],
    [1151,846], [1154,840], [1154,830], [1159,825], [1168,801], [1169,792], [1176,780],
    [1180,765], [1179,753], [1181,751], [1184,753], [1185,752], [1183,743], [1166,744],
    [1159,747], [1115,747], [1101,745], [1086,739]
  ]
};

const imageUrl = function(code) { return "/domenica/media/alba/" + code + ".webp"; };
const defaultCode = "407";
const stateKey = "domenica-photo-simulator-v1";
let selectedCode = defaultCode;
let activePart = "seatL";
let hoveredPart = "";
let renderVersion = 0;
const assignments = Object.fromEntries(Object.keys(parts).map(part => [part, defaultCode]));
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
  const legacy = { body: ["baseL", "baseR"], arms: ["arm"], back: ["backL", "backR"], seat: ["seatL", "seatR"], pillows: ["pinkL", "pinkR", "sideRear", "sideFront"] };
  try {
    const look = new URLSearchParams(location.search).get("look");
    const saved = look ? Object.fromEntries(look.split(",").map(pair => pair.split(":"))) :
      JSON.parse(localStorage.getItem(stateKey) || "{}")?.assignments;
    for (const [key, code] of Object.entries(saved || {})) {
      if (!palette.some(fabric => fabric.code === code)) continue;
      const targets = Object.hasOwn(parts, key) ? [key] : Object.hasOwn(legacy, key) ? legacy[key] : [];
      for (const part of targets) assignments[part] = code;
    }
  } catch {}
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
// Fabric colors are reproduced by multiplying the flat swatch color onto a
// "shading map": the photo's own luminance, stretched so its darkest fold
// never drops below `SHADING_FLOOR`. Multiplying any color (black to white)
// onto a map that never gets too dark reproduces that color faithfully while
// keeping the photo's real folds and shadows - unlike blending the color
// directly onto the photo, which drags every fabric toward the photo's own
// mid-grey tone (dark fabrics look washed out, light fabrics look muddy).
const SHADING_FLOOR = .78;
let shadingCanvas = null;
function buildShadingMap() {
  const w = canvas.width, h = canvas.height;
  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = w; srcCanvas.height = h;
  const srcCtx = srcCanvas.getContext("2d");
  srcCtx.drawImage(baseImage, 0, 0, w, h);
  const px = srcCtx.getImageData(0, 0, w, h).data;

  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = w; maskCanvas.height = h;
  const maskCtx = maskCanvas.getContext("2d");
  maskCtx.fillStyle = "#fff";
  Object.keys(masks).forEach(function(part) {
    tracePolygonOn(maskCtx, masks[part]);
    maskCtx.fill();
  });
  const maskAlpha = maskCtx.getImageData(0, 0, w, h).data;

  const hist = new Uint32Array(256);
  let total = 0;
  for (let i = 0; i < px.length; i += 4) {
    if (maskAlpha[i + 3] === 0) continue;
    hist[Math.round(.3 * px[i] + .59 * px[i + 1] + .11 * px[i + 2])]++;
    total++;
  }
  function percentile(p) {
    const target = total * p;
    let acc = 0;
    for (let v = 0; v < 256; v++) {
      acc += hist[v];
      if (acc >= target) return v;
    }
    return 255;
  }
  const lo = percentile(.01);
  const hi = Math.max(percentile(.99), lo + 1);
  const sampleIdx = (950 * w + 700) * 4;
  debugLog("shading total=" + total + " lo=" + lo + " hi=" + hi +
    " seatLpx=" + px[sampleIdx] + "," + px[sampleIdx + 1] + "," + px[sampleIdx + 2] +
    " maskA=" + maskAlpha[sampleIdx + 3]);

  const outImage = srcCtx.createImageData(w, h);
  const od = outImage.data;
  for (let i = 0; i < px.length; i += 4) {
    const lum = .3 * px[i] + .59 * px[i + 1] + .11 * px[i + 2];
    const norm = Math.min(1, Math.max(0, (lum - lo) / (hi - lo)));
    const shade = Math.round((SHADING_FLOOR + norm * (1 - SHADING_FLOOR)) * 255);
    od[i] = od[i + 1] = od[i + 2] = shade;
    od[i + 3] = 255;
  }
  const out = document.createElement("canvas");
  out.width = w; out.height = h;
  out.getContext("2d").putImageData(outImage, 0, 0);
  shadingCanvas = out;
  debugLog("shade@seatL=" + od[sampleIdx]);
}
function tracePolygonOn(ctx, poly) {
  ctx.beginPath();
  ctx.moveTo(poly[0][0], poly[0][1]);
  poly.slice(1).forEach(function(point) { ctx.lineTo(point[0], point[1]); });
  ctx.closePath();
}
function paintPart(ctx, part, fabric, version) {
  return loadTexture(fabric.code).then(function(texture) {
    if (!baseImage.naturalWidth || version !== renderVersion) return;
    if (part === "seatL") debugLog("paint seatL hex=" + fabric.hex + " tex=" + (texture ? "ok" : "null"));
    ctx.save();
    tracePolygonOn(ctx, masks[part]);
    ctx.clip();
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.drawImage(shadingCanvas, 0, 0);
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = 1;
    ctx.fillStyle = fabric.hex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (texture) {
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = .15;
      const scale = Math.max(canvas.width / texture.naturalWidth, canvas.height / texture.naturalHeight);
      const width = texture.naturalWidth * scale;
      const height = texture.naturalHeight * scale;
      ctx.drawImage(texture, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    }
    ctx.restore();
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
  tracePolygon(masks[focusPart]);
  context.stroke();
  context.restore();
}
// The full paint pass (base photo + 11 clipped fills, each with its own
// texture draw) is expensive. Hovering/dragging over the sofa only needs to
// move a thin outline, dozens of times a second, so it must not re-run that
// full pass every time - it reuses a cached, fully-painted offscreen canvas
// and only re-strokes the outline on top of it. The cache is rebuilt (the
// expensive path) only when an assignment actually changes.
let paintedCanvas = null;
let paintedCtx = null;
let paintedDirty = true;
function ensurePaintedCanvas() {
  if (paintedCanvas) return;
  paintedCanvas = document.createElement("canvas");
  paintedCanvas.width = canvas.width;
  paintedCanvas.height = canvas.height;
  paintedCtx = paintedCanvas.getContext("2d");
}
function drawVisible() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.globalCompositeOperation = "source-over";
  context.globalAlpha = 1;
  context.drawImage(paintedCanvas, 0, 0);
  drawFocus();
}
function renderCanvas() {
  if (!baseImage.naturalWidth) return;
  if (!shadingCanvas) buildShadingMap();
  ensurePaintedCanvas();
  if (!paintedDirty) {
    drawVisible();
    return;
  }
  paintedDirty = false;
  const version = ++renderVersion;
  paintedCtx.clearRect(0, 0, canvas.width, canvas.height);
  paintedCtx.globalCompositeOperation = "source-over";
  paintedCtx.globalAlpha = 1;
  paintedCtx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
  Promise.all(Object.keys(parts).map(function(part) {
    return paintPart(paintedCtx, part, getFabric(assignments[part]), version);
  })).then(function() {
    if (version === renderVersion) {
      drawVisible();
      debugLog("repainted v=" + version);
    } else {
      debugLog("repaint v=" + version + " stale, current=" + renderVersion);
    }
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
    card.addEventListener("pointerdown", function(event) {
      if (event.pointerType === "touch") beginTouchDrag(event, fabric.code, card);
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
  if (!parts[part] || !getFabric(code)) { debugLog("applyPart REJECTED part=" + part + " code=" + code); return; }
  debugLog("applyPart OK part=" + part + " code=" + code);
  assignments[part] = code;
  paintedDirty = true;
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
  paintedDirty = true;
  setActivePart("seatL");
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
function distToSegment(point, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const lengthSq = dx * dx + dy * dy;
  let t = lengthSq ? ((point.x - a[0]) * dx + (point.y - a[1]) * dy) / lengthSq : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(point.x - (a[0] + t * dx), point.y - (a[1] + t * dy));
}
function distToPoly(point, poly) {
  let min = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    min = Math.min(min, distToSegment(point, poly[j], poly[i]));
  }
  return min;
}
// Finger taps on small zones (pillows, armrest) often land just outside the
// traced outline. If nothing is hit exactly, fall back to the nearest zone
// edge within `tolerance` native-canvas pixels, so touch taps stay forgiving.
function partAt(point, tolerance) {
  const hit = Object.keys(masks).find(part => pointInside(point, masks[part]));
  if (hit || !tolerance) return hit;
  let best, bestDist = tolerance;
  Object.keys(masks).forEach(function(part) {
    const d = distToPoly(point, masks[part]);
    if (d < bestDist) { bestDist = d; best = part; }
  });
  return best;
}
const TAP_TOLERANCE_CSS_PX = 20;
function tapTolerance() {
  const rect = canvas.getBoundingClientRect();
  return rect.width ? TAP_TOLERANCE_CSS_PX * canvas.width / rect.width : 0;
}
function dropOnPart(part, code) {
  if (!part || !getFabric(code)) return;
  selectFabric(code);
  applyPart(part, code);
}
// HTML5 drag-and-drop (dragstart/dragover/drop) never fires on touch
// screens, so dragging a fabric card with a finger does nothing there.
// This re-implements the same "drag a swatch onto the sofa" gesture using
// Pointer Events + setPointerCapture, NOT raw touch events: without capture,
// a scrollable ancestor (or an OS edge gesture) can silently grab an in-flight
// touch and fire pointercancel instead of pointerup, so the drop is lost even
// though the preview visibly followed the finger the whole time. Capturing
// the pointer on the card guarantees we keep receiving its move/up events
// for the rest of the gesture no matter where the finger travels.
// TEMPORARY on-screen debug readout while tracking down a mobile drop bug.
// Safe to delete once confirmed fixed.
const debugEl = document.getElementById("debug-readout");
const debugLines = [];
function debugLog(msg) {
  if (!debugEl) return;
  debugLines.push(msg);
  if (debugLines.length > 12) debugLines.shift();
  debugEl.textContent = debugLines.join("\n");
}
let touchDrag = null;
function beginTouchDrag(event, code, card) {
  touchDrag = { code: code, moved: false, startX: event.clientX, startY: event.clientY, ghost: null, pointerId: event.pointerId };
  let captured = "ok";
  try { card.setPointerCapture(event.pointerId); } catch (error) { captured = String(error); }
  debugLog("pointerdown code=" + code + " capture=" + captured);
}
function positionTouchGhost(x, y) {
  if (!touchDrag.ghost) {
    const ghost = document.createElement("div");
    ghost.className = "drag-ghost";
    ghost.style.backgroundImage = "url(" + imageUrl(touchDrag.code) + ")";
    document.body.appendChild(ghost);
    touchDrag.ghost = ghost;
  }
  touchDrag.ghost.style.left = x + "px";
  touchDrag.ghost.style.top = y + "px";
}
function pointInRect(x, y, rect, pad) {
  pad = pad || 0;
  return x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad;
}
document.addEventListener("pointermove", function(event) {
  if (!touchDrag || event.pointerId !== touchDrag.pointerId) return;
  if (!touchDrag.moved) {
    const dx = event.clientX - touchDrag.startX;
    const dy = event.clientY - touchDrag.startY;
    if (Math.hypot(dx, dy) < 8 || Math.abs(dx) > Math.abs(dy) * 1.3) return;
    touchDrag.moved = true;
    debugLog("drag started, code=" + touchDrag.code);
  }
  event.preventDefault();
  positionTouchGhost(event.clientX, event.clientY);
  const rect = canvas.getBoundingClientRect();
  const padCss = rect.width ? tapTolerance() * rect.width / canvas.width : 0;
  if (pointInRect(event.clientX, event.clientY, rect, padCss)) {
    updateHover(event);
    sofaWrap.classList.add("drop-ready");
    debugLog("over canvas, zone=" + (hoveredPart || "-"));
  } else {
    sofaWrap.classList.remove("drop-ready");
    if (hoveredPart) { hoveredPart = ""; renderCanvas(); }
    debugLog("outside canvas rect");
  }
});
function finishTouchDrag(event) {
  if (!touchDrag || event.pointerId !== touchDrag.pointerId) return;
  const state = touchDrag;
  touchDrag = null;
  if (state.ghost) state.ghost.remove();
  sofaWrap.classList.remove("drop-ready");
  let part;
  let reason = "type=" + event.type + " moved=" + state.moved;
  if (state.moved && event.type === "pointerup") {
    const rect = canvas.getBoundingClientRect();
    const tolerance = tapTolerance();
    const padCss = rect.width ? tolerance * rect.width / canvas.width : 0;
    const inside = pointInRect(event.clientX, event.clientY, rect, padCss);
    reason += " insideRect=" + inside;
    if (inside) {
      part = partAt(pointForEvent(event), tolerance);
      reason += " part=" + (part || "none");
    }
  }
  hoveredPart = "";
  canvas.style.cursor = "default";
  debugLog("finish " + reason);
  if (part) {
    dropOnPart(part, state.code);
  } else {
    renderCanvas();
  }
}
document.addEventListener("pointerup", finishTouchDrag);
document.addEventListener("pointercancel", finishTouchDrag);
palette.forEach(function(fabric) { applyCode.add(new Option("Alba " + fabric.code, fabric.code)); });
readState();
renderPalette();
selectFabric(defaultCode);
renderInspector();
baseImage.onload = renderCanvas;
baseImage.src = "./sofa-base.jpg";
canvas.addEventListener("click", function(event) {
  const part = partAt(pointForEvent(event), tapTolerance());
  debugLog("canvas click part=" + (part || "none") + " selected=" + selectedCode);
  if (part) applyPart(part, selectedCode);
});
function updateHover(event) {
  const nextPart = partAt(pointForEvent(event), tapTolerance()) || "";
  if (nextPart === hoveredPart) return;
  hoveredPart = nextPart;
  canvas.style.cursor = nextPart ? "pointer" : "default";
  renderCanvas();
}
canvas.addEventListener("pointermove", updateHover);
canvas.addEventListener("pointerleave", function() {
  if (!hoveredPart) return;
  hoveredPart = "";
  canvas.style.cursor = "default";
  renderCanvas();
});
canvas.addEventListener("dragover", function(event) {
  event.preventDefault();
  updateHover(event);
  sofaWrap.classList.toggle("drop-ready", Boolean(hoveredPart));
});
canvas.addEventListener("dragleave", function() { sofaWrap.classList.remove("drop-ready"); });
canvas.addEventListener("drop", function(event) {
  event.preventDefault();
  sofaWrap.classList.remove("drop-ready");
  dropOnPart(partAt(pointForEvent(event), tapTolerance()), event.dataTransfer.getData("text/plain"));
});
document.querySelectorAll(".part-button, .inspector-row").forEach(function(node) {
  node.addEventListener("click", function() { setActivePart(node.dataset.part); });
});
document.getElementById("apply").addEventListener("click", updateFromForm);
document.getElementById("reset").addEventListener("click", resetAll);
document.getElementById("share").addEventListener("click", shareLook);
const legendToggle = document.getElementById("legend-toggle");
const legendEl = document.getElementById("zone-legend");
if (legendToggle && legendEl) {
  legendToggle.addEventListener("click", function() {
    const open = legendEl.classList.toggle("is-open");
    legendToggle.setAttribute("aria-expanded", String(open));
  });
}
search.addEventListener("input", renderPalette);
familyFilter.addEventListener("change", renderPalette);