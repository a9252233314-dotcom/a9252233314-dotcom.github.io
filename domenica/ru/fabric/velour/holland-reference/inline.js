const product = document.querySelector(".product");
const comparison = document.querySelector(".holland-comparison");
const viewer = product.querySelector(".viewer");
const mainPhoto = viewer.querySelector("img");
const alternatePhoto = viewer.querySelector(".alternate-photo");
const caption = viewer.querySelector("figcaption");
const defaultCaption = caption.textContent;
const codeLabel = product.querySelector(".selected-code");
const samples = JSON.parse(comparison.dataset.samples);
const buttons = [...comparison.querySelectorAll("button")];
let activeButton;

function showMainPhoto() {
  activeButton?.setAttribute("aria-pressed", "false");
  activeButton = undefined;
  alternatePhoto.hidden = true;
  mainPhoto.hidden = false;
  caption.textContent = defaultCaption;
}

function updateThumbnails() {
  const code = codeLabel.textContent.trim();
  const matches = samples[code];
  if (!matches) return;
  const photos = [
    { image: code + ".webp", label: "Исходное фото " + code },
    ...matches,
  ];
  buttons.forEach((button, index) => {
    const { image, label } = photos[index];
    button.dataset.label = label;
    button.querySelector("img").src = "holland-reference/" + image;
    button.querySelector("span").textContent = label;
  });
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    if (activeButton === button) {
      showMainPhoto();
      return;
    }
    activeButton?.setAttribute("aria-pressed", "false");
    activeButton = button;
    button.setAttribute("aria-pressed", "true");
    alternatePhoto.src = button.querySelector("img").src;
    alternatePhoto.alt = button.dataset.label;
    alternatePhoto.hidden = false;
    mainPhoto.hidden = true;
    caption.textContent = button === buttons[0] ? button.dataset.label : "Holland Velvet · " + button.dataset.label;
  });
}

product.querySelectorAll("button[data-code]").forEach(button => {
  button.addEventListener("click", showMainPhoto);
});
new MutationObserver(() => {
  showMainPhoto();
  updateThumbnails();
}).observe(codeLabel, { childList: true, characterData: true, subtree: true });
updateThumbnails();
