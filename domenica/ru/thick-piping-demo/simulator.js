"use strict";

const preview = document.querySelector("#preview");
const fullImages = [...document.querySelectorAll("[data-full-fabric]")];
const status = document.querySelector("#status");
const zoneOptions = document.querySelector("#zone-options");
const fabricButtons = [...document.querySelectorAll("[data-fabric]")];
const form = document.querySelector("form");

function initialize({ width, height, zones }) {
  const requestedFabric = new URLSearchParams(window.location.search).get("fabric");
  const initialFabric = fabricButtons.some(button => button.dataset.fabric === requestedFabric)
    ? requestedFabric
    : "linen";
  const fabricByZone = new Map(zones.map(zone => [zone.id, initialFabric]));
  const layers = new Map();
  const zoneButtons = new Map();
  let selected = "all";

  function reportImageError() {
    status.textContent = "Изображение не загрузилось. Открой демо из полной папки проекта.";
  }

  for (const img of fullImages) img.addEventListener("error", reportImageError);
  document.querySelector("#linen").addEventListener("error", reportImageError);

  for (const zone of zones) {
    const textures = new Map();
    for (const fullImage of fullImages) {
      const fabric = fullImage.dataset.fullFabric;
      const img = new Image();
      img.className = "overlay";
      img.alt = "";
      img.hidden = true;
      img.style.left = (100 * zone.x / width) + "%";
      img.style.top = (100 * zone.y / height) + "%";
      img.style.width = (100 * zone.width / width) + "%";
      img.style.height = (100 * zone.height / height) + "%";
      img.addEventListener("error", reportImageError);
      const version = new URL(fullImage.src).search;
      img.src = (fabric === "check" ? "" : fabric + "-") + zone.id + ".png" + version;
      preview.append(img);
      textures.set(fabric, img);
    }
    layers.set(zone.id, textures);
  }

  for (const zone of [{ id: "all", label: "Весь диван" }, ...zones]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = zone.label;
    button.addEventListener("click", () => {
      selected = zone.id;
      update();
    });
    zoneOptions.append(button);
    zoneButtons.set(zone.id, button);
  }

  function update() {
    const values = [...fabricByZone.values()];
    const uniform = values.every(value => value === values[0]) ? values[0] : null;
    for (const img of fullImages) {
      img.hidden = img.dataset.fullFabric !== uniform;
    }
    for (const [id, textures] of layers) {
      for (const [fabric, layer] of textures) {
        layer.hidden = uniform !== null || fabricByZone.get(id) !== fabric;
      }
    }
    for (const [id, button] of zoneButtons) {
      button.setAttribute("aria-pressed", String(id === selected));
    }
    for (const button of fabricButtons) {
      const fabric = button.dataset.fabric;
      const pressed = selected === "all"
        ? values.every(value => value === fabric)
        : fabricByZone.get(selected) === fabric;
      button.setAttribute("aria-pressed", String(pressed));
    }
  }

  for (const button of fabricButtons) {
    button.addEventListener("click", () => {
      if (selected === "all") {
        for (const id of fabricByZone.keys()) fabricByZone.set(id, button.dataset.fabric);
      } else {
        fabricByZone.set(selected, button.dataset.fabric);
      }
      update();
    });
  }

  form.addEventListener("reset", event => {
    event.preventDefault();
    for (const id of fabricByZone.keys()) fabricByZone.set(id, "linen");
    selected = "all";
    update();
  });

  update();
}

if (window.sceneData) {
  initialize(window.sceneData);
} else {
  for (const button of form.querySelectorAll("button")) button.disabled = true;
  status.textContent = "Не удалось загрузить зоны обивки.";
}
