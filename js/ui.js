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
    createWindow("Notes");
    startMenu.remove();
  });

  startMenu.appendChild(appBtn);
  desktop.appendChild(startMenu);
}

function createWindow(title) {
  const desktop = document.getElementById("desktop");

  const win = document.createElement("div");
  win.classList.add("window");

  const header = document.createElement("div");
  header.classList.add("window-header");
  header.textContent = title;

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "X";
  closeBtn.addEventListener("click", () => {
    win.remove();
  });

  header.appendChild(closeBtn);
  win.appendChild(header);
  desktop.appendChild(win);
}
