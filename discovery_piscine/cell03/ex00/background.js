const button = document.getElementById("change-bg-btn");

function getRandomHexColor() {
  const randomColor = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0");
  return `#${randomColor}`;
}

button.addEventListener("click", () => {
  document.body.style.backgroundColor = getRandomHexColor();
});
