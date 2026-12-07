const product = document.querySelector(".product");
const comparison = document.querySelector(".holland-comparison");
const viewer = product.querySelector(".viewer img");
const codeLabel = product.querySelector(".selected-code");
const samples = JSON.parse(comparison.dataset.samples);
const [original, current, first, second] = comparison.querySelectorAll("figure");

function showPhoto(figure, url, label) {
  const image = figure.querySelector("img");
  if (image.getAttribute("src") !== url) image.src = url;
  image.alt = label;
}

function updateComparison() {
  const code = codeLabel.textContent.trim();
  const matches = samples[code];
  if (!matches) return;

  comparison.querySelector(".comparison-code").textContent = code;
  showPhoto(original, "holland-reference/" + code + ".webp", "Domenica " + code + ", исходное фото");
  showPhoto(current, viewer.getAttribute("src"), "Domenica " + code + ", фото после обработки");

  [first, second].forEach((figure, index) => {
    const { image, label, source } = matches[index];
    showPhoto(figure, "holland-reference/" + image, label);
    const link = figure.querySelector("a");
    link.href = source;
    link.textContent = label;
  });
}

const observer = new MutationObserver(updateComparison);
observer.observe(codeLabel, { childList: true, characterData: true, subtree: true });
observer.observe(viewer, { attributes: true, attributeFilter: ["src"] });
updateComparison();
