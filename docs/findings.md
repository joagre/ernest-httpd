# Findings

The release review of 0.5.0 at `6e91761`: K, the cold reader, and C, the code reader over the diff since `v0.4.0` with each declaration Ernest 0.14.0's note touches, both on Ernest 0.14.0. A line each until it is done, dropped or planned; each reader's whole list stands below the lines.

## The lines

None is open: the log's *The release review of 0.5.0* says how each was closed.

## K, the cold reader

Worked in its own clones with Ernest 0.14.0 first on PATH, through:

- the `curl` line (digest matches), `make`, `make run`, every `curl` line of *What curl shows*
- the shell page in headless Chromium (typing, a reload rejoining, a second tab taking over, Stop, Restart, the warning, Extend, expiry, each of the three caps)
- Ctrl-C under a pty, `kill -TERM` and a hangup
- each launcher refusal and a run as a node (`ern config`, `--config-dir`, `ern reload`, `ern shell --attach`, `ern stop`)
- 25 configurations that break rules, a port taken, port 80, TLS with a self-signed pair, the key's mode, a key not the certificate's, a renewal
- a large file renamed over or shrunk mid-download, the access log rotated and made unwritable, `cannot accept` under `ulimit -n`, a configuration without `shell`
- `ERN=` with no `ern` on PATH, `make doc`, `make test` (216 and 55 cases, the dependent, the documents), `make install` and `make uninstall` under a scratch prefix, the installed launcher by path and link, the installed smoke command, `make release`, the unpacked archive (`make`, `make run`, `make test`, `make release`), `make clean`, `make examples`, `make smoke`'s refusals (localhost only)

Nothing left running. The program kept every claim tested; each error text, exit status and timestamp rule matched the README to the character but one nit (#10).

### Defects

1. The shell page hangs at "connecting" when xterm.js is missing. `examples/site/root/shell.js:58`, `const terminal = new Terminal();` at top level; README.md:109 "The launcher run on it otherwise needs both done first." After `make`, `mkdir -p build/examples/site; bin/ernest_httpd examples/site/config.json`, open /shell.html: "connecting" for ever, the access log alone showing 404s for `/xterm/*`. The page has "the client did not load" but nothing for a missing terminal. Fix: check `typeof Terminal`, status "xterm.js is missing: make xterm".
2. The access log writes `0`, not `-`, for a response with no body (minor). examples/README.md:100 "each response as a line of Common Log Format": lines read `"GET /guide HTTP/1.1" 301 0`, and the same for 304 and HEAD; NCSA Common Log Format writes `-` where no body bytes went (Apache's `%b`). Fix: `-` for size 0, or say so.

### Clarity

3. `pgrep -f ernest_httpd.erc` finds every server on the machine: examples/README.md:27, README.md:149. Line 31 invites a second copy on other ports; `kill -TERM $(pgrep -f ernest_httpd.erc)` ends all. Fix: say pgrep finds each server; stop one by `$!`, a node's `ernest.pid`, or `pgrep -f 'ernest_httpd.erc examples/site/config.json'`.
4. The program has two names: the README says ernest_httpd; the pages' footers (index.html, about.html, guide/index.html, 404.html) and the first paragraphs of index.html and about.html say ernest-httpd; client.js and shell.js:41 say "design §14 of ernest-httpd". Fix: ernest_httpd for the program, ernest-httpd only for the repository.
5. The Makefile's head, where README.md:87 sends the reader, is the template's text: line 15 says `make run` runs "after the targets RUN_NEEDS names, none by default", where the default fetches xterm.js and makes the log directory; it lists `make examples`, which says "no program under examples/: nothing to build"; it describes a library's `make release` and `make install`. Fix: this program's `make run` default; drop or mark the library lines.
6. An installation has no module pages and no man pages: README.md:76-79 sends the reader to "build/doc/ernest_httpd/smoke.md after make doc"; `make install` installs neither. Fix: install them, or point only at design §13.
7. "unavailable" has two causes, one documented: the page says it when a cap turns a visitor away and when `shell.command` cannot start; examples/README.md:19 names the caps alone. `PATH=/usr/bin:/bin ERN=... bin/ernest_httpd <copy>.json`: *unavailable*, and stderr `cannot start ern: not found`. Fix: say so.
8. `make release` in an unpacked archive refuses with `make test`'s words: "make test runs in a checkout of the repository; this directory has no tools/", then make's errors. Fix: refuse in its own words.
9. `ern unpack`'s remedy names `lib/`, which a fresh clone lacks; `curl -o lib/...` fails "(23) client returned ERROR on write". The quick start has `mkdir -p lib`, so only one who follows the message alone meets it. Ernest's text.
10. Make's line quoted loosely: examples/README.md:27 "make then writes its own `Terminated`", where make writes `make: *** [Makefile:262: run] Terminated`.

Wanted and not found: a `--version` (`ernest_httpd --version` answers usage, status 2; the version is in PREFIX/lib/ernest_httpd/VERSION); a sample systemd unit with `KillMode=mixed` and a worked `TimeoutStopSec`.

Not verified: the older-`ern` messages of README.md:61, podman, `a listener ended:`, a fault that closes with 1011, `setcap`, the journal. A renewal was served 116 to 121 s after the write, polled every 5 s.

### Read twice

README.md:

- 12 "a listener the connections of its socket, a connection its socket, a session one visitor's program and its deadline."
- 43 "`Flush` is the program's end, asking that every entry sent before it be written."
- 55 "…whose shell page runs your own `ern shell`, fetching xterm.js, the page's terminal, from registry.npmjs.org by `curl` on its first run." (who fetches?)
- 61 "An older `ern` of 0.13 or later stops `make` with a line that names both releases."
- 63 "A test or the example's shell that runs `ern` by its name then runs that one, if the file is called `ern`. For a file of another name, make a link called `ern` to it, and name that link with `ERN=`."
- 74-79 the `make smoke` comment, also the Makefile's head 18-21
- 97 "An installed program runs under the `ern` that built it, and once that `ern` changes, `make install` from the program's archive builds it again."
- 99 "…on the host and the configuration's path that `make smoke` takes, a relative path read from where you stand:"
- 109 "…is its reference, each member as the file spells it with its rule."
- 109 "The launcher run on it otherwise needs both done first."
- 109 "It needs `ern` on `PATH` too, which the shell's command names, since the launcher's `ERN=` names its own `ern` alone."
- 111 "…one larger than 64 KiB a piece at a time from the file opened for its first piece."
- 113 "…and every 404 answers 500 while the server cannot read it."
- 113 "…by its extension, in its case as written, §5's *The table*, which `content-types` extends."
- 140 "a fault's line with its trace beneath it, as where a session closes with 1011;"
- 141 "run as a node, the node's own `listening on` and its address at the start, with no kind after it."
- 151 "…give the stop `shell.hangup` and `timeouts.write`. Add a close's wait beyond them for a shell's client that does not read its close, as Ernest's E.18 says."
- 153 "The host looks at the two files every 2 minutes, and reads one changed since its last look at the next handshake."
- 155 "A file is compressed a rotation after its rename, logrotate's `delaycompress`, so that an append that opened it as it was renamed is kept."

examples/README.md:

- 15 "The page writes its sentence on a session's life from the server's limits, which the client gives it."
- 19 "A session counts toward the four until it ends, at Stop, at its program's exit or at its deadline, a closed tab ending none, and a start counts for the hour however its session ends."
- 31 "A copy of the configuration on other ports is served once a first `make run` has fetched xterm.js and made the log's directory. The copy changes `shell.origins` with its ports."
- 31 "The shell's cookie, `__Host-shell`, is `Secure`, which a browser keeps from `localhost` over plain HTTP as from a site over TLS."
- 47 "What a browser does not show, a request each, with what it answers; the headers every response carries, `Date` and the configuration's two, are left out of the comments."

Module pages:

- smoke.md:16-19 "from the origin a page of the site sends: `https://` and the canonical host's host, as `Config.host` reads it, in ASCII lower case and an IPv6 address in its brackets, with `:` and the port where it is not 443."
- smoke.md:33 "The rules of the file system's are not checked, since the files they name are the machine's."
- config.md:138-142 "…the value refused as JSON writes it, None for a field absent or of no field, which no value breaks."
- sessions.md, "A session calls the sessions as its end begins": "…and an attach under its cookie meanwhile waits, held in order with any other under that cookie, until it has ended, and is then taken as any attach is, so that a visitor's restart starts its session in the place of the one ending and never meets most-at-once or per-address…"
- session.md "The reader ends first where its read answers `Left(Closed)`, Ernest's process that holds the program having ended before the program, and where its read faults…"

### Ernest's

E1. `ern run`'s refusal turns an absolute path relative, and its remedy is hard to parse: `cd /tmp && ern run /tmp/claude-1000/.../clone/build/ernest_httpd/smoke.erc a b` answers "ern run: no module Http, which ErnestHttpd.Config uses, on the load path; started outside any package, ern run read no package, and --package-dir claude-1000/-home-…/clone reads the one claude-1000/-home-…/clone/build/ernest_httpd/smoke.erc stands in". The absolute path comes back relative to /tmp; run from / or $HOME it prints absolute. "--package-dir X reads the one Y stands in" took two reads. Ask: paths as given; "pass --package-dir X, the package Y stands in".
E2. `ern unpack`'s remedy names a directory that may not exist: "http 0.2.0 is not under lib; download <url> to lib/http-0.2.0.tar.gz" in a checkout with no lib/; `curl -o` then fails "(23)". Ask: create lib/, or say `mkdir -p lib`.

Ernest's deployment guide (§1, §2.1, §5) and `ern config`, `ern reload`, `ern stop`, `ern shell --attach` were enough to run the server as a node with no guessing.

## C, the code reader

The production code in the diff is sound: `Optional` renamed `Option`, and five matches became `Option.forEach` or `Either.forEach` with the same meaning. One test passes with a design rule broken; everything else is clarity. Nothing left running; clone clean.

### Defect

1. `listener.ern:668`, `endsWithItsAcceptor`: the test passes with design §7's close removed. §7: "An acceptor that ends before the stop ends the listener, which closes the socket and returns." The test checks that the listener ends, returns and says nothing; never the socket. Shown: listener.ern:128 `| AcceptorEnded(_) -> Tcp.closeListener(listening.socket)` changed to answer `Unit`; `ern test build/ernest_httpd/listener.erc` gave 10 cases, 0 failed. Fix (verified): add `Tcp.port(socket)` to the result tuple and expect `Left(Io.Closed)`; passes as is, fails with the close removed (`got ... Right(34493)`).

### Clarity

2. Stale citations of `G.11`: since Ernest 0.13.0 Appendix G.11 reads "Unused"; `Http` is the package `http`. `static.ern:401`, `:972`, `:1033` ("the characters G.11 names"), `hosts.ern:148` ("A target is visible ASCII (G.11)"), `:538`; design §5 lines 139 and 141 too. Fix: cite the http package's design, §6 (target, filePath) and §5 (visible ASCII).
3. `smoke.ern:1049`, `ranSmoke`: keeps the spawn, indexed `receive` and `after 60000` collection, with `type Ran` at :996, the pattern `ernest_httpd.ern`'s `ran` replaced with `Process.runEach`. Shown: rewritten over `Process.runEach`, `Left(reason)` to `Left(Io.Other(Io.show(reason)))`; 11 lines and `type Ran` gone, smoke's 8 cases pass. Fix: that rewrite.
4. Clean-up kills at the end of test cases redundant since 0.14's `ern test` kills every process a case started: `shell.ern` 17 kills in 10 cases (1354, 1423-4, 1481-2, 1513-4, 1534-5, 1632-3, 1678, 1762-3, 1812-3, 1847); `session.ern` 6 (915, 970, 1072-3, 1251, 1513), and 1512's comment "a session that reads on is ended here, the test having failed" no longer holds; `client.ern:530` kills the acceptor, which `Tcp.closeListener` already ends. Shown: shell.ern's 17 removed, its 20 cases pass. Fix: remove them.
5. Nineteen sites use the program's own form for bytes as text, `Option.withDefault(String.fromUtf8(bytes), "?")` (16) or `, "")` (3), each a line of this diff. `String.fromUtf8Lossy(bytes)`, since 0.10.0, is that job and shows the valid part instead of "?". Fix: use it.
6. `examples/README.md`: line 17 "It serves the host `localhost`" now follows "The redirect one, on 8081, …", so "It" reads as the redirect listener; fix "The configuration serves …". Line 31 "The copy changes `shell.origins` with its ports" states as fact what is an instruction; fix "The copy must change …".
7. `session.ern:862`, `:878`, `readerInARead`, `readerReads`: comments say the reader is calling and the writer waiting for its next Write; the checks count one helper calling and one receiving, either way round, `withHelpers` ordering helpers by `Process.live()`. Fix: word the comments as what is checked.
8. `listener.ern:418`, `capsConnections`: a fixed 300 ms read stands for "accepts none". Could wait with `Test.reaches` until the listener and its acceptor are Receiving with empty mailboxes; an acceptor not in `Tcp.accept` asks for none. Shown: the current test catches a broken cap (`<=` in `asked` fails it).
9. Names (low): `listener.ern:340`'s new `requested(socket, target, headers)` writes a GET, `smoke.ern:507`'s `requested(target, headers)` only builds one; `withHelpers` (session.ern:835) does not name its value, `sessionAndHelpers` would; `smoke.ern` binds the decoder `WebSocket.decode` answers as `rest`, at :449 in the changed `outputUntil` and at :352.
10. `.github/ISSUE_TEMPLATE/defect.yml:9`: the `ern` placeholder rose to 0.14.0, the program's stays `0.1.0`; the program is at 0.4.0.
11. "ernest-httpd" where the program is meant: design §1 and the README say `ernest_httpd`, the example pages "served by ernest-httpd": `index.html:21`, `about.html:21`, the footers of 4 pages. `shell.js:2` and `client.ern:102` cite "design §14 of ernest-httpd", which names the repository and can stand.

### Ernest's

12. `Test.reaches` watches only the processes listed at the call: `session.ern:1536`'s `helpersSpawned` writes a check that ignores its statuses, `fn(_) = … Process.live()`, then a second wait builds the list. At 7 other sites the list is a snapshot; a helper not yet spawned fails the wait only after 5000 ms. Ask: a form that waits for a process to appear, or the page saying how to.
13. The "idle" check (Receiving, `queued = 0`) written three times: `session.isIdle`, `sessions.taken` (:725), `shell.settled` (:1684). The Test page names this use first: "until a server waits in a receive, or until the server's mailbox is empty". Ask: a `Test` wait for an idle process, or `Process.isIdle(status)`.
14. Two opaque sentences: the Test page's "Nor does it run again where the host held the process before the run and holds it after"; CHANGES 0.14.0's "A connection a listener's accept takes as a kill, a fault or its owner's death ends the listener closed", read twice, where E.18's own sentence is clear.
15. Minor: `Process.runEach` answers `List(Either(Reason, b))`; where `b` is `Either(Io.Error, _)` each site flattens by hand: 1 site now, 2 with item 3.

No `foreign fn` in `src/`; the toolchain refused nothing.

### Read and ran

Read: the diff v0.4.0..6e91761 over src, examples, package.conf, .gitignore, .github and docs/design.md; design §7, §12, §13; Ernest's CHANGES 0.14.0; man pages Test (reaches, ends, capture), Process (run, runEach, Activity), Option.forEach, Either.forEach, String's UTF-8 functions; report E.18, §6.5, the style guide; lib/http CHANGES 0.2.0 and its design §3, §5, §6, §8, §9. Beyond the diff: listener.ern serve, accepting, accepted, waiting, asked and the tests through retriesAtTheLimit; session.ern serve, reader, writer, test helpers and waiting tests; sessions.ern head through stopped and the tests startsWithinTheCap, capsStarts, startsAnew, stopsAWaitingAttach; shell.ern standingIn and the resize tests; client.ern's browser harness; connection.ern serve, nextRequest, head, tlsConnected; smoke.ern main, configured, get, upgrade, readOutput, outputUntil, closeCode, ranSmoke; ernest_httpd.ern waiting through servesAndEnds; examples/README.md, the site's config.json and shell.js, both issue templates.

Ran, one at a time: baseline make test passed, 216 + 55 cases, 42 s; lib/http-0.2.0.tar.gz matches package.conf's sha256; make install into a scratch prefix and the installed smoke test from another directory with a relative config.json refused with status 2 as written (§13's new sentence holds); the server ended by TERM writes the two subscriber lines the examples README quotes; the break experiments of 1, 3, 4 and 8.

## K's round

K read what `2bac6aa` changed since `6e91761`: the README, the example's README and site, the Makefile, `CHANGES.md`'s 0.5.0 lines, and the module pages of `access_log`, `config`, `session`, `sessions` and `smoke`. It ran the README's steps on a fresh clone, `make test`, older `ern` releases, `make run`, the launcher on four copies of the configuration, the shell page in Chromium, `make install`, the installed smoke run, `make smoke` against localhost and a node. Every claim it tried held, among them:

- the page's missing-terminal status;
- `-` for a 301, a 304, a `HEAD`'s 200, 404 and 304, and a 101, and the byte count of a 405, 421, 426 and 403;
- `pgrep` finding two servers, `$!` the server's process;
- *unavailable* and `cannot start ern: not found` with no `ern` on `PATH`;
- the two end lines and make's `Terminated` line;
- a large file written in place, shrunk and renamed over;
- an unreadable `404.html` answered 500, `.HTML` served as `application/octet-stream`;
- `Invalid`'s `None` for an absent field and for a member of no field.

### Defect

1. README.md:61: an `ern 0.13.0` writes two lines naming both releases, the second `ern build: package.conf: http 0.2.0 is written for ern from 0.14.0, and this is ern 0.13.0`. Fix: "lines that name both releases, the first such as".

### Clarity

2. examples/README.md:33: "A browser keeps it from `localhost`" reads as withholding it. Fix: "stores it".
3. session.md: "Its read faults where Ernest's helper `ern_exec` fails" reads as the only case. Fix: "as where".
4. session.md: "As its end begins it calls the sessions" follows the writer's sentence, so "it" reads as the writer. Fix: "As the session's end begins".
5. examples/README.md:29: "The run then writes" now follows the `pgrep` sentence. Fix: `pgrep` first.
6. README.md:155: splitting the `delaycompress` sentence lost its reason, and an append writes lines, not a line. Fix: "so that an append … keeps its lines".
7. README.md:111: "each piece from the file as it was opened for the first" reads as a snapshot of its content. Fix: "read through the open made for the first piece".
8. smoke.md, `main`: "Where the port is not 443" can read as the canonical host's own port. Fix: the first `tls` listener's port.
9. README.md:97: "An installed program runs under the `ern` that built it" reads as a fact; another `ern` refuses it, `compiled by another build of ern`. Fix: "must run under".
10. CHANGES.md:11: the size's `-` changes what a script that reads the log sees, so it belongs among the changes for an operator moving from 0.4.0.

### Read twice

- README.md:61: "Releases 0.11 and 0.12 stop it at the same step", after a quoted `ern build:` line.
- README.md:109: "installed with this README under the prefix's share/doc, which lists each member", "which" reading as share/doc.
- README.md:140: "written for one where a session closes with 1011".
- examples/README.md:33, as item 2.
- CHANGES.md:11 and 12: two "where"s in two senses each, and "as the example's README says" seeming to vouch for *connecting* for ever.
- config.md, `Error`: "where the member is no field".
- session.md: "faults that way", and "what `setsid` starts among it".
- smoke.md, as item 8.

### Ernest's

- `ern run` on a compiled form of another build says only `compiled by another build of ern`, naming neither build and no remedy, where the manifest's refusal names both releases.

## K's second round

K read what `3d05276` changed since `2bac6aa`, the note whole and the pages of `config`, `session` and `smoke`, on a fresh clone. It ran `make`, `make run`, `make install`, `make release`, `make test`, older `ern` releases, the installed smoke test against a TLS site of its own, the shell page in Chromium, and a program that depends on the package. Every claim it tried held but one.

1. A session whose `ern_exec` is killed while no read is under way stays counted until its deadline, and its end then faults at `Os.closeInput`, with no close code. *A known issue: only a killed or crashed helper meets it.*
2. CHANGES.md: "and the documents root's" reads as the documents' root. *Fixed.*
3. CHANGES.md: the installed smoke command lacks its arguments. *Fixed.*
4. README.md:140: "as when a session closes with 1011" reads as every 1011. *Fixed.*
5. session.md: "Ernest's process that holds the program" names nothing a reader can tie to a case. *Fixed: the program's process killed.*
6. CHANGES.md: a 0.4.0 checkout first meets `ern unpack`'s line on `lib/http` holding 0.1.0. *Fixed.*
7. CHANGES.md: the list of functions that take `Option` reads as whole. *Fixed: "wherever", three named.*
8. examples/README.md:29: `pgrep -f` also matches a script whose own command line holds the pattern. *Dropped: at a prompt it finds the servers alone, and a script has `$!`, which README.md:149 names.*
9. How a program of one's own names ernest_httpd in its `package.conf`. *Dropped: the README's user runs the server; calling its modules is not a use it invites.*
10. Read twice: README.md:61, 111 and 140; CHANGES.md's operator's `ern`, smoke command and `sudo` sentence; session.md's process that holds the program and its `Ending`; config.md's "no value breaks the rule"; smoke.md's lower case. *Fixed.*
11. Ernest's, tentative: a fault's line names the process by its spawn site, `ErnestHttpd.Sessions.admitted:173`. *Dropped: the trace beneath it names the session's function, and a site is what Ernest gives every process.*
