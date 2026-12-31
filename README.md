# ernest_httpd

*The Importance of Being Ernest, a Trivial Comedy for Serious People*

ernest_httpd is a small web server written in [Ernest](https://github.com/ernest-language/ernest), and the one [ernest-lang.org](https://ernest-lang.org) runs on. It does two things:

- It serves a directory of static files over HTTP/1.1, plain or over TLS 1.2 and 1.3, with what one site needs of the protocol and nothing more: `GET` and `HEAD`, no request body, no ranges, no compression.
- Where its configuration has a `shell`, it gives each visitor a shell. The terminal in the page opens a WebSocket, and the server runs a program under a terminal for that visitor and carries the keys and the output between the two. A visitor who reloads the page comes back to the same session, on an empty terminal. On ernest-lang.org the program is `ern shell` in a container.

With a `shell`, it serves the client as well, the JavaScript module a page imports to speak to its shell.

The module pages stand at [ernest-lang.org/packages/ernest-httpd/](https://ernest-lang.org/packages/ernest-httpd/). Each page there names its release, and `make doc` writes this checkout's under `build/doc/`.

Every part of the server is a process that owns one thing. A listener owns the connections of its socket, a connection owns its socket, and a session owns one visitor's program and its deadline. Each has a mailbox whose type names every message it takes, so the compiler has checked each send between them.

The access log is the smallest of them. An entry, its mailbox's type and its loop:

```ernest
export type Entry =
    Entry(remote : String, time : Int, request : Option(String), status : Int, size : Int)

export type LogMsg = Append(Entry) | Flush(Address(Unit))

fn logging(path : Path, ms : Int) : Unit receiving LogMsg = {
    let messages = receive {
        message -> waiting([message])
    };
    let lines = List.filterMap(messages, fn(message) = match message {
        Append(entry) -> Some(line(entry))
      | Flush(_) -> None
    });
    if List.isEmpty(lines) then Unit else append(path, lines, ms);
    List.forEach(messages, fn(message) = match message {
        Flush(asker) -> send(asker, Unit)
      | Append(_) -> Unit
    });
    logging(path, ms)
}

fn waiting(acc : List(LogMsg)) : List(LogMsg) receiving LogMsg =
    receive {
        message -> waiting(message :: acc)
      | after 0 -> List.reverse(acc)
    }
```

A connection sends it an `Append` with the `Entry` of each response it has written whole, once Ernest's runtime has taken its last bytes, which may be before the operating system or the client has them. The process takes one message and every other that waits, and appends their lines to the file in one write. So a busy server opens the file once for many lines, with no count and no timer to tune. At the program's end, `Flush` asks the process to write every entry sent before it.

To see the server at work, open [ernest-lang.org](https://ernest-lang.org) and press Try it. To run it on your own machine, with the Ernest that *Building* names on your `PATH`:

```
git clone https://github.com/joagre/ernest-httpd.git
cd ernest-httpd
mkdir -p lib
curl -fLo lib/http-0.6.0.tar.gz https://github.com/joagre/ernest-http/releases/download/v0.6.0/http-0.6.0.tar.gz
make run
```

The `curl` line fetches the one package the program loads, `http`, whose digest `make` checks against `package.conf`'s. `make run` then serves the example site at http://localhost:8080, whose shell page runs your own `ern shell`. On its first run, `make run` fetches xterm.js, the page's terminal, from registry.npmjs.org by `curl`, and checks it against the digest the Makefile pins. [`examples/README.md`](examples/README.md) says what the site shows, with a `curl` line for each answer a browser hides.

[`docs/design.md`](docs/design.md) states the program as rules: each process and what it owns, each module's job, the configuration, and what the server leaves out of HTTP/1.1 and WebSocket. This repository was begun from [`ernest-template`](https://github.com/ernest-language/ernest-template).

## Building

It needs [Ernest](https://ernest-lang.org) on your `PATH`: the release this repository's `package.conf` names, or a later one with the same major number. A release of Ernest with a higher major number may refuse the program or change what it does. Before you use one, wait for a release of the program written for it. `ERN=path/to/ern make` names another `ern`, and its directory stands first on `PATH` for everything the build starts. In a checkout, `make test`, `make install`, `make format` and `make release` need git too. `make release` needs `sha256sum`, and so does `make run` of the example, from a checkout or an unpacked archive.

`ERN=` reaches the build and the launcher. The tests and the example's shell run `ern` by its name, from `PATH`. They therefore reach the file that `ERN` names only if it is called `ern`. For a file of another name, make a link called `ern` to it, and name the link with `ERN=`. An Ernest installed under a prefix of your own, by `make install PREFIX=<prefix>` in its unpacked archive, builds the program with `ERN=<prefix>/bin/ern make`. `make test` needs Chromium too, `chromium` on `PATH`, Debian's package of that name, since the client's test runs the client in it.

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
                # make smoke HOST=ernest-lang.org CONFIG=..., and where the configuration has
                # a shell LINE= and ANSWER= too, as *Running* says; it needs a tls listener, a
                # redirect listener, a redirect host and a certificate the system's bundle
                # verifies, as the Smoke module's page, build/doc/ernest_httpd/smoke.md
                # after make doc, says
make format     # lays every module out, as make test checks
make release    # in a checkout: make test, then the archive, build/ernest_httpd-VERSION.tar.gz,
                # and its checksum beside it; needs an ern from a release, not a development build,
                # and every change committed
make install    # builds, then installs under PREFIX, /usr/local by default, from a
                # checkout or an unpacked archive: make install PREFIX=/home/httpd/opt/local;
                # DESTDIR=dir stages the installation under dir, for a packager
make uninstall  # removes from PREFIX what make install put there, as the design's §13 says; it is
                # given the PREFIX and the DESTDIR the install was given
make clean      # removes what the build wrote, and leaves the archives under lib/
```

Each target that builds the program stops under an `ern` older than the release `package.conf` names. An `ern` from 0.13.0 on says so in a line that names both releases, and an older one in words of its own.

Each release's archive stands with its checksum at https://github.com/joagre/ernest-httpd/releases. `sha256sum -c` of the checksum's file checks the archive beside it.

In a checkout between releases, `VERSION` names the release the checkout works toward, with `-dev` after it, `1.0.1-dev`. `make install` there installs the build as that version. `make release` refuses there, since another program's `package.conf` can name only a release.

`make release` carries the packages under `lib/` as they stand. It does not check that each package there is one `package.conf` names. An archive to publish is therefore made in a fresh clone.

Beyond Ernest's own libraries the program loads one package, `http`, ernest-http's, which `package.conf` names by its release, URL and digest. In a checkout `make` stops at its first step until the package's archive is under `lib/`, and says where to fetch it: `ern unpack: package.conf: http 0.6.0 is not under lib; download https://github.com/joagre/ernest-http/releases/download/v0.6.0/http-0.6.0.tar.gz to lib/http-0.6.0.tar.gz`. An unpacked release carries the package. The Makefile's head lists every target with what it does, `make xterm` and `make doc` among them.

## Running

The launcher runs the server on a configuration, from the checkout once `make` has built it and from an unpacked release alike:

```
bin/ernest_httpd [--config-dir dir] config.json
```

Once `make install` has put it under a prefix, the installed `ernest_httpd` runs the same way, by its path or by a link to it. It runs the `ern` on `PATH`, or the one `ERN=path/to/ern` names, and ends with the status 127 where that one cannot be run, as *What it writes* says. `PREFIX/lib/ernest_httpd/VERSION` holds the release installed. An installed program runs only under the `ern` that built it. Another refuses the program, as 1.0.0 refuses an installation that 0.17.2 built, `compiled by ern 0.17.2, and this is ern 1.0.0; ern build compiles it again`. An installation does not hold the program's sources, so `ern build` compiles nothing there. After a change of `ern`, run `make install` again from the program's archive, which builds the program for the new one. In a checkout or an unpacked archive, run `make`.

An installation runs the smoke test too, with no archive and from any directory. It takes what `make smoke` takes, in this order: the host, the configuration's path, and, where the configuration has a `shell`, the line and the answer that the next paragraphs explain. It reads a relative path from the directory you run it in:

```
ern run --package-dir PREFIX/lib/ernest_httpd PREFIX/lib/ernest_httpd/build/ernest_httpd/smoke.erc ernest-lang.org config.json '1 + 2' '3 : Int'
```

`--package-dir` names the installation, where the package `http` stands; without it, `ern run` started elsewhere refuses the file, and names the option. It needs what `make smoke` needs, as the design's §13 says.

Where the configuration has a `shell`, the smoke test types a line into it and looks for an answer in what the program writes. Only you know what your program answers, so you give both. For `ern shell`:

```
make smoke HOST=ernest-lang.org CONFIG=config.json LINE='1 + 2' ANSWER='3 : Int'
```

For a shell that runs `sh`, `LINE='expr 1200 + 34' ANSWER=1234` does. Write the answer as the screen shows it, since the test drops the colors before it looks. Choose one that the program does not write at its start, since the test passes at the first place it finds it. A line that holds its own answer is refused, since the terminal echoes the line. The answer has 15 seconds to come, the program's start among them.

`--config-dir dir` makes the run a node, as *Running Ernest*, the deployment guide of the installation, says. The directory is made once, before the first run, by `ern config --config-dir dir --listen host:port`. There `host:port` is the node's own address, which its peers and an operator's shell dial. It takes a port of its own, not the port of one of the configuration's listeners. As a node the server writes its process number to `ernest.pid` in the directory, and `ern stop --config-dir dir` stops it. `ern reload --config-dir dir` has it read the node's `ernest.conf` again, and an operator's shell attaches to it, as the guide's *Looking in* says.

The configuration is one JSON file, whose relative paths name files under the working directory. Every field of it but `shell` is required, an empty one written empty, `"content-types": {}`. Its reference is the design's §4, which can be read alone: it lists each member as the file spells it, with its rule. The design, [`docs/design.md`](docs/design.md), is installed with this README under the prefix's share/doc. `make run` serves `examples/site/config.json`, and first makes its access log's directory, `mkdir -p build/examples/site`, and fetches xterm.js, `make xterm`. Where you run the launcher on it yourself, do both first. Put `ern` on `PATH` too: the shell's command names `ern`, and `ERN=` reaches only the launcher's own run.

The site's files are read as they are served. A file larger than 64 KiB is read a piece at a time, every piece through the one open made for the first. So a file renamed over or removed while a client downloads it is served whole, as it was opened. A file written in place meanwhile, as `cp` writes over a file, is read as it stands at each piece. It is served under the size it had when opened and a 200, and cut where it has become smaller.

The site is the configuration's `root`, served as the design's §5 says. A directory is served as its `index.html`. A 404 is answered with the root's `404.html` where that is a regular file. While the server cannot read that file, every 404 is answered 500 instead. A path segment that begins with `.` is answered 404, and one that is `.` or `..` alone, percent-encoded or not, 400. So the ACME challenge, `/.well-known/acme-challenge/`, is served on the redirect listener alone, from its challenge site, §9. Links are followed, one that leads out of the root among them, so a link under the root serves what it names.

A file's `Content-Type` comes from the built-in table, §5's *The table*, by its extension, whatever its case. The configuration's `content-types` adds to the table, and wins for an extension both name. An extension the table lacks, such as `.md` or `.mp4`, is served as `application/octet-stream` until it is added.

Every file under the root is served, except under a name that begins with `.`, so nothing private stands there: a `tls` listener's key, the access log and the configuration stand outside it. The same holds for the `.well-known/acme-challenge` that a redirect listener serves. The server refuses to start where the path of a key or of the access log leads under either, and does not follow links to find out, nor look at the configuration's own path. Let nobody but the operator write there, since what stands there is the site's own word to its visitors. A file is served with `Last-Modified` and no `Cache-Control`, so a browser may show a page it holds without asking for it again, for a time of its own choosing. A reload asks.

`make run` serves the example site under `examples/site/`, its pages and its shell, on localhost; [`examples/README.md`](examples/README.md) says what it shows and how to try it.

ernest-lang.org's deployment, in Ernest's repository, is one worked deployment of the server: its steps and files at https://github.com/ernest-language/ernest/tree/main/site/deploy, and its design in https://github.com/ernest-language/ernest/blob/main/docs/design/site.md, *The deployment*.

### What it writes

Standard output has the `listening on` lines, one for each listener, `listening on 127.0.0.1:8080 (plain)`. Standard error has the rest, a line each:

- the launcher's, before the server starts:
  - `ernest_httpd: cannot run `, the `ern` it tried and `: put ern on PATH, or name it with ERN=`, with the status 127;
  - `ernest_httpd: not built: make -C ` and the directory that builds it, with the status 1;
  - `ernest_httpd: --config-dir takes a directory: ernest_httpd --config-dir dir [argument]...`, with the status 2;
  - `ern run: ` and its refusal, with the status 1, where the node's directory is not there or another `ern` built the program;
- `usage: ernest_httpd [--config-dir dir] config.json`, with the status 2;
- the configuration's path, `: ` and why the configuration is refused, with the status 1;
- `cannot listen on 127.0.0.1:8080: ` and the error, and `a listener ended: `, `the access log ended: ` or `the sessions ended: ` and the reason, each with the status 1;
- `cannot accept: ` and the error, the listener trying again a second later;
- `a handshake failed: `, the path of a `tls` listener's certificate or key, `: ` and why, for each handshake that fails over that file, as after a renewal that left a file the server cannot read;
- a path, `: ` and the error, where a file of the site cannot be read, and the request is answered 500;
- a path, `: ` and the error, where a later piece of a file larger than 64 KiB cannot be read, and its download is cut. Where the file has shrunk, the error is `the file ended before its size`;
- the access log's path, `: ` and the error, where the log cannot be appended to, and its lines are not written again;
- `a shell started, N running`, written once the shell's limits admit it and before its program starts;
- for a shell turned away, `a shell was turned away by shell.most-at-once, N running`, `by shell.per-address, N running from its address` or `by shell.starts, N started from its address`;
- `cannot start `, the program `shell.command` names, `: ` and the error, after its `a shell started` line, where the program does not start.

Ernest writes lines of its own there, as *Running Ernest*'s §7 says:

- two at every stop, as the end waits for the server and as the server answers;
- a fault's line with its trace beneath it, as when a session's reader faults, which closes the session with 1011;
- where the server runs as a node, the node's own `listening on` line at the start, which gives the node's address and no kind after it, and at a reload `ernest.conf was read again`.

Each line, Ernest's and the server's alike, begins with its time where standard error is a file or a pipe. It does not at a terminal or in systemd's journal, which the server knows by the variable `JOURNAL_STREAM`. The launcher's lines, the usage line and the configuration's refusal never do. The design's §2, §5, §6, §7, §8, §12 and §13 own the exact forms.

### Under a service manager

The server runs in the foreground and is left to the operating system's service manager. *Running Ernest*'s *Under a service manager* says how any node runs there, and what a stop, a reload and the exit status mean there. This unit for systemd, `/etc/systemd/system/ernest-httpd.service`, runs an installation under `/usr/local` as the user `httpd`, with its configuration, its site and its log under `/srv/httpd`:

```ini
[Unit]
Description=ernest_httpd
After=network-online.target
Wants=network-online.target

[Service]
User=httpd
ExecStart=/usr/local/bin/ernest_httpd config.json
WorkingDirectory=/srv/httpd
Environment=PATH=/usr/local/bin:/usr/bin:/bin
AmbientCapabilities=CAP_NET_BIND_SERVICE
KillMode=mixed
TimeoutStopSec=220
Restart=on-failure
LimitNOFILE=8192
UMask=0027

[Install]
WantedBy=multi-user.target
```

`PATH` names the directories of `ern`, of the `erl` that `ern` runs, and of the program that `shell.command` names. For an `ern` under another name or outside `PATH`, add `Environment=ERN=/path/to/ern`. What the server adds to the guide's section:

- **Open files.** The server holds some 20 open files of its own. A connection holds one, or two in all while it is sent a file, or three in all where it is a shell. Give the process more than the sum, by systemd's `LimitNOFILE=`. For the example's two listeners of 1024 connections each, all of them downloads, the sum is some 4120, and 8192 leaves room. A machine's usual limit for a process is 1024, and a server that reaches it accepts nobody until connections end.
- **The directory.** The configuration's path and the relative paths in it are read from the directory the server starts in, systemd's `WorkingDirectory=`.
- **The process.** The launcher becomes the server's process, Erlang's `beam.smp`, whose command line names `build/ernest_httpd.erc`. It is the service manager's main process and a shell's `$!`, and `pgrep -f ernest_httpd.erc` finds it, with every other server of the program on the machine. A node's number is also in its directory's `ernest.pid`.
- **The stop.** At the termination signal the server ends its sessions, then its listeners, and writes what its access log holds, as the design's §2, *The end*, says. It then ends by the signal, which systemd counts as a clean stop. It waits for no response: each under way is cut where it stands, its client reading what the operating system already held for it. Send the signal to the server alone, systemd's `KillMode=mixed`, since the server hangs up each session's program itself. Without it a stop with a shell open writes two faults that end `the runtime's helper ern_exec failed`, and the shell's program gets no hangup from the server.
- **The time a stop takes.** Where the configuration has a `shell`, allow a stop `shell.hangup` and `timeouts.write` added together. A shell whose client does not read its close adds the wait of that close, as Appendix E.18 of Ernest's report says. That wait is 5 seconds where the client takes nothing, and up to 3 minutes where it takes its bytes slowly, and 5 seconds more over TLS. The unit's `TimeoutStopSec=220` is a little above the longest of these with the example's deadlines, 2 + 30 + 180 + 5 seconds. Run as a node, add the time a silent peer holds a node's end, *Running Ernest*'s *A lost peer*.
- **A reload.** Run with `--config-dir`, the server is a node, and `ern reload` reads the node's `ernest.conf` again and nothing of the server's configuration, which only a restart reads. Run without it, a hangup ends the server as the termination signal does, so its unit has no reload.
- **A renewed certificate.** Each handshake reads a `tls` listener's certificate and key again, as the report's Appendix E.18 says. A pair written over the two files is therefore served from the next handshake on, with no restart.
- **A renewal that fails.** The start checks that the key is the certificate's, and that the server's user alone can read it. Neither is checked of a pair read later, so write the new key as the server's user, with the mode `0600`. Write the two right after each other: a certificate without its key fails each handshake until the key is written. A file that the server cannot read or use fails each until it is mended. Such a handshake ends in the connection's close, and the server says it, as *What it writes* has it. A handshake with a certificate and another certificate's key ends in the client's refusal of the server's signature, and the server writes no line of it.
- **After a renewal.** Run `make smoke`, whose checks over `tls` fail while the files hold a pair that fails. Where such a check's line ends in `Unknown CA`, or names `selfsigned_peer`, the certificate is served and your machine's bundle does not verify it. The smoke test does not tell the new certificate from the old, which passes too until it expires. So once it passes, `openssl s_client -connect HOST:443 -servername HOST </dev/null | openssl x509 -noout -enddate` names the end of the certificate the server sends.
- **Who may write.** Let nobody but the operator write the directory of a `tls` listener's certificate and key, and nobody but the operator and the server that of the access log. Whoever may write the first can replace the certificate and the key, and the next handshake reads what stands there. A link put in place of the log has the server append to the file it names.
- **A port below 1024** needs `CAP_NET_BIND_SERVICE`, and a listen without it is refused with that name. Under systemd it is `AmbientCapabilities=CAP_NET_BIND_SERVICE`; without one, `setcap cap_net_bind_service=+ep` on the BEAM binary that `erl` runs, done again at each install of OTP. An ambient capability passes to every program the server starts, each visitor's among them. A `shell.command` that runs no container begins with `setpriv --ambient-caps=-all --inh-caps=-all`, which drops it.
- **The access log** is appended to by its path, with no file held open, so it is rotated by rename, with no signal. Compress a file one rotation after its rename, as logrotate's `delaycompress` does, so that an append that opened the file just as it was renamed keeps its lines. The log holds visitors' addresses and is made under the server's mask: systemd's `UMask=0027` keeps it from the machine's other users.
- **A program without a container.** A visitor's program runs as the server's user, in the server's directory. So whoever types into it can read what that user can, the key of a `tls` listener and the configuration among them. What it starts in the background may outlive the session, and no cap counts it.
- **The shell's host name.** A browser sends a site's cookies to every port of its host name, and takes cookies from each. So run nothing there that you do not trust, on any port, where the site has a `shell`: such a service could bring a visitor into a session of its choosing.
- **A shell under podman.** The server hangs up a session's terminal at its end, and `podman run` then leaves its container running. A `shell.command` that runs a container therefore runs it under a wrapper that removes it. Use ernest-lang.org's, https://github.com/ernest-language/ernest/blob/main/site/deploy/shell.sh, which takes the arguments of `podman run`, or one that keeps its rules:
  - It removes the container at the hangup, at the termination signal and whenever `podman run` returns. A visitor who types Ctrl-P and Ctrl-Q detaches `podman run`, which returns and leaves the container running.
  - It runs `podman run` in the background and waits for it, since a shell runs no trap until its foreground command has ended. A command in the background is given no terminal, so the wrapper keeps its own as descriptor 3, `exec 3<&0`, and gives it to `podman run` by `<&3`.
  - It runs the removal in a session of its own, by `setsid`, since the server kills the wrapper's process group once `shell.hangup` has passed.
- **A killed server.** A server or a wrapper that is killed removes no container. Before the server starts, `podman ps -a --external` lists what is left. `podman run --timeout` ends a container after a time, one in use among them.

### What a release keeps

From 1.0.0 on, a later release with the same major number keeps what you build on the server:

- **The configuration.** Every member keeps its name and its meaning, and a new member is optional. A release may refuse a value that an earlier one took, but only where the server, given that value, never did what the member says, or lost or exposed something. The release's note in [`CHANGES.md`](CHANGES.md) names each such value.
- **The command line**, `ernest_httpd [--config-dir dir] config.json`. A release may add an option.
- **What other programs read.** The `listening on` lines and the lines of the access log stay as they are, with nothing added to a line.
- **What a service manager's unit and its scripts use.** `make install` puts the server at `PREFIX/bin/ernest_httpd`. The server ends in order at the termination signal, and with the status 1, 2 or 127 where *What it writes* says so. A certificate and a key written over the old ones are served without a restart, and the access log is rotated by a rename.
- **The shell's client.** What the JavaScript module exports, and what it tells a page, stay as the design's §14, *The interface*, lists them. A release may add to them.

Nothing else is promised. The words of an error, `make smoke`, the other files of an installation, the names the modules export and the release of Ernest 1.x that the server needs may change in any release, so read its note before you move to it.

## The documents

In the repository, `docs/README.md` says what each document is. [`CHANGES.md`](CHANGES.md) says what each release changes, and what a user of the release before must change.

The module pages are for one who reads or changes the program. A program of your own can load the modules as the package `ernest_httpd`, with `http` beside it in its `package.conf`, each entered by its archive's URL and SHA-256, but no release promises their names, as *What a release keeps* says.

The tests live in the modules they test, and `tools/` holds the documents' check; `make test` runs both.

Report a security hole privately, through the *Security* tab of [the repository](https://github.com/joagre/ernest-httpd), *Report a vulnerability*, and not in an issue.

## License

ernest_httpd is released under the Zero-Clause BSD license, 0BSD, the terms in [`LICENSE`](LICENSE).
