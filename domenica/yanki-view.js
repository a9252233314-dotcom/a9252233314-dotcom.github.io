const product = document.querySelector('.product[data-collection="yanki"]');
const composition = product.querySelector('.yanki-composition');
const primary = composition.querySelector('.yanki-primary');
const secondary = composition.querySelector('.yanki-secondary');
const wide = product.querySelector('.yanki-wide');
const toggle = product.querySelector('.yanki-view-toggle');

function syncPhoto(photo) {
  const src = primary.getAttribute('src');
  if (photo.getAttribute('src') !== src) photo.src = src;
}

function updateViews() {
  syncPhoto(secondary);
  if (wide.hidden) return;
  syncPhoto(wide);
  wide.alt = primary.alt;
}

toggle.addEventListener('click', () => {
  const showWide = wide.hidden;
  wide.hidden = !showWide;
  composition.hidden = showWide;
  toggle.setAttribute('aria-pressed', String(showWide));
  updateViews();
});

new MutationObserver(updateViews).observe(primary, { attributes: true, attributeFilter: ['src', 'alt'] });
updateViews();
toggle.hidden = false;
