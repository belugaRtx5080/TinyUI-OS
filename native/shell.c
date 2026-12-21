void vga_clear(void);
void vga_putchar(char c);
void vga_print(const char *str);
void dos_set_color(int code);
void dos_init(void);
int dos_get_ticks(void);

static int str_eq(const char *a, const char *b) {
  int i = 0;
  while (a[i] != '\0' && b[i] != '\0') {
    if (a[i] != b[i]) return 0;
    i++;
  }
  return a[i] == b[i];
}

static int str_starts(const char *str, const char *prefix) {
  int i = 0;
  while (prefix[i] != '\0') {
    if (str[i] != prefix[i]) return 0;
    i++;
  }
  return 1;
}

static void print_int(int num) {
  char buf[16];
  int i = 0;
  if (num == 0) {
    vga_putchar('0');
    return;
  }
  while (num > 0) {
    buf[i++] = (char)('0' + (num % 10));
    num /= 10;
  }
  while (i > 0) {
    vga_putchar(buf[--i]);
  }
}

void shell_prompt(void) {
  vga_print("C:\\> ");
}

void shell_exec(const char *cmd) {
  if (cmd[0] == '\0') {
    return;
  } else if (str_eq(cmd, "help") || str_eq(cmd, "HELP")) {
    vga_print("Commands: HELP, VER, CLS, MEM, DIR, TICKS, COLOR, ECHO, REBOOT\n");
  } else if (str_eq(cmd, "ver") || str_eq(cmd, "VER")) {
    vga_print("TinyUI DOS Kernel v0.0.2 [WASM-32 Baremetal]\n");
  } else if (str_eq(cmd, "cls") || str_eq(cmd, "CLS")) {
    vga_clear();
  } else if (str_eq(cmd, "mem") || str_eq(cmd, "MEM")) {
    vga_print("64 KB Wasm Linear RAM | 2000 Bytes VGA Text Buffer\n");
  } else if (str_eq(cmd, "ticks") || str_eq(cmd, "TICKS")) {
    vga_print("Kernel IRQ Keystrokes: ");
    print_int(dos_get_ticks());
    vga_putchar('\n');
  } else if (str_eq(cmd, "dir") || str_eq(cmd, "DIR")) {
    vga_print(" Volume in drive C is TINYDOS\n");
    vga_print(" COMMAND  COM     2,432  12-21-2026\n");
    vga_print(" KERNEL   SYS     1,792  12-21-2026\n");
    vga_print(" VGA      DRV     1,024  12-21-2026\n");
  } else if (str_starts(cmd, "color ") || str_starts(cmd, "COLOR ")) {
    const char *arg = cmd + 6;
    if (str_eq(arg, "green") || str_eq(arg, "GREEN")) dos_set_color(1);
    else if (str_eq(arg, "amber") || str_eq(arg, "AMBER")) dos_set_color(2);
    else dos_set_color(0);
  } else if (str_starts(cmd, "echo ") || str_starts(cmd, "ECHO ")) {
    vga_print(cmd + 5);
    vga_putchar('\n');
  } else if (str_eq(cmd, "reboot") || str_eq(cmd, "REBOOT")) {
    dos_init();
  } else {
    vga_print("Bad command or file name\n");
  }
}
