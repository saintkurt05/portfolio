/* Stand-in: a web page has no terminal modes to change. */
#ifndef WEB_TERMIOS_H
#define WEB_TERMIOS_H
typedef unsigned int tcflag_t;
struct termios { tcflag_t c_lflag; unsigned char c_cc[2]; };
#define ICANON 1
#define ECHO 2
#define VMIN 0
#define VTIME 1
#define TCSANOW 0
#define tcgetattr(fd, t) ((void)(t), -1)
#define tcsetattr(fd, how, t) ((void)(t), -1)
#endif
