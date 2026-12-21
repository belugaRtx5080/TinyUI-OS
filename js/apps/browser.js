function openBrowserApp() {
  const winBody = createWindow("TinyBrowser", 560, 380);

  const navBar = document.createElement("div");
  navBar.classList.add("browser-bar");

  const reloadBtn = document.createElement("button");
  reloadBtn.textContent = "↻";
  reloadBtn.classList.add("ide-btn");

  const urlInput = document.createElement("input");
  urlInput.type = "text";
  urlInput.classList.add("browser-url");
  urlInput.value = "https://example.com";

  const goBtn = document.createElement("button");
  goBtn.textContent = "Go";
  goBtn.classList.add("ide-btn", "ide-run");

  navBar.appendChild(reloadBtn);
  navBar.appendChild(urlInput);
  navBar.appendChild(goBtn);

  const frame = document.createElement("iframe");
  frame.classList.add("browser-frame");
  frame.src = urlInput.value;

  function navigate() {
    let url = urlInput.value.trim();
    if (!url) return;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
      urlInput.value = url;
    }
    frame.src = url;
  }

  goBtn.addEventListener("click", navigate);
  urlInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") navigate();
  });
  reloadBtn.addEventListener("click", () => {
    frame.src = frame.src;
  });

  winBody.appendChild(navBar);
  winBody.appendChild(frame);
}
