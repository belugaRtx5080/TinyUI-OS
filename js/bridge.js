const TinyBridge = {
  modules: {
    core: "JS-Native",
    compute: "JS-Fallback"
  },
  wasmExports: null,

  async initWasm() {
    try {
      const response = await fetch("native/compute.wasm");
      const bytes = await response.arrayBuffer();
      const { instance } = await WebAssembly.instantiate(bytes, {});
      this.wasmExports = instance.exports;
      this.modules.compute = "C-Wasm";
    } catch {
      this.modules.compute = "JS-Fallback";
    }
  },

  runBenchmark(limit = 250000) {
    const t0 = performance.now();
    let primes = 0;

    if (this.wasmExports && typeof this.wasmExports.c_benchmark === "function") {
      primes = this.wasmExports.c_benchmark(limit);
    } else {
      for (let n = 2; n <= limit; n++) {
        let isPrime = 1;
        for (let d = 2; d * d <= n; d++) {
          if (n % d === 0) {
            isPrime = 0;
            break;
          }
        }
        if (isPrime) {
          primes++;
        }
      }
    }

    const ms = (performance.now() - t0).toFixed(2);
    return { result: primes, timeMs: ms, backend: this.modules.compute };
  }
};

TinyBridge.initWasm();
