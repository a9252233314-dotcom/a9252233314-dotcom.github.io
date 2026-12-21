// "Try it on the sofa": on a collection page, a link to the configurator with the chosen shade on the whole sofa.
// It follows the shade picked on the page, whatever picks it (a tap on a swatch, ?color= in the address).
const product = document.querySelector("section.product");
const code = document.querySelector(".selected-code");
const match = location.pathname.match(/^\/domenica\/(ru|en|hy)\/fabric\/([^/]+)\/?$/);

if (product && code && match) {
  const [, lang, collection] = match;
  const text = { ru: "Примерить на диване", en: "Try it on the sofa", hy: "Փորձել բազմոցի վրա" }[lang];
  const link = document.createElement("a");
  link.className = "btn try-on";
  link.style.cssText = "width:100%;margin:14px 0 10px;box-sizing:border-box";
  link.textContent = text;
  const update = () => {
    const shade = code.textContent.trim();
    const url = new URL(`/domenica/${lang}/simulator/`, location.origin);
    // MeterYard holds several materials: each swatch names its own folder
    url.searchParams.set("fabric", product.querySelector(`button[data-code="${CSS.escape(shade)}"]`)?.dataset.fabric || collection);
    url.searchParams.set("color", shade);
    link.href = url.pathname + url.search;
    link.setAttribute("aria-label", `${text}: ${product.dataset.name || ""} ${shade}`.trim());
  };
  update();
  new MutationObserver(update).observe(code, { childList: true, characterData: true, subtree: true });
  const anchor = document.querySelector(".sample-button") || document.querySelector(".selection");
  anchor.before(link);

  // these collections are also rendered in a whole room: walls and floor can be changed there
  if (/^(monaco|yanki|meteryard|leather-(k66|368|rongyue|tianya))$/.test(collection)) {
    const room = document.createElement("a");
    room.className = "btn try-on";
    room.style.cssText = "width:100%;margin:0 0 10px;box-sizing:border-box;background:transparent;color:inherit;border:1px solid currentColor";
    room.textContent = { ru: "Посмотреть в комнате", en: "See it in a room", hy: "Տեսնել սենյակում" }[lang];
    const follow = () => { const prefix = collection === "monaco" || collection === "meteryard" ? collection + "-" : "";
      room.href = `/domenica/${lang}/room/?fab=${encodeURIComponent(prefix + code.textContent.trim())}`; };
    follow();
    new MutationObserver(follow).observe(code, { childList: true, characterData: true, subtree: true });
    link.after(room);
  }
}
