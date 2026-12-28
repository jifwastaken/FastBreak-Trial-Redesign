const toggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#main-nav");

function closeNavigation() {
  toggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}

toggle.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeNavigation();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeNavigation();
    toggle.focus();
  }
});
window.matchMedia("(min-width: 681px)").addEventListener("change", closeNavigation);
document.querySelector("#year").textContent = new Date().getFullYear();

const tiles = Array.from(document.querySelectorAll(".gallery-tile"));
const dialog = document.querySelector("#photo-dialog");
const photo = document.querySelector("#dialog-photo");
let photoIndex = 0;

function showPhoto(index) {
  photoIndex = (index + tiles.length) % tiles.length;
  const source = tiles[photoIndex].querySelector("img");
  photo.src = source.src;
  photo.alt = source.alt;
  document.querySelector("#photo-count").textContent = `${photoIndex + 1} / ${tiles.length}`;
}
tiles.forEach((tile, index) => tile.addEventListener("click", () => {
  showPhoto(index);
  dialog.showModal();
}));
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
document.querySelector("#previous-photo").addEventListener("click", () => showPhoto(photoIndex - 1));
document.querySelector("#next-photo").addEventListener("click", () => showPhoto(photoIndex + 1));
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(photoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(photoIndex + 1);
});
