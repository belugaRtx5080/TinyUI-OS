let topZIndex = 10;

function closeAllMenus() {
  document.querySelectorAll(".start-menu, .system-menu").forEach((m) => m.remove());
}

function createStartUI(text) {
  const existing = document.querySelector(".start-menu");
  closeAllMenus();
  if (existing) return;

  const desktop = document.getElementById("desktop");
  const startMenu = document.createElement("div");
  startMenu.classList.add("start-menu");

  const menuTitle = document.createElement("div");
  menuTitle.textContent = text;
  menuTitle.classList.add("start-menu-title");
  startMenu.appendChild(menuTitle);

  const ideBtn = document.createElement("button");
  ideBtn.textContent = "TinyIDE";
  ideBtn.classList.add("menu-item");
  ideBtn.addEventListener("click", () => {
    openIDEApp();
    closeAllMenus();
  });

  const notesBtn = document.createElement("button");
  notesBtn.textContent = "Notes";
  notesBtn.classList.add("menu-item");
  notesBtn.addEventListener("click", () => {
    const body = createWindow("Notes", 320, 220);
    const area = document.createElement("textarea");
    area.classList.add("notes-area");
    area.placeholder = "Write your notes here...";
    body.appendChild(area);
    closeAllMenus();
  });

  const calcBtn = document.createElement("button");
  calcBtn.textContent = "Calculator";
  calcBtn.classList.add("menu-item");
  calcBtn.addEventListener("click", () => {
    if (typeof openCalculatorApp === "function") {
      openCalculatorApp();
    } else {
      console.error("openCalculatorApp not loaded");
    }
    closeAllMenus();
  });

  startMenu.appendChild(ideBtn);
  startMenu.appendChild(notesBtn);
  startMenu.appendChild(calcBtn);
  desktop.appendChild(startMenu);
}

function createSystemUI() {
  const existing = document.querySelector(".system-menu");
  closeAllMenus();
  if (existing) return;

  const desktop = document.getElementById("desktop");
  const sysMenu = document.createElement("div");
  sysMenu.classList.add("system-menu");

  const title = document.createElement("div");
  title.textContent = "System & Engine";
  title.classList.add("start-menu-title");
  sysMenu.appendChild(title);

  const domCount = document.getElementsByTagName("*").length;
  const winCount = document.querySelectorAll(".window").length;
  const stats = document.createElement("div");
  stats.classList.add("sys-stats");
  stats.textContent = `DOM Nodes: ${domCount} | Windows: ${winCount}`;
  sysMenu.appendChild(stats);

  const killBtn = document.createElement("button");
  killBtn.textContent = "Kill All Windows";
  killBtn.classList.add("menu-item");
  killBtn.addEventListener("click", () => {
    document.querySelectorAll(".window").forEach((w) => w.remove());
    closeAllMenus();
  });

  const rebootBtn = document.createElement("button");
  rebootBtn.textContent = "Reboot TinyUI OS";
  rebootBtn.classList.add("menu-item");
  rebootBtn.addEventListener("click", () => {
    location.reload();
  });

  sysMenu.appendChild(killBtn);
  sysMenu.appendChild(rebootBtn);
  desktop.appendChild(sysMenu);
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
    win.remove();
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
