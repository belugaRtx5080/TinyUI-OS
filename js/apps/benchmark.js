function openBenchmarkApp() {
  const winBody = createWindow("TinyBench - CPU & Render", 380, 310);

  const controls = document.createElement("div");
  controls.classList.add("ide-toolbar");

  const cpuBtn = document.createElement("button");
  cpuBtn.textContent = "Run CPU Primes (300k)";
  cpuBtn.classList.add("ide-btn", "ide-run");

  const statsLine = document.createElement("div");
  statsLine.classList.add("bench-stats");
  statsLine.textContent = `ABI: ${TinyBridge.modules.compute} | CPU: idle`;

  controls.appendChild(cpuBtn);
  winBody.appendChild(controls);
  winBody.appendChild(statsLine);

  cpuBtn.addEventListener("click", () => {
    const res = TinyBridge.runBenchmark(300000);
    statsLine.textContent = `ABI: ${res.backend} | Primes: ${res.result} | Time: ${res.timeMs} ms`;
  });

  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 200;
  canvas.classList.add("bench-canvas");
  winBody.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const count = 3000;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 4,
    vy: (Math.random() - 0.5) * 4
  }));

  let frames = 0;
  let lastFpsTime = performance.now();
  let fps = 0;
  let animId = null;

  function renderLoop(now) {
    if (!document.body.contains(canvas)) {
      cancelAnimationFrame(animId);
      return;
    }

    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#4ec9b0";
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.fillRect(p.x, p.y, 2, 2);
    }

    frames++;
    if (now - lastFpsTime >= 500) {
      fps = Math.round((frames * 1000) / (now - lastFpsTime));
      frames = 0;
      lastFpsTime = now;
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px monospace";
    ctx.fillText(`Render: ${count} rects | ${fps} FPS`, 8, 18);

    animId = requestAnimationFrame(renderLoop);
  }

  animId = requestAnimationFrame(renderLoop);
}
