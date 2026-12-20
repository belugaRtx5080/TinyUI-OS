function openCalculatorApp() {
  const winBody = createWindow("Calculator", 240, 300);

  const display = document.createElement("input");
  display.type = "text";
  display.readOnly = true;
  display.classList.add("calc-display");
  display.value = "0";

  const grid = document.createElement("div");
  grid.classList.add("calc-grid");

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "C", "0", "=", "+"
  ];

  let current = "";

  buttons.forEach((label) => {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.classList.add("calc-btn");

    btn.addEventListener("click", () => {
      if (label === "C") {
        current = "";
        display.value = "0";
      } else if (label === "=") {
        try {
          const result = Function("return (" + current + ")")();
          current = String(result);
          display.value = current;
        } catch {
          display.value = "Error";
          current = "";
        }
      } else {
        current += label;
        display.value = current;
      }
    });

    grid.appendChild(btn);
  });

  winBody.appendChild(display);
  winBody.appendChild(grid);
}
