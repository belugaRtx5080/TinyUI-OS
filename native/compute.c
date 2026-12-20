__attribute__((export_name("c_add")))
int c_add(int a, int b) {
  return a + b;
}

__attribute__((export_name("c_benchmark")))
int c_benchmark(int limit) {
  int primes = 0;
  for (int n = 2; n <= limit; n++) {
    int is_prime = 1;
    for (int d = 2; d * d <= n; d++) {
      if (n % d == 0) {
        is_prime = 0;
        break;
      }
    }
    if (is_prime) {
      primes++;
    }
  }
  return primes;
}
