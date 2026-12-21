let topZIndex = 10;
let windowOffset = 0;

function closeAllMenus() {
  document.querySelectorAll(".start-menu, .system-menu").forEach((m) => m.remove());
}

function setActiveWindow(win, taskItem) {
  document.querySelectorAll(".window").forEach((w) => w.classList.remove("window-active"));
  document.querySelectorAll(".task-item").forEach((t) => t.classList.remove("task-active"));
  win.style.zIndex = ++topZIndex;
  win.classList.add("window-active");
  if (taskItem) taskItem.classList.add("task-active");
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("tinyui_theme", isDark ? "dark" : "light");
}

if (localStorage.getItem("tinyui_theme") === "dark") {
  document.body.classList.add("dark-theme");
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

  const dosBtn = document.createElement("button");
  dosBtn.textContent = "TinyUI DOS";
  dosBtn.classList.add("menu-item");
  dosBtn.addEventListener("click", () => {
    if (typeof openTinyDOSApp === "function") {
      openTinyDOSApp();
    }
    closeAllMenus();
  });

  const browserBtn = document.createElement("button");
  browserBtn.textContent = "Browser";
  browserBtn.classList.add("menu-item");
  browserBtn.addEventListener("click", () => {
    if (typeof openBrowserApp === "function") {
      openBrowserApp();
    }
    closeAllMenus();
  });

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
    const body = createWindow("Notes", 340, 240);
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
    }
    closeAllMenus();
  });

  startMenu.appendChild(dosBtn);
  startMenu.appendChild(browserBtn);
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
  const abi = typeof TinyBridge !== "undefined" ? TinyBridge.modules.compute : "JS";

  const stats = document.createElement("div");
  stats.classList.add("sys-stats");
  stats.textContent = `DOM: ${domCount} | Wins: ${winCount} | ABI: ${abi}`;
  sysMenu.appendChild(stats);

  const isDark = document.body.classList.contains("dark-theme");
  const themeBtn = document.createElement("button");
  themeBtn.textContent = isDark ? "Theme: Light" : "Theme: Dark";
  themeBtn.classList.add("menu-item");
  themeBtn.addEventListener("click", () => {
    toggleTheme();
    closeAllMenus();
  });

  const benchBtn = document.createElement("button");
  benchBtn.textContent = "TinyBench (CPU & Render)";
  benchBtn.classList.add("menu-item");
  benchBtn.addEventListener("click", () => {
    if (typeof openBenchmarkApp === "function") {
      openBenchmarkApp();
    }
    closeAllMenus();
  });

  const killBtn = document.createElement("button");
  killBtn.textContent = "Kill All Windows";
  killBtn.classList.add("menu-item");
  killBtn.addEventListener("click", () => {
    document.querySelectorAll(".window").forEach((w) => w.remove());
    document.getElementById("task-list").innerHTML = "";
    windowOffset = 0;
    closeAllMenus();
  });

  const rebootBtn = document.createElement("button");
  rebootBtn.textContent = "Reboot TinyUI OS";
  rebootBtn.classList.add("menu-item", "menu-danger");
  rebootBtn.addEventListener("click", () => {
    location.reload();
  });

  sysMenu.appendChild(themeBtn);
  sysMenu.appendChild(benchBtn);
  sysMenu.appendChild(killBtn);
  sysMenu.appendChild(rebootBtn);
  desktop.appendChild(sysMenu);
}

function createWindow(title, width = 340, height = 240) {
  const desktop = document.getElementById("desktop");
  const taskList = document.getElementById("task-list");

  windowOffset = (windowOffset + 24) % 144;

  const win = document.createElement("div");
  win.classList.add("window");
  win.style.width = width + "px";
  win.style.height = height + "px";
  win.style.left = (48 + windowOffset) + "px";
  win.style.top = (40 + windowOffset) + "px";

  const taskItem = document.createElement("button");
  taskItem.textContent = title;
  taskItem.classList.add("task-item");
  taskItem.addEventListener("click", () => {
    if (win.style.display === "none") {
      win.style.display = "flex";
    }
    setActiveWindow(win, taskItem);
  });
  taskList.appendChild(taskItem);

  win.addEventListener("mousedown", () => {
    setActiveWindow(win, taskItem);
  });

  const header = document.createElement("div");
  header.classList.add("window-header");

  const titleSpan = document.createElement("span");
  titleSpan.textContent = title;
  titleSpan.classList.add("window-title");

  const controls = document.createElement("div");
  controls.classList.add("window-controls");

  const minBtn = document.createElement("button");
  minBtn.textContent = "—";
  minBtn.classList.add("win-btn", "min-btn");
  minBtn.addEventListener("click", () => {
    win.style.display = "none";
    win.classList.remove("window-active");
    taskItem.classList.remove("task-active");
  });

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "×";
  closeBtn.classList.add("win-btn", "close-btn");

  controls.appendChild(minBtn);
  controls.appendChild(closeBtn);

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener("mousedown", (e) => {
    if (e.target.closest(".window-controls")) return;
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
    taskItem.remove();
    win.remove();
  });

  const body = document.createElement("div");
  body.classList.add("window-body");

  header.appendChild(titleSpan);
  header.appendChild(controls);
  win.appendChild(header);
  win.appendChild(body);
  desktop.appendChild(win);

  setActiveWindow(win, taskItem);

  return body;
}
