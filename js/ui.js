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

  const appBtn = document.createElement("button");
  appBtn.textContent = "Notes";

  appBtn.addEventListener("click", () => {
    console.log("started Notes app");
    startMenu.remove();
  });

  startMenu.appendChild(appBtn);
  desktop.appendChild(startMenu);
}
