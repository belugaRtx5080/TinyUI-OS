const startTime = performance.now();
const bootScreen = document.getElementById("boot-screen");
const bootFill = document.getElementById("boot-fill");

function logBoot(msg) {
  const time = ((performance.now() - startTime) / 1000).toFixed(4);
  console.log(`[ ${time} ] ${msg}`);
}


if (document.getElementById("desktop")) {
  logBoot("[ OK ] Mounted desktop filesystem");
  bootFill.style.width = "25%";
}


if (document.getElementById("taskbar")) {
  logBoot("[ OK ] Taskbar initialized");
  bootFill.style.width = "50%";
}

if (typeof createStartUI === "function") {
  logBoot("[ OK ] TinyUI library loaded");
  bootFill.style.width = "75%";
}

window.addEventListener("load", () => {
  bootFill.style.width = "100%";
  logBoot("[ OK ] All system assets loaded");

  setTimeout(() => {
    bootScreen.remove();
  }, 300);
});
