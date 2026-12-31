# Examples

The examples, by topic: what each shows and how it is run. There is one, a site.

## The site

`examples/site/` is a small site with its configuration, `examples/site/config.json`, which `make run` serves on localhost over plain HTTP. The configuration's paths are relative, and name files under the checkout, from which the site runs. Its pages stand under `root/`:

- a home page with two pictures;
- a second page;
- a guide in a directory of its own;
- `404.html`, the page for a path that leads nowhere;
- the shell page, `shell.html`, a terminal in the browser.

The shell page's script, `shell.js`, imports the server's client from the configuration's `shell.client`, `/shell/client.js`. The page's sentence on how long a session lives is written from the server's limits, which the client gives the page.

The configuration has two listeners on 127.0.0.1. The plain one, on port 8080, serves the site and the shell. The redirect one, on 8081, answers 301 to `https://localhost/` and serves the ACME challenge from `acme/`. The configuration serves the host `localhost` and redirects `www.localhost`. Every response carries `X-Content-Type-Options: nosniff` and a `Content-Security-Policy` that admits the site's own scripts and styles, the WebSocket back to it, and the inline styles xterm.js writes as it draws the terminal, and that lets no page frame the site's.

The shell runs `ern shell` under a terminal, at most four at once, which one address may hold alone, and ten starts within an hour from one address. A start past a cap is refused, and the page says *unavailable*. It says so too where `ern shell` cannot start, and standard error then has `cannot start ern: ` and the error. A session counts toward the four until it ends, at Stop, as its program exits, or at its deadline. Closing the tab does not end it. A start counts toward the ten for the hour, however its session ends. A session lives three minutes from its last key, Extend or reload; a minute before its end the page shows the time and an Extend button.

## Running it

```
make run
```

`make run` builds the server and serves the site until it is ended. The first time, and again where the Makefile names another release of either, it fetches xterm.js and its fit addon from registry.npmjs.org by `curl` into `root/xterm/`, each checked against the digest the Makefile pins, each script's MIT license beside it as `xterm.js.LICENSE.txt` and `addon-fit.js.LICENSE.txt`. Without them, the shell page says *the terminal is missing: make xterm fetches it*. `ern` must be on `PATH`, since the shell's command names it; `ERN=path/to/ern make run` puts that one first. It runs from a checkout or an unpacked archive, and not from the copy `make install` puts under `share/doc/`, which has no `xterm/`.

Ctrl-C ends the server at once. `pgrep -f ernest_httpd.erc` finds its process, and every other server of the program on the machine too. `kill -TERM` of its process ends it in order. The run then writes `the end waits for 1 subscriber: ErnestHttpd.main` and `the subscriber ErnestHttpd.main answered` on standard error, as Ernest's deployment guide says, and make then writes its own line, ending in `Terminated`.

The example's shell is `ern shell` run as the server's own user, with no container around it. It runs as you, with your files and whatever else your user may reach, and your `PATH` and `HOME` are its only variables. What it starts in the background, a job of `bash`'s or what `setsid` runs, may outlive the session. Any process of the machine may open it, since any may send the origin `http://localhost:8080`. It is for a machine you alone use, and never for the internet, where a site's command runs its program in a container instead.

Open http://localhost:8080 in a browser, and not http://127.0.0.1:8080: the configuration serves the host `localhost` alone and answers another 421, and the shell takes the origin `http://localhost:8080` alone. To serve a copy of the configuration on other ports, run `make run` once first, which fetches xterm.js and makes the log's directory. The copy must change `shell.origins` to its ports. Otherwise its shell page says only *disconnected*: the upgrade is answered 403, which the access log alone shows. The shell's cookie, `__Host-shell`, is `Secure`. A browser stores it from `localhost` over plain HTTP, as it stores one from a site over TLS, since it counts `localhost` as secure. The pages link each other, and the shell page's Stop ends the session, Restart ends it and starts a new one, though another tab has taken it over, and the status line says why the session ended.

## Your own site

A site over TLS has a `tls` listener among its `listeners`, with its certificate and its key, the key readable by the server's user alone, mode `0600`:

```json
{ "kind": "tls", "address": "0.0.0.0", "port": 443,
  "certificate": "/etc/ernest-httpd/fullchain.pem",
  "key": "/etc/ernest-httpd/privkey.pem" }
```

A redirect listener's `acme-challenge` names the directory that holds `.well-known/acme-challenge/`, the one certbot's `--webroot-path` is given. The key, the access log and the configuration stand outside `root` and outside `.well-known/acme-challenge/`, since what is under either is served.

A site with a `shell` has `frame-ancestors 'none'` in the `Content-Security-Policy` of its `headers`, as the example has. Without it a page of another site can hold the shell's page in a frame that its reader does not see, and what that reader types goes to the shell.

A configuration without `shell` serves the site's files alone, with no WebSocket and no sessions, and the shell's paths are paths like any other. The design's §4, [`../docs/design.md`](../docs/design.md), has every field's rule.

## What curl shows

Below are requests whose answers a browser does not show, each with what it answers. The comments leave out the headers every response carries: `Date` and the configuration's two. Run them from the checkout, while `make run` serves the site:

```
# the directory without its slash: 301, Location: /guide/, no body
curl -i http://localhost:8080/guide

# the head alone: 200 with Content-Type, Last-Modified and Content-Length
curl -I http://localhost:8080/

# If-Modified-Since the file's own time: 304 Not Modified, no body
curl -i -z examples/site/root/index.html http://localhost:8080/

# a path that leads nowhere: 404 with the site's 404.html
curl -i http://localhost:8080/nothing

# a dot-dot segment, which curl would otherwise remove: 400 Bad Request
curl -i --path-as-is http://localhost:8080/../config.json

# a method other than GET and HEAD: 405 with Allow: GET, HEAD
curl -i -X POST http://localhost:8080/

# a host that is neither localhost nor www.localhost: 421 Misdirected Request
curl -i -H 'Host: elsewhere' http://localhost:8080/

# the redirect host: 301, Location: https://localhost/about.html
curl -i -H 'Host: www.localhost' http://localhost:8080/about.html

# the redirect listener: 301, Location: https://localhost/about.html
curl -i http://localhost:8081/about.html

# the challenge's file on the redirect listener: 200, the key authorization
curl -i http://localhost:8081/.well-known/acme-challenge/LoqXcYV8q5ONbJQxbmR7SCTNo3tiAXDfowyjxAjEuX0

# the client: 200 with Content-Type: text/javascript; charset=utf-8 and
# Cache-Control: no-store, the module whose head is the shell's path and limits
curl -i http://localhost:8080/shell/client.js

# the shell's path without an upgrade: 426 with Upgrade: websocket
curl -i http://localhost:8080/shell/session

# the upgrade from another origin: 403 Forbidden
curl -i -H 'Connection: Upgrade' -H 'Upgrade: websocket' -H 'Sec-WebSocket-Version: 13' \
     -H 'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==' -H 'Origin: http://127.0.0.1:8080' \
     http://localhost:8080/shell/session

# the upgrade from the site's origin: 101 Switching Protocols, with
# Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=, RFC 6455's own example,
# and the shell's cookie; curl shows a 101's head only with -v, and then
# waits, until Ctrl-C ends it
curl -v -H 'Connection: Upgrade' -H 'Upgrade: websocket' -H 'Sec-WebSocket-Version: 13' \
     -H 'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==' -H 'Origin: http://localhost:8080' \
     http://localhost:8080/shell/session

# each response as a line of Common Log Format, as it is written
tail -f build/examples/site/access.log
```

The challenge's file is RFC 8555's own example token, and what it holds is the key authorization a certificate authority reads there.
