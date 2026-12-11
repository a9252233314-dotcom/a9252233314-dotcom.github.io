/* Home page: the swatches under the title change the rendered sofa and the fabric photo. */
(() => {
  const hero = document.querySelector("[data-home-hero]");
  if (!hero) return;
  const lang = document.documentElement.lang || "ru";
  const sofa = hero.querySelector(".room-photo img");
  const swatch = hero.querySelector(".stage img");
  const supplier = hero.querySelector(".supplier");
  const name = hero.querySelector(".collection-name");
  const code = hero.querySelector(".preview-code");
  const picks = [...document.querySelectorAll(".pick[data-slug]")];
  const sofaUrl = p => `/domenica/ru/thick-piping-demo/${p.dataset.slug}/${p.dataset.code}/sofa.webp`;
  const swatchUrl = p => `/domenica/media/${p.dataset.slug}/${p.dataset.code}.webp`;
  const fabricUrl = p => `/domenica/${lang}/fabric/${p.dataset.slug}/?color=${encodeURIComponent(p.dataset.code)}`;

  const warm = p => { new Image().src = sofaUrl(p); new Image().src = swatchUrl(p); };
  const show = p => {
    const title = `${p.dataset.name} ${p.dataset.label}`;
    if (sofa.getAttribute("src") !== sofaUrl(p)) {
      sofa.src = sofaUrl(p);
      swatch.src = swatchUrl(p);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        for (const img of [sofa, swatch]) img.animate([{ opacity: .6 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
      }
    }
    sofa.alt = swatch.alt = title;
    supplier.textContent = p.dataset.kind;
    name.firstChild.textContent = p.dataset.name + " ";
    code.textContent = p.dataset.label;
    hero.querySelector("[data-home-link]").href = p.href;
    hero.querySelectorAll("[data-home-view]").forEach(a => { a.href = fabricUrl(p); a.setAttribute("aria-label", title); });
    picks.forEach(x => (x === p ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current")));
  };

  picks.forEach(p => {
    p.addEventListener("pointerenter", () => warm(p), { once: true });
    p.addEventListener("focus", () => warm(p), { once: true });
    p.addEventListener("click", e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(p);
    });
  });
})();
