const TinyBridge = {
  modules: {
    core: "JS-Native",
    compute: "JS-Fallback"
  },

  runBenchmark(iterations = 1000000) {
    const t0 = performance.now();
    let acc = 0;
    for (let i = 1; i <= iterations; i++) {
      acc = (acc + (i * 7)) % 1000007;
    }
    const ms = (performance.now() - t0).toFixed(2);
    return { result: acc, timeMs: ms, backend: this.modules.compute };
  }
};
