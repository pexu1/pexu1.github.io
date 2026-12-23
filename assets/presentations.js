const filters = document.querySelector(".filters");
const years = document.querySelectorAll(".year");

function filterTalks(type) {
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", button.dataset.type === type);
  }
  for (const year of years) {
    for (const talk of year.querySelectorAll(".talk")) {
      talk.hidden = type !== "all" && type !== talk.dataset.type;
    }
    year.hidden = !year.querySelector(".talk:not([hidden])");
  }
}

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) filterTalks(button.dataset.type);
});

window.addEventListener("hashchange", () => {
  const talk = document.querySelector(".talk:target");
  if (talk?.hidden) {
    filterTalks("all");
    talk.scrollIntoView();
  }
});
