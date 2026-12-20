let topZIndex = 10;

function createStartUI(text) {
  const existingMenu = document.querySelector(".start-menu");
  if (existingMenu) {
    existingMenu.remove();
    return;
  }

  const desktop = document.getElementById("desktop");
  const startMenu = document.createElement("div");
  startMenu.classList.add("start-menu");

  const menuTitle = document.createElement("div");
  menuTitle.textContent = text;
  menuTitle.classList.add("start-menu-title");
  startMenu.appendChild(menuTitle);

  const notesBtn = document.createElement("button");
  notesBtn.textContent = "Notes";
  notesBtn.classList.add("menu-item");
  notesBtn.addEventListener("click", () => {
    const body = createWindow("Notes", 320, 220);
    const area = document.createElement("textarea");
    area.classList.add("notes-area");
    area.placeholder = "Write your notes here...";
    body.appendChild(area);
    startMenu.remove();
  });

  const calcBtn = document.createElement("button");
  calcBtn.textContent = "Calculator";
  calcBtn.classList.add("menu-item");
  calcBtn.addEventListener("click", () => {
    openCalculatorApp();
    startMenu.remove();
  });

  startMenu.appendChild(notesBtn);
  startMenu.appendChild(calcBtn);
  desktop.appendChild(startMenu);
}

function createWindow(title, width = 320, height = 220) {
  const desktop = document.getElementById("desktop");

  const win = document.createElement("div");
  win.classList.add("window");
  win.style.width = width + "px";
  win.style.height = height + "px";
  win.style.zIndex = ++topZIndex;


  win.addEventListener("mousedown", () => {
    win.style.zIndex = ++topZIndex;
  });

  const header = document.createElement("div");
  header.classList.add("window-header");

  const titleSpan = document.createElement("span");
  titleSpan.textContent = title;

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "X";
  closeBtn.classList.add("close-btn");
  closeBtn.addEventListener("click", () => {
    win.remove();
  });


  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener("mousedown", (e) => {
    if (e.target === closeBtn) return;
    isDragging = true;
    offsetX = e.clientX - win.offsetLeft;
    offsetY = e.clientY - win.offsetTop;
  });

  const onMouseMove = (e) => {
    if (!isDragging) return;
    win.style.left = (e.clientX - offsetX) + "px";
    win.style.top = (e.clientY - offsetY) + "px";
  };

  const onMouseUp = () => {
    isDragging = false;
  };

  document.addEventListener("mousemove", onMouseMove);
  document.addEventListener("mouseup", onMouseUp);


  closeBtn.addEventListener("click", () => {
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  });

  const body = document.createElement("div");
  body.classList.add("window-body");

  header.appendChild(titleSpan);
  header.appendChild(closeBtn);
  win.appendChild(header);
  win.appendChild(body);
  desktop.appendChild(win);

  return body;
}
