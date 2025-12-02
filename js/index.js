const navHeart = document.querySelector(".nav-heart");
const heartPath = navHeart.querySelector("path");
const colors = ["red", "blue", "pink", "orange", "purple"];

let currentColorIndex = 0;

navHeart.addEventListener("click", () => {
  heartPath.style.fill = colors[currentColorIndex];
  heartPath.style.stroke = colors[currentColorIndex];
  currentColorIndex++;
  if (currentColorIndex >= colors.length) currentColorIndex = 0;
});

navHeart.addEventListener("click", () => {
  navHeart.classList.toggle("show");
});
