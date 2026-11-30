# ernest-httpd

*The Importance of Being Ernest, a Trivial Comedy for Serious People*

ernest-httpd is a small web server written in [Ernest](https://github.com/joagre/ernest), and the one [ernest-lang.org](https://ernest-lang.org) runs on. It does two things:

- It serves a directory of static files over HTTP/1.1 and TLS, with what one site needs of the protocol and nothing more: `GET` and `HEAD`, no request body, no ranges, no compression.
- Where its configuration has a `shell`, it gives each visitor a shell. The terminal in the page opens a WebSocket, and the server runs a program under a terminal for that visitor and carries the keys and the output between the two. A visitor who reloads the page comes back to the same session. On ernest-lang.org the program is `ern shell` in a container.

It serves the client as well, the JavaScript module a page imports to speak to its shell.

Every part of the server is a process that owns one thing: a listener the connections of its socket, a connection its socket, a session one visitor's program and its deadline. Each has a mailbox whose type names every message it takes, so the compiler has checked each send between them.

The access log is the smallest of them. Its mailbox's type and its loop:

```ernest
export type LogMsg =
    Entry(remote : String, time : Int, request : Optional(String), status : Int, size : Int)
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

A connection sends it an `Entry` for each response it has written whole, once the socket's host has taken its last bytes, which may be before the client has them. The process takes one message and every other that waits, and appends their lines to the file in one write. So a busy server opens the file once for many lines, with no count and no timer to tune. `Flush` is the program's end, asking that every entry sent before it be written.

To see the server at work, open [ernest-lang.org](https://ernest-lang.org) and press Try it. To run it on your own machine, with the Ernest that *Building* names on your `PATH`:

```
git clone https://github.com/joagre/ernest-httpd.git
cd ernest-httpd
make run
```

It serves the example site at http://localhost:8080, whose shell page runs your own `ern shell`, fetching xterm.js, the page's terminal, from registry.npmjs.org by `curl` on its first run. [`examples/README.md`](examples/README.md) says what the site shows, with a `curl` line for each answer a browser hides.

[`docs/design.md`](docs/design.md) states the program as rules: each process and what it owns, each module's job, the configuration, and what the server leaves out of HTTP/1.1 and WebSocket. This repository was begun from [`ernest-template`](https://github.com/joagre/ernest-template).

## Building

It needs [Ernest](https://ernest-lang.org) on your `PATH`, the release `package.conf` names or a later one; an `ern` before 0.11 stops `make` at its first step, `ern: no job unpack`, and one of 0.11 at its second, `ern build: package.conf: written for ern from 0.12.0, and this is ern 0.11.0`. Before Ernest's 1.0 a later release may refuse the program, and the program is then brought to that release.

`ERN=path/to/ern make` names another `ern`: its directory stands first on `PATH` for everything the build starts, so whatever names `ern` by its name, a test or the example's shell, runs that one too. The build runs the file `ERN` names whatever it is called, but what names `ern` by its name reaches that file only where it is called `ern`. An Ernest installed under a prefix of your own, `make install PREFIX=<prefix>` in its unpacked archive, builds it with `ERN=<prefix>/bin/ern make`. `make test` needs Chromium too, `chromium` on `PATH`, Debian's package of that name, since the client's test runs the client in it.

```
make            # builds the program
make test       # in a checkout: every module's tests, the client's in Chromium, a dependent's
                # build of the program, then the documents' check;
                # its tests serve the example's shell, which runs as you, for seconds at a time
make run        # runs the example site through the launcher, bin/ernest_httpd, on
                # examples/site/config.json; CONFIG=path make run serves another configuration,
                # fetching no xterm.js and making no log directory
make smoke      # the smoke test against the deployed site whose canonical host HOST
                # names, the checks its configuration, which CONFIG names, takes:
                # make smoke HOST=ernest-lang.org CONFIG=...
make release    # in a checkout: the archive, build/ernest_httpd-VERSION.tar.gz, and its
                # checksum beside it, built with a release's ern, whose version text has
                # no + and no -dev,
                # from committed files alone
make install    # builds, then installs under PREFIX, /usr/local by default, from a
                # checkout or an unpacked archive: make install PREFIX=/home/httpd/opt/local
make uninstall  # removes from PREFIX what make install put there, as the design's §13 says
```

The program loads nothing beyond Ernest's standard library: `package.conf` names Ernest's release and no package. The Makefile's head lists every target with what it does, `make xterm`, `make doc`, `make format` and `make clean` among them.

## Running

The launcher runs the server on a configuration, from the checkout once `make` has built it and from an unpacked release alike:

```
bin/ernest_httpd [--config-dir dir] config.json
```

Once `make install` has put it under a prefix, the installed `ernest_httpd` runs the same way, by its path or by a link to it. It runs the `ern` on `PATH`, or the one `ERN=path/to/ern` names, and says `ernest_httpd: cannot run ern` with the status 127 where that one cannot be run. An installed program runs under the `ern` that built it, and once that `ern` changes, `make install` from the program's archive builds it again.

`--config-dir dir` makes the run a node, as *Running Ernest*, the deployment guide of the installation, says. The directory is made once, before the first run, by `ern config --config-dir dir --listen host:port`. As a node the server writes its process number to `ernest.pid` there, is stopped by `ern stop --config-dir dir`, reads the node's `ernest.conf` again at `ern reload --config-dir dir`, and takes an operator's shell attached to it, the guide's *Looking in*.

The configuration is one JSON file, whose relative paths name files under the working directory. Every field of it but `shell` is required, an empty one written empty, `"content-types": {}`. The design's §4, [`docs/design.md`](docs/design.md), installed with this README under the prefix's share/doc, is its reference, each member as the file spells it with its rule. `examples/site/config.json` is one that `make run` serves, which first makes its access log's directory, `mkdir -p build/examples/site`, and fetches xterm.js, `make xterm`; the launcher run on it otherwise needs both done first.

`make run` serves the example site under `examples/site/`, its pages and its shell, on localhost; [`examples/README.md`](examples/README.md) says what it shows and how to try it.

ernest-lang.org's deployment, in Ernest's repository, is one worked deployment of the server: its steps and files at https://github.com/joagre/ernest/tree/main/site/deploy, and its design in https://github.com/joagre/ernest/blob/main/docs/design/site.md, *The deployment*.

### What it writes

Standard output has the `listening on` lines, one for each listener, `listening on 127.0.0.1:8080 (plain)`. Standard error has the rest, a line each:

- `usage: ernest_httpd [--config-dir dir] config.json`, with the status 2, and the configuration's path, `: ` and why it is refused, with the status 1;
- `cannot listen on 127.0.0.1:8080: ` and the error, and `a listener ended: ` and the reason, each with the status 1;
- `cannot accept: ` and the error, the listener trying again after the idle deadline;
- a path, `: ` and the error, where a file of the site cannot be read, answered 500, or where the access log cannot be appended to, its lines lost;
- `a shell started, N running`, or a shell turned away, `a shell was turned away by shell.most-at-once, N running`, `by shell.per-address, N running from its address` or `by shell.starts, N started from its address`;
- `cannot start ern: ` and the error, where the shell's program does not start.

The node's own lines, at its start and its end, are *Running Ernest*'s, its §7. The design's §2, §5, §7, §8 and §12 own the exact forms.

### Under a service manager

The server runs in the foreground and is left to the operating system's service manager, as *Running Ernest*'s *Under a service manager* says of any node, with what a stop, a reload and the exit status mean there. What the server adds:

- **The process.** The launcher becomes the server's process, Erlang's `beam.smp`, whose command line names `build/ernest_httpd.erc`: it is the service manager's main process and a shell's `$!`, `pgrep -f ernest_httpd.erc` finds it, and a node's number is also in its directory's `ernest.pid`.
- **The stop.** At the termination signal the server ends its sessions, then its listeners, and writes what its access log holds, the design's §2, *The end*, and then ends by the signal, which systemd counts as a clean stop. It waits for no download: a response under way is written to its first 64 KiB and then cut, so a client has what it took and no more. Give the stop `timeouts.write` and `timeouts.file` together, with `shell.hangup` where the configuration has a `shell`; run as a node, add the time a silent peer holds a node's end, *Running Ernest*'s *A lost peer*. Send the signal to the server alone, systemd's `KillMode=mixed`, since the server hangs up each session's program itself.
- **A reload.** Run with `--config-dir`, the server is a node, and `ern reload` reads the node's `ernest.conf` again and nothing of the server's configuration, which only a restart reads. Run without it, a hangup ends the server as the termination signal does, so its unit has no reload.
- **A port below 1024** needs `CAP_NET_BIND_SERVICE`, and a listen without it is refused with that name. Under systemd it is `AmbientCapabilities=CAP_NET_BIND_SERVICE`; without one, `setcap cap_net_bind_service=+ep` on the BEAM binary that `erl` runs, done again at each install of OTP.
- **The access log** is appended to by its path, with no file held open, so it is rotated by rename, with no signal. A file is compressed a rotation after its rename, logrotate's `delaycompress`, so that an append that opened it as it was renamed is kept.
- **A shell under podman.** The server hangs up a session's terminal at its end, but `podman run` leaves a container running when its terminal hangs up. A `shell.command` that runs a container runs it under a wrapper that removes the container at the hangup and at the termination signal, as ernest-lang.org's deployment does.

## The documents

In the repository, `docs/README.md` says what each document is.

The tests live in the modules they test, and `tools/` holds the documents' check; `make test` runs both.

## License

ernest-httpd is released under the Zero-Clause BSD license, 0BSD, the terms in [`LICENSE`](LICENSE).
