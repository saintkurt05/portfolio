/* Stand-in: the terminal on the page is always 80 x 30. */
#ifndef WEB_IOCTL_H
#define WEB_IOCTL_H
struct winsize { unsigned short ws_row, ws_col; };
#define TIOCGWINSZ 1
static inline int web_ioctl(struct winsize *w) { w->ws_row = 30; w->ws_col = 80; return 0; }
#define ioctl(fd, what, w) web_ioctl(w)
#endif
