async function openTinyDOSApp() {
  const winBody = createWindow("TinyUI DOS - C:\\>", 680, 460);

  const statusBar = document.createElement("div");
  statusBar.classList.add("dos-status");
  statusBar.textContent = "KERNEL: C-WASM | VIDEO: VGA 80x25 | RAM: 64 KB";

  const quickBar = document.createElement("div");
  quickBar.classList.add("dos-quickbar");

  const screen = document.createElement("pre");
  screen.classList.add("dos-screen", "dos-green");
  screen.tabIndex = 0;
  screen.textContent = "Booting native/tinydos.wasm...";

  winBody.appendChild(statusBar);
  winBody.appendChild(quickBar);
  winBody.appendChild(screen);

  let exports = null;
  let memory = null;

  function applyColor() {
    if (!exports || typeof exports.dos_get_color !== "function") return;
    const c = exports.dos_get_color();
    screen.classList.remove("dos-green", "dos-amber", "dos-white");
    if (c === 1) screen.classList.add("dos-green");
    else if (c === 2) screen.classList.add("dos-amber");
    else screen.classList.add("dos-white");
  }

  function renderVGA() {
    if (!exports || !memory) return;
    const ptr = exports.dos_vga_ptr();
    const cursor = exports.dos_cursor_pos();
    const bytes = new Uint8Array(memory.buffer, ptr, 2000);
    let out = "";
    for (let y = 0; y < 25; y++) {
      for (let x = 0; x < 80; x++) {
        const idx = y * 80 + x;
        out += idx === cursor ? "█" : String.fromCharCode(bytes[idx]);
      }
      if (y < 24) out += "\n";
    }
    screen.textContent = out;
    applyColor();
  }

  function runCommand(cmd) {
    if (!exports) return;
    for (let i = 0; i < cmd.length; i++) {
      exports.dos_key(cmd.charCodeAt(i));
    }
    exports.dos_key(13);
    renderVGA();
    screen.focus();
  }

  ["HELP", "DIR", "TICKS", "CLS", "COLOR AMBER", "COLOR GREEN"].forEach((cmd) => {
    const btn = document.createElement("button");
    btn.textContent = cmd;
    btn.classList.add("dos-qbtn");
    btn.addEventListener("click", () => runCommand(cmd));
    quickBar.appendChild(btn);
  });

  try {
    const res = await fetch("native/tinydos.wasm");
    const buf = await res.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(buf, {});
    exports = instance.exports;
    memory = exports.memory;
    exports.dos_init();
    renderVGA();
    screen.focus();
  } catch {
    screen.textContent = "Error: Compile native/tinydos.wasm and run via HTTP server.";
    return;
  }

  screen.addEventListener("keydown", (e) => {
    e.preventDefault();
    if (e.key === "Enter") {
      exports.dos_key(13);
    } else if (e.key === "Backspace") {
      exports.dos_key(8);
    } else if (e.key.length === 1) {
      exports.dos_key(e.key.charCodeAt(0));
    }
    renderVGA();
  });
}
