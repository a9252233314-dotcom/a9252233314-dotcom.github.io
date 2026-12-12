// MeterYard holds woven fabric and four faux leathers: keep the kinds apart.
const product = document.querySelector("section.product");
const palette = product?.querySelector(".palette");
const code = document.querySelector(".selected-code");
const line = document.querySelector(".my-material");

if (palette && code && line && window.meterKinds) {
  const { all, list } = window.meterKinds(document.documentElement.lang);
  const shades = [...palette.querySelectorAll("button[data-code]")];
  const of = id => shades.filter(shade => shade.dataset.fabric === id);
  const current = () => shades.find(shade => shade.dataset.code === code.textContent.trim());
  const text = (tag, value) => Object.assign(document.createElement(tag), { textContent: value });

  const heads = list.map(kind => {
    const head = document.createElement("p");
    head.className = "my-kind";
    head.dataset.fabric = kind.id;
    head.append(text("b", `${kind.title} · ${of(kind.id).length}`), text("small", kind.spec));
    of(kind.id)[0].before(head);
    return head;
  });

  const bar = document.createElement("div");
  bar.className = "my-kinds";
  const choose = id => {
    for (const button of bar.children) button.setAttribute("aria-pressed", String(button.dataset.kind === id));
    for (const item of [...shades, ...heads]) item.style.display = !id || item.dataset.fabric === id ? "" : "none";
    palette.scrollTop = 0;
    if (id && current()?.dataset.fabric !== id) of(id)[0].click();     // the photo shows the chosen kind
  };
  for (const [id, label, count] of [["", all, shades.length], ...list.map(k => [k.id, k.short, of(k.id).length])]) {
    const button = text("button", `${label} · ${count}`);
    button.type = "button";
    button.dataset.kind = id;
    button.addEventListener("click", () => choose(id));
    bar.append(button);
  }
  palette.before(bar);
  choose("");
  document.querySelector(".viewer figcaption")?.before(line);    // the kind stays with the photo

  const update = () => {
    const shade = current();
    if (!shade) return;
    const kind = list.find(item => item.id === shade.dataset.fabric);
    line.replaceChildren(text("b", kind.title), text("small", kind.spec));
    const box = shade.closest(".palette");          // the list scrolls on phones: keep the shade in it
    const item = shade.getBoundingClientRect(), view = box.getBoundingClientRect();
    if (item.top < view.top || item.bottom > view.bottom) box.scrollTop += item.top - view.top - (view.height - item.height) / 2;
  };
  update();
  new MutationObserver(update).observe(code, { childList: true, characterData: true, subtree: true });
}
