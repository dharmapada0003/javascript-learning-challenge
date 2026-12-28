const openBtn = document.querySelector(".open-btn");
const popupCard = document.querySelector(".popup-card");
const closeBtn = document.querySelector(".close-btn");
const popupCardWrapper = document.querySelector(".popup-card-wrapper");

popupCard.addEventListener("click", (evt) => {
  evt.stopPropagation();
});

openBtn.addEventListener("click", () => {
  popupCard.classList.add("open");
  popupCardWrapper.classList.add("popup-open");
});

closeBtn.addEventListener("click", () => {
  popupCard.classList.remove("open");
  popupCardWrapper.classList.remove("popup-open");
});

popupCardWrapper.addEventListener("click", () => {
  popupCard.classList.remove("open");
  popupCardWrapper.classList.remove("popup-open");
});
