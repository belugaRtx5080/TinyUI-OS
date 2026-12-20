const startButton = document.getElementById("start-btn");
const systemButton = document.getElementById("system-btn");

startButton.addEventListener("click", () => {
  createStartUI("TinyUI Menu");
});

systemButton.addEventListener("click", () => {
  createSystemUI();
});
