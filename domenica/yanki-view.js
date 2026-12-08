const product = document.querySelector('.product[data-collection="yanki"]');
const square = product.querySelector('.yanki-square');
const wide = product.querySelector('.yanki-wide');
const toggle = product.querySelector('.yanki-view-toggle');
const selected = product.querySelector('.selected-code');

function updateWideScan() {
  if (wide.hidden) return;
  const code = selected.textContent.trim();
  const src = toggle.dataset.wideFolder + encodeURIComponent(code) + '.webp';
  if (wide.getAttribute('src') !== src) wide.src = src;
  wide.alt = 'YANKI ' + code;
}

toggle.addEventListener('click', () => {
  const showWide = wide.hidden;
  wide.hidden = !showWide;
  square.hidden = showWide;
  toggle.setAttribute('aria-pressed', String(showWide));
  updateWideScan();
});

new MutationObserver(updateWideScan).observe(selected, { childList: true });
toggle.hidden = false;
