void vga_clear(void);
void vga_putchar(char c);
void vga_print(const char *str);
char *vga_get_buffer(void);
int vga_get_cursor_pos(void);
void shell_prompt(void);
void shell_exec(const char *cmd);

#define CMD_MAX 64
static char cmd_buf[CMD_MAX];
static int cmd_len = 0;
static int key_ticks = 0;
static int vga_color = 1;

void dos_set_color(int code) {
  vga_color = code;
}

int dos_get_ticks(void) {
  return key_ticks;
}

__attribute__((export_name("dos_init")))
void dos_init(void) {
  vga_clear();
  vga_print("TinyUI DOS v0.0.2 (C-WASM Kernel)\n");
  vga_print("64KB RAM OK | VGA 80x25 Text Mode\n");
  vga_print("Type HELP for commands.\n\n");
  cmd_len = 0;
  key_ticks = 0;
  shell_prompt();
}

__attribute__((export_name("dos_key")))
void dos_key(int code) {
  key_ticks++;
  if (code == 13) {
    vga_putchar('\n');
    cmd_buf[cmd_len] = '\0';
    shell_exec(cmd_buf);
    cmd_len = 0;
    if (cmd_buf[0] != 'r' && cmd_buf[0] != 'R') {
      shell_prompt();
    }
  } else if (code == 8) {
    if (cmd_len > 0) {
      cmd_len--;
      vga_putchar('\b');
    }
  } else if (code >= 32 && code <= 126) {
    if (cmd_len < CMD_MAX - 1) {
      cmd_buf[cmd_len++] = (char)code;
      vga_putchar((char)code);
    }
  }
}

__attribute__((export_name("dos_vga_ptr")))
char *dos_vga_ptr(void) {
  return vga_get_buffer();
}

__attribute__((export_name("dos_cursor_pos")))
int dos_cursor_pos(void) {
  return vga_get_cursor_pos();
}

__attribute__((export_name("dos_get_color")))
int dos_get_color(void) {
  return vga_color;
}
