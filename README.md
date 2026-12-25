# ernest_httpd

*The Importance of Being Ernest, a Trivial Comedy for Serious People*

ernest_httpd is a small web server written in [Ernest](https://github.com/ernest-language/ernest), and the one [ernest-lang.org](https://ernest-lang.org) runs on. It does two things:

- It serves a directory of static files over HTTP/1.1 and TLS, with what one site needs of the protocol and nothing more: `GET` and `HEAD`, no request body, no ranges, no compression.
- Where its configuration has a `shell`, it gives each visitor a shell. The terminal in the page opens a WebSocket, and the server runs a program under a terminal for that visitor and carries the keys and the output between the two. A visitor who reloads the page comes back to the same session. On ernest-lang.org the program is `ern shell` in a container.

With a `shell`, it serves the client as well, the JavaScript module a page imports to speak to its shell.

The module pages stand at [ernest-lang.org/packages/ernest-httpd/](https://ernest-lang.org/packages/ernest-httpd/). Each page there names its release, and `make doc` writes this checkout's under `build/doc/`.

Every part of the server is a process that owns one thing. A listener owns the connections of its socket, a connection owns its socket, and a session owns one visitor's program and its deadline. Each has a mailbox whose type names every message it takes, so the compiler has checked each send between them.

The access log is the smallest of them. Its mailbox's type and its loop:

```ernest
export type LogMsg =
    Entry(remote : String, time : Int, request : Option(String), status : Int, size : Int)
  | Flush(Reply(Unit))

fn logging(path : Path, ms : Int) : Unit receiving LogMsg = {
    let messages = receive {
        message -> waiting([message])
    };
    match List.filterMap(messages, line) {
        [] -> Unit
      | lines -> appended(path, lines, ms)
    };
    List.forEach(messages, fn(message) = match message {
        Flush(reply) -> answer(reply, Unit)
      | _ -> Unit
    });
    logging(path, ms)
}

fn waiting(acc : List(LogMsg)) : List(LogMsg) receiving LogMsg =
    receive {
        message -> waiting(message :: acc)
      | after 0 -> List.reverse(acc)
    }
```

A connection sends it an `Entry` for each response it has written whole, once Ernest's runtime has taken its last bytes, which may be before the operating system or the client has them. The process takes one message and every other that waits, and appends their lines to the file in one write. So a busy server opens the file once for many lines, with no count and no timer to tune. At the program's end, `Flush` asks the process to write every entry sent before it.

To see the server at work, open [ernest-lang.org](https://ernest-lang.org) and press Try it. To run it on your own machine, with the Ernest that *Building* names on your `PATH`:

```
git clone https://github.com/joagre/ernest-httpd.git
cd ernest-httpd
mkdir -p lib
curl -fLo lib/http-0.4.0.tar.gz https://github.com/joagre/ernest-http/releases/download/v0.4.0/http-0.4.0.tar.gz
make run
```

The `curl` line fetches the one package the program loads, `http`, whose digest `make` checks against `package.conf`'s. `make run` then serves the example site at http://localhost:8080, whose shell page runs your own `ern shell`. On its first run, `make run` fetches xterm.js, the page's terminal, from registry.npmjs.org by `curl`. [`examples/README.md`](examples/README.md) says what the site shows, with a `curl` line for each answer a browser hides.

[`docs/design.md`](docs/design.md) states the program as rules: each process and what it owns, each module's job, the configuration, and what the server leaves out of HTTP/1.1 and WebSocket. This repository was begun from [`ernest-template`](https://github.com/ernest-language/ernest-template).

## Building

It needs [Ernest](https://ernest-lang.org) on your `PATH`: the release this repository's `package.conf` names, or a later one. Before Ernest's 1.0 a later release may refuse the program: use the release `package.conf` names until a release of the program names the later one. `ERN=path/to/ern make` names another `ern`, and its directory stands first on `PATH` for everything the build starts. In a checkout, `make test`, `make install` and `make release` need git too, and `make release` needs `sha256sum`.

The tests and the example's shell run `ern` by its name, so they find the file `ERN` names only where that file is called `ern`. For a file of another name, make a link called `ern` to it, and name the link with `ERN=`. An Ernest installed under a prefix of your own, by `make install PREFIX=<prefix>` in its unpacked archive, builds the program with `ERN=<prefix>/bin/ern make`. `make test` needs Chromium too, `chromium` on `PATH`, Debian's package of that name, since the client's test runs the client in it.

```
make            # builds the program
make lib        # lib/ filled by ern unpack
make test       # in a checkout: the check of the layout, every module's tests, the client's
                # in Chromium, a build of a program that depends on this one, then the
                # documents' check; its tests serve the example's shell, which runs as you,
                # for seconds at a time
make run        # runs the example site through the launcher, bin/ernest_httpd, on
                # examples/site/config.json; CONFIG=path make run serves another configuration,
                # its relative paths read from the checkout, fetching no xterm.js and making
                # no log directory
make smoke      # the smoke test against a deployed site: HOST names its canonical host
                # and CONFIG its configuration, which decides the checks:
                # make smoke HOST=ernest-lang.org CONFIG=...; it needs a tls listener, a
                # redirect listener, a redirect host and a certificate the system's bundle
                # verifies, as the Smoke module's page, build/doc/ernest_httpd/smoke.md
                # after make doc, says
make format     # lays every module out, as make test checks
make release    # in a checkout: make test, then the archive, build/ernest_httpd-VERSION.tar.gz,
                # and its checksum beside it; needs an ern from a release, not a development build,
                # and every file it carries committed
make install    # builds, then installs under PREFIX, /usr/local by default, from a
                # checkout or an unpacked archive: make install PREFIX=/home/httpd/opt/local
make uninstall  # removes from PREFIX what make install put there, as the design's §13 says
make clean      # removes what the build wrote, and leaves the archives under lib/
```

Each target that builds the program stops under an `ern` older than the release `package.conf` names, with a line that names both releases. An `ern` 0.11.0 to 0.12.0 stops at `ern unpack` instead, since its own library holds `Http`: `ern unpack: package.conf: the entry for http names Http, which a library of the toolchain's own provides`. An `ern` before 0.11.0 stops with `ern: no job unpack`.

`make format` does not stop under an `ern` before 0.16.0. It lays out each module it can parse in that `ern`'s layout, and `make test` then fails its check of the layout. `make format` under the release `package.conf` names lays the modules out again in that release's layout, and `make test` then passes. An `ern` before 0.16.0 leaves a module it cannot parse, such as one that writes a `use`, as it stands, writes the error, and `make format` fails.

In a checkout between releases, `VERSION` still names the last release. `make release` there writes an archive under that release's name with other code, and `make install` enters the build under that release's number.

Beyond Ernest's own libraries the program loads one package, `http`, ernest-http's, which `package.conf` names by its release, URL and digest. In a checkout `make` stops at its first step until the package's archive is under `lib/`, and says where to fetch it: `ern unpack: package.conf: http 0.4.0 is not under lib; download https://github.com/joagre/ernest-http/releases/download/v0.4.0/http-0.4.0.tar.gz to lib/http-0.4.0.tar.gz`. An unpacked release carries the package. The Makefile's head lists every target with what it does, `make xterm` and `make doc` among them.

## Running

The launcher runs the server on a configuration, from the checkout once `make` has built it and from an unpacked release alike:

```
bin/ernest_httpd [--config-dir dir] config.json
```

Once `make install` has put it under a prefix, the installed `ernest_httpd` runs the same way, by its path or by a link to it. It runs the `ern` on `PATH`, or the one `ERN=path/to/ern` names, and ends with the status 127 where that one cannot be run, as *What it writes* says. An installed program must run under the `ern` that built it. Once that `ern` is replaced, the new one refuses the program, as 0.16.0 refuses an installation that 0.15.0 built, `compiled by ern 0.15.0, and this is ern 0.16.0; ern build compiles it again`. An installation does not hold the program's sources, so `ern build` compiles nothing there: run `make install` from the program's archive instead. In a checkout or an unpacked archive, run `make`.

An installation runs the smoke test too, with no archive and from any directory. It takes the host and the configuration's path that `make smoke` takes, and reads a relative path from the directory you run it in:

```
ern run --package-dir PREFIX/lib/ernest_httpd PREFIX/lib/ernest_httpd/build/ernest_httpd/smoke.erc ernest-lang.org config.json
```

`--package-dir` names the installation, where the package `http` stands; without it, `ern run` started elsewhere finds no `Http`. It needs what `make smoke` needs, as the design's §13 says.

`--config-dir dir` makes the run a node, as *Running Ernest*, the deployment guide of the installation, says. The directory is made once, before the first run, by `ern config --config-dir dir --listen host:port`. There `host:port` is the node's own address, which its peers and an operator's shell dial. It takes a port of its own, not the port of one of the configuration's listeners. As a node the server writes its process number to `ernest.pid` in the directory, and `ern stop --config-dir dir` stops it. `ern reload --config-dir dir` has it read the node's `ernest.conf` again, and an operator's shell attaches to it, as the guide's *Looking in* says.

The configuration is one JSON file, whose relative paths name files under the working directory. Every field of it but `shell` is required, an empty one written empty, `"content-types": {}`. Its reference is the design's §4, which lists each member as the file spells it, with its rule. The design, [`docs/design.md`](docs/design.md), is installed with this README under the prefix's share/doc. `make run` serves `examples/site/config.json`, and first makes its access log's directory, `mkdir -p build/examples/site`, and fetches xterm.js, `make xterm`. Where you run the launcher on it yourself, do both first. Put `ern` on `PATH` too: the shell's command names `ern`, and `ERN=` reaches only the launcher's own run.

The site's files are read as they are served. A file larger than 64 KiB is read a piece at a time, every piece through the one open made for the first. So a file renamed over or removed while a client downloads it is served whole, as it was opened. A file written in place meanwhile, as `cp` writes over a file, is read as it stands at each piece. It is served under the size it had when opened and a 200, and cut where it has become smaller.

The site is the configuration's `root`, served as the design's §5 says. A directory is served as its `index.html`. A 404 is answered with the root's `404.html` where that is a regular file. While the server cannot read that file, every 404 is answered 500 instead. A path segment that begins with `.` is answered 404. So the ACME challenge, `/.well-known/acme-challenge/`, is served on the redirect listener alone, from its challenge site, §9. Links are followed, one that leads out of the root among them, so a link under the root serves what it names. A file's `Content-Type` comes from the built-in table, §5's *The table*, by its extension exactly as written, so `.HTML` is not `.html`. The configuration's `content-types` adds to the table, and wins for an extension both name. An extension the table lacks, such as `.md` or `.mp4`, is served as `application/octet-stream` until it is added.

`make run` serves the example site under `examples/site/`, its pages and its shell, on localhost; [`examples/README.md`](examples/README.md) says what it shows and how to try it.

ernest-lang.org's deployment, in Ernest's repository, is one worked deployment of the server: its steps and files at https://github.com/ernest-language/ernest/tree/main/site/deploy, and its design in https://github.com/ernest-language/ernest/blob/main/docs/design/site.md, *The deployment*.

### What it writes

Standard output has the `listening on` lines, one for each listener, `listening on 127.0.0.1:8080 (plain)`. Standard error has the rest, a line each:

- the launcher's, before the server starts:
  - `ernest_httpd: cannot run `, the `ern` it tried and `: put ern on PATH, or name it with ERN=`, with the status 127;
  - `ernest_httpd: not built: make -C ` and the directory that builds it, with the status 1;
  - `ernest_httpd: --config-dir takes a directory: ernest_httpd --config-dir dir [argument]...`, with the status 2;
- `usage: ernest_httpd [--config-dir dir] config.json`, with the status 2, and the configuration's path, `: ` and why it is refused, with the status 1;
- `cannot listen on 127.0.0.1:8080: ` and the error, and `a listener ended: ` and the reason, each with the status 1;
- `cannot accept: ` and the error, the listener trying again after the idle deadline;
- a path, `: ` and the error, where a file of the site cannot be read, and the request is answered 500;
- a path, `: ` and the error, where a later piece of a file larger than 64 KiB cannot be read, and its download is cut. Where the file has shrunk, the error is `the file ended before its size`;
- the access log's path, `: ` and the error, where the log cannot be appended to, and its lines are lost;
- `a shell started, N running`, written once the shell's limits admit it and before its program starts;
- for a shell turned away, `a shell was turned away by shell.most-at-once, N running`, `by shell.per-address, N running from its address` or `by shell.starts, N started from its address`;
- `cannot start `, the program `shell.command` names, `: ` and the error, after its `a shell started` line, where the program does not start.

Ernest writes lines of its own there, as *Running Ernest*'s §7 says:

- two at every stop, as the end waits for the server and as the server answers;
- a fault's line with its trace beneath it, as when a session's reader faults, which closes the session with 1011;
- where the server runs as a node, the node's own `listening on` line at the start, which gives the node's address and no kind after it.

Where standard error is neither a terminal nor systemd's journal, the stream `JOURNAL_STREAM` names, each line begins with its time. Ernest's lines and the server's alike begin so, but not the launcher's or the two refusals before the server starts. The design's §2, §5, §6, §7, §8, §12 and §13 own the exact forms.

### Under a service manager

The server runs in the foreground and is left to the operating system's service manager. *Running Ernest*'s *Under a service manager* says how any node runs there, and what a stop, a reload and the exit status mean there. What the server adds:

- **The process.** The launcher becomes the server's process, Erlang's `beam.smp`, whose command line names `build/ernest_httpd.erc`. It is the service manager's main process and a shell's `$!`, and `pgrep -f ernest_httpd.erc` finds it, with every other server of the program on the machine. A node's number is also in its directory's `ernest.pid`.
- **The stop.** At the termination signal the server ends its sessions, then its listeners, and writes what its access log holds, as the design's §2, *The end*, says. It then ends by the signal, which systemd counts as a clean stop. It waits for no response: each under way is cut where it stands, its client reading what the operating system already held for it. Send the signal to the server alone, systemd's `KillMode=mixed`, since the server hangs up each session's program itself.
- **The time a stop takes.** Where the configuration has a `shell`, allow a stop `shell.hangup` and `timeouts.write` added together. A shell whose client does not read its close adds the wait of that close, as Ernest's E.18 says. That wait is 5 seconds where the client takes nothing, and up to 3 minutes where it takes its bytes slowly. Run as a node, add the time a silent peer holds a node's end, *Running Ernest*'s *A lost peer*.
- **A reload.** Run with `--config-dir`, the server is a node, and `ern reload` reads the node's `ernest.conf` again and nothing of the server's configuration, which only a restart reads. Run without it, a hangup ends the server as the termination signal does, so its unit has no reload.
- **A renewed certificate.** A certificate and a key written over a `tls` listener's files are served within 2 minutes, with no restart, as Ernest's E.18 says. The host looks at the two files every 2 minutes. A file that changed since the last look is read at the next handshake. A pair so read is not checked, as the start checks one. So a certificate read without its new key, or a file the host cannot read or refuses, fails each handshake until a later look reads a pair. A handshake with a file the host cannot read or refuses ends in the connection's close, and one with a certificate without its key in the far end's refusal of the server's signature. The server writes no line of either.
- **After a renewal.** Wait 2 minutes and run `make smoke`, whose checks over `tls` fail while the files hold such a pair. It passes on the old pair as on the new. Once it passes, `openssl s_client -connect HOST:443 -servername HOST </dev/null | openssl x509 -noout -enddate` names the end of the certificate the server sends.
- **A port below 1024** needs `CAP_NET_BIND_SERVICE`, and a listen without it is refused with that name. Under systemd it is `AmbientCapabilities=CAP_NET_BIND_SERVICE`; without one, `setcap cap_net_bind_service=+ep` on the BEAM binary that `erl` runs, done again at each install of OTP.
- **The access log** is appended to by its path, with no file held open, so it is rotated by rename, with no signal. Compress a file one rotation after its rename, as logrotate's `delaycompress` does, so that an append that opened the file just as it was renamed keeps its lines.
- **A shell under podman.** The server hangs up a session's terminal at its end, but `podman run` leaves a container running when its terminal hangs up. A `shell.command` that runs a container runs it under a wrapper that removes the container at the hangup and at the termination signal, as ernest-lang.org's deployment does.

## The documents

In the repository, `docs/README.md` says what each document is. [`CHANGES.md`](CHANGES.md) says what each release changes, and what a program or an operator of the release before changes.

The tests live in the modules they test, and `tools/` holds the documents' check; `make test` runs both.

## License

ernest_httpd is released under the Zero-Clause BSD license, 0BSD, the terms in [`LICENSE`](LICENSE).
