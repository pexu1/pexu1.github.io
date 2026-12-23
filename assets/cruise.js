const photos = document.querySelectorAll(".cruise img");
const caption = document.querySelector(".cruise figcaption span");
const controls = document.querySelector(".slide-buttons");
let current = 0;

function step(direction) {
  photos[current].hidden = true;
  current = (current + direction + photos.length) % photos.length;
  photos[current].hidden = false;
  caption.textContent = photos[current].dataset.caption;
}

controls.firstElementChild.addEventListener("click", () => step(-1));
controls.lastElementChild.addEventListener("click", () => step(1));
controls.hidden = photos.length < 2;
