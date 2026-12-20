function openIDEApp() {
  const winBody = createWindow("TinyIDE v0.1.0", 460, 340);

  const toolbar = document.createElement("div");
  toolbar.classList.add("ide-toolbar");

  const runBtn = document.createElement("button");
  runBtn.textContent = "Run";
  runBtn.classList.add("ide-btn", "ide-run");

  const clearBtn = document.createElement("button");
  clearBtn.textContent = "Clear";
  clearBtn.classList.add("ide-btn");

  toolbar.appendChild(runBtn);
  toolbar.appendChild(clearBtn);

  const editor = document.createElement("textarea");
  editor.classList.add("ide-editor");
  editor.spellcheck = false;
  editor.value = 'const box = createWindow("Custom App", 250, 150);\nbox.textContent = "Built inside TinyIDE";\nreturn "Window created";';

  editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.substring(0, start) + "  " + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = start + 2;
    }
  });

  const output = document.createElement("div");
  output.classList.add("ide-console");
  output.textContent = "[TinyIDE] Ready";

  runBtn.addEventListener("click", () => {
    const startExec = performance.now();
    try {
      const userFn = new Function(editor.value);
      const result = userFn();
      const elapsed = (performance.now() - startExec).toFixed(3);
      output.style.color = "#4ec9b0";
      output.textContent = `[OK ${elapsed}ms] ${result !== undefined ? result : "done"}`;
    } catch (err) {
      output.style.color = "#f48771";
      output.textContent = `[ERROR] ${err.message}`;
    }
  });

  clearBtn.addEventListener("click", () => {
    output.style.color = "#cccccc";
    output.textContent = "[TinyIDE] Cleared";
  });

  winBody.appendChild(toolbar);
  winBody.appendChild(editor);
  winBody.appendChild(output);
}
