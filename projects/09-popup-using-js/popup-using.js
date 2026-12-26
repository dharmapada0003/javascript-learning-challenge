const openBtn = document.querySelector(".open-btn");
const popupCard = document.querySelector(".popup-card");
const closeBtn = document.querySelector(".close-btn");

openBtn.addEventListener("click", () => {
  popupCard.classList.add("open");
});

closeBtn.addEventListener("click", () => {
  popupCard.classList.remove("open");
});
