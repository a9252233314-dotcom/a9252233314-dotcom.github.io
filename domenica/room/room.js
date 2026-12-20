"use strict";
// Room configurator: the sofa fabric, the walls and the floor of one rendered room change with a tap.
// Each choice is a full rendered frame; the shown frame = base + (layer − its base) for walls, floor and fabric.
// The choice lives in the address (?fab=&wall=&floor=&rug=0), so a link opens the same room.
(() => {
  const lang = ["en", "hy"].find(l => document.documentElement.lang.startsWith(l)) || "ru";
  const IMG = "/domenica/room/img/", V = "?v=1", W = 1280, H = 720;

  const FABRICS = ["55-19", "01-06", "01-01", "01-03", "01-04", "14-01", "14-02", "55-05", "55-07", "55-11", "55-14", "55-18"];
  const PAINT = [["cream", [232, 221, 200]], ["sand", [214, 192, 160]], ["rose", [212, 172, 164]], ["terra", [188, 128, 100]],
    ["sage", [170, 183, 156]], ["olive", [150, 148, 112]], ["green", [98, 116, 100]], ["blue", [156, 176, 190]], ["graphite", [108, 106, 104]]];
  const WALLS = ["plaster", "venetian", "concrete", "brick_white", "brick_red", "sandstone", "stone", "marble", "slats_oak", "slats_dark",
    "stripes", "arcs", "leaves", "linen", "soft"];
  const FLOORS = ["stone", "plank", "concrete", "her_dark", "her_white", "walnut", "pine", "diagonal", "squares", "marble", "terrazzo",
    "granite", "checker", "diamond", "terracotta"];

  const T = {
    ru: {
      tabs: { fab: "Ткань дивана", wall: "Стены", floor: "Пол" }, paint: "Краска", material: "Материал",
      rugOff: "Убрать ковёр", rugOn: "Вернуть ковёр", reset: "Сначала", share: "Поделиться", copied: "Ссылка скопирована",
      loading: "Загружаю…", failed: "Не загрузилось. Нажмите ещё раз.", baseFab: "Светлое букле", baseFloor: "Ёлочка, дуб",
      fabHead: "YANKI · мебельное букле", other: "Другие ткани и кожа — на диване", sample: "Эта ткань в каталоге",
      paintN: { white: "Белый", cream: "Тёплый крем", sand: "Песочный", rose: "Пыльная роза", terra: "Терракота", sage: "Шалфей",
        olive: "Оливковый", green: "Глубокий зелёный", blue: "Пыльно-голубой", graphite: "Графит" },
      wallN: { plaster: "Декоративная штукатурка", venetian: "Фактурная глина", concrete: "Бетон", brick_white: "Белый кирпич",
        brick_red: "Красный кирпич", sandstone: "Светлый камень", stone: "Рваный камень", marble: "Мраморные плиты", slats_oak: "Рейки, дуб",
        slats_dark: "Рейки, тёмные", stripes: "Обои в полоску", arcs: "Обои с веерами", leaves: "Обои с листьями", linen: "Ткань на стене",
        soft: "Мягкие панели" },
      floorN: { stone: "Каменная плитка", plank: "Светлая доска", concrete: "Бетон", her_dark: "Ёлочка тёмная", her_white: "Ёлочка белёная",
        walnut: "Орех, доска", pine: "Сосна, доска", diagonal: "Паркет по диагонали", squares: "Паркет квадратами", marble: "Белый мрамор",
        terrazzo: "Терраццо", granite: "Серый гранит", checker: "Шахматная плитка", diamond: "Плитка ромбами", terracotta: "Терракотовый камень" },
    },
    en: {
      tabs: { fab: "Sofa fabric", wall: "Walls", floor: "Floor" }, paint: "Paint", material: "Material",
      rugOff: "Remove the rug", rugOn: "Bring the rug back", reset: "Start over", share: "Share", copied: "Link copied",
      loading: "Loading…", failed: "Did not load. Tap again.", baseFab: "Light bouclé", baseFloor: "Oak herringbone",
      fabHead: "YANKI · furniture bouclé", other: "Other fabrics and leather — on the sofa", sample: "This fabric in the catalogue",
      paintN: { white: "White", cream: "Warm cream", sand: "Sand", rose: "Dusty rose", terra: "Terracotta", sage: "Sage",
        olive: "Olive", green: "Deep green", blue: "Dusty blue", graphite: "Graphite" },
      wallN: { plaster: "Decorative plaster", venetian: "Textured clay", concrete: "Concrete", brick_white: "White brick",
        brick_red: "Red brick", sandstone: "Light stone", stone: "Rubble stone", marble: "Marble slabs", slats_oak: "Oak slats",
        slats_dark: "Dark slats", stripes: "Striped wallpaper", arcs: "Fan wallpaper", leaves: "Leaf wallpaper", linen: "Fabric wall",
        soft: "Upholstered panels" },
      floorN: { stone: "Stone tiles", plank: "Light planks", concrete: "Concrete", her_dark: "Dark herringbone", her_white: "Whitewashed herringbone",
        walnut: "Walnut planks", pine: "Pine planks", diagonal: "Diagonal parquet", squares: "Square parquet", marble: "White marble",
        terrazzo: "Terrazzo", granite: "Grey granite", checker: "Checkerboard tiles", diamond: "Diamond tiles", terracotta: "Terracotta stone" },
    },
    hy: {
      tabs: { fab: "Բազմոցի կտոր", wall: "Պատեր", floor: "Հատակ" }, paint: "Ներկ", material: "Նյութ",
      rugOff: "Հանել գորգը", rugOn: "Վերադարձնել գորգը", reset: "Սկզբից", share: "Կիսվել", copied: "Հղումը պատճենված է",
      loading: "Բեռնվում է…", failed: "Չբեռնվեց։ Սեղմեք նորից։", baseFab: "Բաց բուկլե", baseFloor: "Կաղնե եղևնաձև",
      fabHead: "YANKI · կահույքի բուկլե", other: "Մյուս կտորներն ու կաշին՝ բազմոցի վրա", sample: "Այս կտորը կատալոգում",
      paintN: { white: "Սպիտակ", cream: "Տաք կրեմ", sand: "Ավազագույն", rose: "Փոշոտ վարդագույն", terra: "Տեռակոտա", sage: "Եղեսպակագույն",
        olive: "Ձիթապտղագույն", green: "Մուգ կանաչ", blue: "Փոշոտ երկնագույն", graphite: "Գրաֆիտ" },
      wallN: { plaster: "Դեկորատիվ սվաղ", venetian: "Ռելիեֆային կավ", concrete: "Բետոն", brick_white: "Սպիտակ աղյուս",
        brick_red: "Կարմիր աղյուս", sandstone: "Բաց քար", stone: "Կոպիտ քար", marble: "Մարմարե սալեր", slats_oak: "Կաղնե ռեյկաներ",
        slats_dark: "Մուգ ռեյկաներ", stripes: "Գծավոր պաստառ", arcs: "Հովհարներով պաստառ", leaves: "Տերևներով պաստառ", linen: "Կտոր պատին",
        soft: "Փափուկ պանելներ" },
      floorN: { stone: "Քարե սալիկ", plank: "Բաց տախտակ", concrete: "Բետոն", her_dark: "Մուգ եղևնաձև", her_white: "Սպիտակեցված եղևնաձև",
        walnut: "Ընկուզենու տախտակ", pine: "Սոճու տախտակ", diagonal: "Անկյունագծային մանրահատակ", squares: "Քառակուսի մանրահատակ",
        marble: "Սպիտակ մարմար", terrazzo: "Տեռացո", granite: "Մոխրագույն գրանիտ", checker: "Շախմատաձև սալիկ", diamond: "Շեղանկյուն սալիկ",
        terracotta: "Տեռակոտա քար" },
    },
  }[lang];

  const GROUPS = {
    fab: [{ title: T.fabHead, items: [{ key: "", name: T.baseFab, sw: "s_sofa" }, ...FABRICS.map(c => ({ key: c, name: "YANKI " + c, sw: "s_t_" + c }))] }],
    wall: [
      { title: T.paint, items: [{ key: "", name: T.paintN.white, color: "#e6e1d8" }, ...PAINT.map(([id, c]) => ({ key: "c_" + id, name: T.paintN[id], color: `rgb(${c})` }))] },
      { title: T.material, items: WALLS.map(id => ({ key: "w_" + id, name: T.wallN[id], sw: "s_w_" + id })) },
    ],
    floor: [{ items: [{ key: "", name: T.baseFloor, sw: "s_floor" }, ...FLOORS.map(id => ({ key: id, name: T.floorN[id], sw: "s_f_" + id }))] }],
  };
  const valid = tab => new Set(GROUPS[tab].flatMap(g => g.items.map(i => i.key)));
  const nameOf = (tab, key) => GROUPS[tab].flatMap(g => g.items).find(i => i.key === key)?.name || "";

  const $ = id => document.getElementById(id);
  const cv = $("room"), ctx = cv.getContext("2d"), wait = $("room-wait");
  const tmp = Object.assign(document.createElement("canvas"), { width: W, height: H }).getContext("2d", { willReadFrequently: true });
  const cache = new Map();
  const q = new URLSearchParams(location.search);
  const pick = (tab, v) => (valid(tab).has(v) ? v : "");
  const state = { tab: "fab", fab: pick("fab", q.get("fab") || ""), wall: pick("wall", q.get("wall") || ""), floor: pick("floor", q.get("floor") || ""), rug: q.get("rug") !== "0" };
  if (q.get("tab") in GROUPS) state.tab = q.get("tab");
  let job = 0;

  const pixels = key => {
    if (!cache.has(key)) cache.set(key, new Promise((ok, no) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => { tmp.drawImage(im, 0, 0, W, H); ok(tmp.getImageData(0, 0, W, H).data); };
      im.onerror = () => { cache.delete(key); no(new Error(key)); };
      im.src = IMG + key + ".webp" + V;
    }));
    return cache.get(key);
  };

  async function draw() {
    const mine = ++job;
    const slow = setTimeout(() => { wait.textContent = T.loading; wait.hidden = false; }, 150);
    const bk = state.rug ? "base" : "base_nr", pairs = [];
    if (state.wall) pairs.push([state.wall, "base"]);
    if (state.floor) pairs.push([(state.rug ? "f_" : "n_") + state.floor, bk]);
    if (state.fab) pairs.push(["t_" + state.fab, "base"]);
    try {
      const base = await pixels(bk);
      const layers = await Promise.all(pairs.map(async p => [await pixels(p[0]), await pixels(p[1])]));
      if (mine !== job) return;
      const out = new ImageData(new Uint8ClampedArray(base), W, H), d = out.data;
      for (const [l, b] of layers)
        for (let i = 0; i < d.length; i += 4) {
          d[i] += l[i] - b[i];
          d[i + 1] += l[i + 1] - b[i + 1];
          d[i + 2] += l[i + 2] - b[i + 2];
        }
      ctx.putImageData(out, 0, 0);
      cv.classList.add("ready");
      wait.hidden = true;
    } catch {
      if (mine === job) { wait.textContent = T.failed; wait.hidden = false; }
    } finally { clearTimeout(slow); }
  }

  function address() {
    const u = new URLSearchParams();
    if (state.fab) u.set("fab", state.fab);
    if (state.wall) u.set("wall", state.wall);
    if (state.floor) u.set("floor", state.floor);
    if (!state.rug) u.set("rug", "0");
    history.replaceState(null, "", location.pathname + (u.size ? "?" + u : ""));
    // the sofa switch carries a YANKI shade over; the catalogue link opens the shade
    const sofa = document.querySelector("[data-sofa-link]");
    if (sofa) sofa.href = `/domenica/${lang}/simulator/` + (state.fab ? `?fabric=yanki&color=${state.fab}` : "");
    const sample = $("room-sample");
    sample.hidden = !state.fab;
    if (state.fab) sample.href = `/domenica/${lang}/fabric/yanki/?color=${state.fab}`;
    $("room-now").textContent = [state.fab ? "YANKI " + state.fab : T.baseFab, nameOf("wall", state.wall), nameOf("floor", state.floor)].join(" · ");
    cv.setAttribute("aria-label", $("room-now").textContent);
  }

  const items = $("room-items");
  function render() {
    items.textContent = "";
    for (const g of GROUPS[state.tab]) {
      if (g.title) items.appendChild(Object.assign(document.createElement("p"), { className: "room-group", textContent: g.title }));
      const grid = items.appendChild(Object.assign(document.createElement("div"), { className: "room-grid-items", role: "group" }));
      for (const it of g.items) {
        const b = grid.appendChild(Object.assign(document.createElement("button"), { type: "button", className: "room-chip" }));
        const sw = b.appendChild(document.createElement("i"));
        if (it.color) sw.style.backgroundColor = it.color;
        else sw.style.backgroundImage = `url("${IMG}${it.sw}.webp${V}")`;
        b.appendChild(Object.assign(document.createElement("span"), { textContent: it.name }));
        b.setAttribute("aria-pressed", String(state[state.tab] === it.key));
        b.onclick = () => { state[state.tab] = it.key; render(); draw(); };
      }
    }
    if (state.tab === "fab") {
      const a = items.appendChild(Object.assign(document.createElement("a"), { className: "room-more", textContent: T.other + " →" }));
      a.href = `/domenica/${lang}/simulator/`;
    }
    document.querySelectorAll("[data-room-tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.roomTab === state.tab)));
    const rug = $("room-rug");
    rug.textContent = state.rug ? T.rugOff : T.rugOn;
    rug.setAttribute("aria-pressed", String(!state.rug));
    address();
  }

  document.querySelectorAll("[data-room-tab]").forEach(b => {
    b.textContent = T.tabs[b.dataset.roomTab];
    b.onclick = () => { state.tab = b.dataset.roomTab; render(); };
  });
  $("room-rug").onclick = () => { state.rug = !state.rug; render(); draw(); };
  $("room-reset").textContent = T.reset;
  $("room-reset").onclick = () => { Object.assign(state, { fab: "", wall: "", floor: "", rug: true }); render(); draw(); };
  $("room-sample").textContent = T.sample + " →";
  const share = $("room-share");
  share.textContent = T.share;
  share.onclick = async () => {
    const url = location.href;
    try {
      if (navigator.share) return await navigator.share({ title: document.title, url });
      await navigator.clipboard.writeText(url);
      share.textContent = T.copied;
      setTimeout(() => (share.textContent = T.share), 1800);
    } catch {}
  };
  window.komnata = set => { Object.assign(state, set); render(); return draw(); };   // for checks
  render();
  draw();
  // the rest of the base frames load quietly, so the first taps are quick
  const idle = window.requestIdleCallback || (f => setTimeout(f, 800));
  idle(() => ["base_nr", "t_" + FABRICS[0]].forEach(k => pixels(k).catch(() => {})));
})();
