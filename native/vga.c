#define VGA_WIDTH 80
#define VGA_HEIGHT 25
#define VGA_SIZE (VGA_WIDTH * VGA_HEIGHT)

static char vga_buffer[VGA_SIZE];
static int cursor_x = 0;
static int cursor_y = 0;

void vga_clear(void) {
  for (int i = 0; i < VGA_SIZE; i++) {
    vga_buffer[i] = ' ';
  }
  cursor_x = 0;
  cursor_y = 0;
}

static void vga_scroll(void) {
  for (int y = 1; y < VGA_HEIGHT; y++) {
    for (int x = 0; x < VGA_WIDTH; x++) {
      vga_buffer[(y - 1) * VGA_WIDTH + x] = vga_buffer[y * VGA_WIDTH + x];
    }
  }
  for (int x = 0; x < VGA_WIDTH; x++) {
    vga_buffer[(VGA_HEIGHT - 1) * VGA_WIDTH + x] = ' ';
  }
  cursor_y = VGA_HEIGHT - 1;
}

void vga_putchar(char c) {
  if (c == '\n') {
    cursor_x = 0;
    cursor_y++;
  } else if (c == '\b') {
    if (cursor_x > 0) {
      cursor_x--;
      vga_buffer[cursor_y * VGA_WIDTH + cursor_x] = ' ';
    }
  } else {
    vga_buffer[cursor_y * VGA_WIDTH + cursor_x] = c;
    cursor_x++;
    if (cursor_x >= VGA_WIDTH) {
      cursor_x = 0;
      cursor_y++;
    }
  }
  if (cursor_y >= VGA_HEIGHT) {
    vga_scroll();
  }
}

void vga_print(const char *str) {
  for (int i = 0; str[i] != '\0'; i++) {
    vga_putchar(str[i]);
  }
}

char *vga_get_buffer(void) {
  return vga_buffer;
}

int vga_get_cursor_pos(void) {
  return cursor_y * VGA_WIDTH + cursor_x;
}
