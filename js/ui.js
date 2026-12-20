function createStartUI(text) {
  const existingMenu = document.querySelector(".start-menu");
  if (existingMenu) {
    existingMenu.remove();
    return;
  }
  const desktop = document.getElementById("desktop");
  const startMenu = document.createElement("div");
  startMenu.textContent = text;
  startMenu.classList.add("start-menu");
  desktop.appendChild(startMenu);
}
