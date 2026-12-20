"use strict";
// Home page: the room changes by itself while on screen; a dot picks a room, a tap on the picture opens it.
for (const box of document.querySelectorAll("[data-room-teaser]")) {
  const frames = [...box.querySelectorAll(".room-teaser-frame")];
  const dots = [...box.querySelectorAll(".room-teaser-dots button")];
  const cap = box.querySelector(".room-teaser-cap");
  const link = box.closest(".h-room")?.querySelector("[data-room-open]");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let now = 0, timer = 0, seen = false, auto = !still;
  const show = i => {
    now = i;
    frames.forEach((f, k) => f.classList.toggle("on", k === i));
    dots.forEach((d, k) => d.setAttribute("aria-pressed", String(k === i)));
    cap.textContent = frames[i].dataset.cap;
    const href = box.dataset.href + (frames[i].dataset.q ? "?" + frames[i].dataset.q : "");
    box.querySelector(".room-teaser-link").href = href;
    if (link) link.href = href;
  };
  const tick = () => {
    clearTimeout(timer);
    if (auto && seen) timer = setTimeout(() => { show((now + 1) % frames.length); tick(); }, 3200);
  };
  dots.forEach((d, i) => d.addEventListener("click", () => { auto = false; clearTimeout(timer); show(i); }));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; tick(); }, { threshold: 0.35 }).observe(box);
  show(0);
}
