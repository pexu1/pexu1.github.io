const viewer = document.querySelector(".viewer");
const items = Array.from(document.querySelectorAll(".gallery-item"));
const image = viewer.querySelector("img");
const label = viewer.querySelector("figcaption span");
const original = viewer.querySelector("a");
let index = 0;

function showPhoto(next) {
  index = (next + items.length) % items.length;
  const item = items[index];
  const preview = item.querySelector("img");
  image.src = preview.src;
  image.alt = preview.alt;
  label.textContent = `${index + 1} / ${items.length} · ${preview.alt}`;
  original.href = item.href;
}

if (viewer.showModal) {
  items.forEach((item, i) => {
    item.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(i);
      viewer.showModal();
    });
  });
  viewer.querySelector(".close").addEventListener("click", () => viewer.close());
  viewer.querySelector(".previous").addEventListener("click", () => showPhoto(index - 1));
  viewer.querySelector(".next").addEventListener("click", () => showPhoto(index + 1));
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(index - 1);
    if (event.key === "ArrowRight") showPhoto(index + 1);
  });
}
