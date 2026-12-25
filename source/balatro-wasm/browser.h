/* Lets balatro_assist_v2.c run in a web page without changing it. The keyboard, clock and
   window size it asks the system for are answered here, or by ../../balatro.js. */
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include <unistd.h>
#include <sys/select.h>

__attribute__((import_module("env"), import_name("wait_key"))) int web_wait_key(int ms);   /* 1 key, 0 timeout, -1 closed */
__attribute__((import_module("env"), import_name("take_key"))) int web_take_key(void);
__attribute__((import_module("env"), import_name("sleep_ms"))) void web_sleep_ms(int ms);

static int web_closed = 0;

static inline int web_select(struct timeval *tv)
{
    int ms = tv ? (int)(tv->tv_sec * 1000 + tv->tv_usec / 1000) : -1;
    int r = web_wait_key(ms >= 200 ? -1 : ms);   /* the 200 ms check is for window resizing, which can't happen here */

    if (r < 0) { web_closed = 1; r = 1; }
    return r;
}

static inline ssize_t web_read(unsigned char *ch)
{
    if (!web_closed && web_wait_key(-1) < 0) web_closed = 1;
    if (web_closed) return 0;
    *ch = (unsigned char)web_take_key();
    return 1;
}

static inline char *web_getenv(const char *name)
{
    return strcmp(name, "COLORTERM") == 0 ? (char *)"truecolor" : NULL;
}

#define select(n, r, w, e, tv) web_select(tv)
#define read(fd, buf, n)       web_read(buf)
#define nanosleep(ts, rem)     web_sleep_ms((int)((ts)->tv_sec * 1000 + (ts)->tv_nsec / 1000000))
#define getenv(name)           web_getenv(name)
#define isatty(fd)             0
