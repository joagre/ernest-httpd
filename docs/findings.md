# Findings

The release review's findings, read at `f488ca0` on 2026-11-30 as `docs/release.md` has them, by K, the cold reader, and C, the code reader, with `ern 0.12.0`. C read the full review's area, wider than the step gave it then; C9's launcher and C13 fall outside the area the template's `v0.12.4` gives it. Each line stands until a commit does it, drops it or plans it, which the commit messages say, and the file goes when every line is decided. Each reader's list stands below the lines.

## The lines

The review's own lines are each done, dropped or planned, as the log's entries of 2026-11-30 say.

The round's R5, R9, R10 and R13 are done, as the log's *The round's sentences* says.

### K, the second round at `8158bea`

- **S2.** The README's stop writes a response "whole where it is no larger": a response a connection has handed to Ernest's runtime and that the kernel has not taken dies with the node, 4424 of 65536 bytes under a 4096-byte send buffer.
- **S3.** The README's stop budget, `timeouts.write` and `timeouts.file` together, misses a close's wait after a write that times out, E.18's 5 seconds after a client's last take and up to 3 minutes: 10.59 s against 7.
- **S6.** `pathLine` leaves U+061C, the Arabic letter mark, unescaped, and its page and §5 say "as `ern` writes a path in a refusal", where `ern` escapes control characters alone.
- **SE1 to SE3.** Ernest's: `Tcp.write`'s "the host" reads as the operating system; `ern` writes a path's bidirectional controls raw in a refusal; the Os page's "the program's process" reads as the operating system's, and a kill of `ern_exec` is called a fault of the installation.

## The readers' lists

## K, the cold reader, at f488ca0 (2026-11-30, 01:02 to 01:32, Fable 5.2 high)

Scripts and logs: scratchpad/K-scratch (runner.py, ptyrun.py, cdp.py, stall.py, w2/slow.json for 1 to 3). Every process stopped by number; clone unchanged.

What held:

- make (5 s), make test (35 s, 202 and 42 cases).
- without chromium a clear line naming the package. make run fetched xterm.js.
- every curl line of examples/README.md answered as its comment says. The shell page in headless Chromium: `1 + 2` answers `3 : Int`.
- a reload returns to the session.
- Stop, Restart and "taken over by another tab".
- the warning at 120 s, Extend took it down, expiry 180 s after Extend.
- the 11th start in the hour and the 5th session at once say unavailable.
- the session's variables PATH and HOME alone. Ctrl-C ends make run at once.
- kill -TERM writes the two lines examples/README quotes. Under a service manager: TERM ends in order, by signal 15.
- a session whose program ignores hangup took shell.hangup (3.0 s of 3000 ms) and was killed.
- a hangup without --config-dir ends it in order, by signal 1.
- with --config-dir, ern reload and kill -HUP give `ernest.conf was read again` and it serves on.
- ern stop ends it in order.
- the access log renamed mid-run is begun anew, the old file whole.
- ports 81 and 443 refused `127.0.0.1:81: Io.Denied: a port below 1024 needs CAP_NET_BIND_SERVICE`, status 1. About 30 broken configurations each refused as §4 writes, status 1.
- a tls listener built from §4's row alone served first try. Launcher refusals status 2, 127 for no ern.
- make install by path and by a link.
- make uninstall leaves the prefix empty.
- the unpacked archive runs without a build.

### Defects

1. The stop cuts a response in flight. README.md:104, "ends its sessions, then its listeners … Give the stop `timeouts.write` and `timeouts.file` together"; the Listener page "lets each that serves one write its response and then ends it"; the Connection page "the program's end ends an idle connection and not one serving a request". Shown: a 60 MB file, timeouts.write 5000, `curl --limit-rate 2M -o /dev/null http://localhost:18186/big.bin`, kill -TERM 2 s later: the server ended by signal 15 within 0.5 s, curl got 13491867 of 60000000 bytes and exited 18, the access log already held `"GET /big.bin HTTP/1.1" 200 60000000`.

   Any response larger than the kernel's socket buffer to a client still reading is truncated at every restart. Likely cause, from E.18 (library.md:741): Tcp.write answers once the host has taken the bytes. Fix: at the stop, close such a connection in order within timeouts.write, or narrow the promise to "a response its client has not taken is cut".

2. A stalled response holds about twice its file in memory, and nothing the user reads says a file is held whole. README's opening list ("no ranges, no compression") and §4's timeouts.write row, "a write". Shown: five connections sending `GET /big.bin` (60 MB) and reading nothing: RSS 107 MB to 693 MB. With idle 20000 and write 3000 one such client was held 27 s, about idle plus twice write; the example's 60 s and 30 s make about two minutes. connections-per-address 32 lets one address hold about 64 times the largest file. A steady slow reader is never bounded by timeouts.write (a 28.6 s download completed with write 5000), as E.18 says, but §4's "a write" does not. Fix: write the body in pieces, or state the bound and what timeouts.write does and does not limit.

3. The access log records a response as written before the client has it. README.md:43, "an `Entry` for each response it has written"; the AccessLog page, "the time it was written … the size of its body". The line `200 60000000` is stamped with the request's second for a 28 s download, for one the stop cut at 13.5 MB, and for a non-reading client that got 127104 bytes. Fix: say the entry is made when the host has taken the response, or log after the close.

4. `a shell started, 1 running` is written for a shell that did not start. The launcher run with ERN= and no ern on PATH, the shell page opened: stderr has `a shell started, 1 running`, then `cannot start ern: Io.NotFound`; the page says unavailable, which is right. Fix: write the started line after the program has started.

### Clarity

5. The server's process is hard to find. examples/README.md:19 "`kill -TERM` of its process", README.md:104 "Send the signal to the server alone". The process is beam.smp, `pgrep ernest_httpd` finds nothing, a run without --config-dir has no pid file; found by `ss -ltnp`. Fix: one sentence on how to find it.
6. --config-dir is left to Ernest's guide. README.md:92 does not say the directory is made first by `ern config --config-dir dir --listen …`, nor what a web server gains as a node; read Running Ernest §1.1. Fix: one sentence each.
7. Two `listening on` lines of one form. As a node, stderr `listening on 127.0.0.1:33129` (the node's peer listener), stdout `listening on 127.0.0.1:18180` (HTTP); in one journal they cannot be told apart. Fix: the server's line names its kind, or the README says so.
8. What the server writes on stderr is listed nowhere K was allowed to read: `a shell started, N running`, `a shell was turned away by shell.starts, 10 started from its address`, `a shell was turned away by shell.most-at-once, 4 running`, `cannot start ern: Io.NotFound`. Fix: a short list under Running, like Running Ernest §7.
9. Operator messages show Ernest constructors: `127.0.0.1:8080: Io.Other("address already in use")`, `nonexistent.json: cannot read the file: Io.NotFound`, `127.0.0.1:18183: Io.Other("tls/bad.pem: no certificate")`; the listen lines do not say what failed. Fix: `cannot listen on 127.0.0.1:8080: address already in use`.
10. README.md:94 is one sentence of five facts. "its access log's directory … made first, as `make run` makes it" understood only after the unpacked archive answered `access-log must stand in a directory that exists`; after mkdir the shell page loads with xterm/xterm.js 404 and no word. Fix: split it, and give `mkdir -p build/examples/site` and `make xterm`.
11. README.md:61, "A file not called `ern` is not reached this way", read three times; `ERN=…/ern2 make` builds. Fix: say the build uses such a file, and what names ern by name does not find it.
12. The launcher takes ERN= and the README's Running does not say so; `ernest_httpd: cannot run ern` names no remedy. Fix: one sentence.
13. No tls listener and no configuration without a shell is shown anywhere; TLS is the README's first claim. Fix: a three-line listener in examples/README.md.
14. examples/README.md:23 is one sentence of about 110 words; every claim held. Fix: three sentences.
15. make release in an unpacked archive fails `make test runs in a checkout of the repository; this directory has no tools/`; README.md:74 does not say "in a checkout". Fix: add those words.

### Ernest's

16. Tcp.write takes a write whole and holds it (E.18, library.md:741): a server cannot bound memory per connection, or know a response reached the kernel, without cutting the body itself; defects 1 to 3 follow. "it holds the next write back while it holds, past the kernel's buffer for the socket, 8 KB or more of earlier writes" took three readings.
17. No function writes an Io.Error in words; the guide and tour use Io.show(error) in messages, so an operator reads `Io.Other("…")`.
18. A running program is beam.smp to ps, and a run that is no node has no pid file; the root of 5.
19. `ern run: nodir: no such file or directory, which --config-dir names` does not name ern config, which makes the directory.
20. With stderr a file, the node's lines carry a time and the program's own do not; as the deployment guide says, but an operator cannot date a shell's start.

### Not run

make smoke against a site (deployed off limits; a local one needs a certificate the bundle verifies; its refusals as the Smoke page says). README.md:59's refusals by an older ern. The rebuild by make install once ern changes. setcap, AmbientCapabilities, a systemd unit, KillMode=mixed (no root, no systemd). The podman wrapper. A silent peer at a node's end, and logrotate itself.

## C, the code reader, at f488ca0 (2026-11-30, 01:01 to 01:19, Opus 5.5 xhigh)

Clone: scratchpad/review-C (clean). Probes: scratchpad/review-C-scratch. make test passes: 202 cases, 42 tools cases, dependent's build, documents' check; 39 s. No foreign fn. No serious defect found; every defect is a corner of configuration input.

Note: C's area was the full review's (src/, examples/, tools/, Makefile, launcher, package.conf, .gitignore, .github/), wider than release.md's `src/` (the template's issue 16). Findings outside src/: C9 (launcher comment), C11 (Makefile), C13 (template code).

### Defects

C1. A configuration that is not UTF-8 is refused with the whole file on stderr as decimal bytes. config.ern:114, `Either.fromOptional(String.fromUtf8(bytes), Unreadable(Io.NotUtf8(bytes)))`, written by `reason` with `Io.show`; same in smoke.ern:142. `bin/ernest_httpd build/ernest_httpd.erc`: status 1, 549,528 bytes on stderr for a 124,536-byte file, `build/ernest_httpd.erc: cannot read the file: Io.NotUtf8(<<70, 79, 82, 49, 0, 1, ...>>)`. Met by anyone passing the wrong file (tarball, DER key, UTF-16 save). Design §4 prescribes the wording ("`Io.NotUtf8` among them", "as `Io.show` writes it"), so the design changes first. Principle 1. Fix: §4 and `reason` write NotUtf8 as `cannot read the file: it is not UTF-8`, no bytes.

C2. `"access-log": ""` passes both its rules and the server runs with no log. config.ern:516, `Optional.withDefault(Path.parent(config.accessLog), Path("."))`: `Path.parent(Path(""))` is None, "." passes `stand in a directory that exists`; stat of "" answers NotFound, so `name no directory` passes. Probe: Config.read accepts it; served on 127.0.0.1:18180/18181, two requests, stderr one `: Io.NotFound` per append, no log. Against CLAUDE.md, input never accepted silently. Fix: §4 `access-log` gains `not be empty`, checked first (design change, user's call).

C3. `"command": [""]` accepted, every attach then fails. config.ern's `shell.command` rule `not be empty` checks the array, not its first word. Probe: `Os.startTerminal(Os.command("", []), size)` answers `Left(Io.NotFound)`; each attach prints `cannot start : Io.NotFound` and ends 4003. Fix: §4, the first word `not be empty`.

C4. Header names that differ only in ASCII case are both accepted and both written on every response. `{"X-Content-Type-Options": "nosniff", "x-content-type-options": "sniff"}` reads into a list holding both; JSON's RepeatedMember catches exact repeats only. §4 compares the server's own names in ASCII case, silent on two of the configuration's own. Fix: §4 `headers` names `be no other header's name, compared in ASCII case`.

### Clarity

C5. The terminal read's deadline serves nothing and hides a hot loop. session.ern:208, `send(session, Answered(Os.read(program, idle)))`, as §12 says ("`Os.read` within `timeouts.idle`"). A `Left(Timeout)` only sends the next Read: each idle session wakes its reader every idle deadline (15 s deployed). Latent: a `Left(Closed)` bounces Read and Answered at full speed (session.ern:317-318, `hungUp` 535-537); needs the program's process killed from outside. Taste: no busy loop; principle 5. Fix: `Os.readForever(program)`, a dead program faulting the reader (1011); §12 drops "within `timeouts.idle`".

C6. The same work written twice or more; one owner each.
- `isControl`: config.ern:647 and static.ern:306, identical.
- First code point test: `beginsWith(text, char)` config.ern:641 and `beginsWithDot` static.ern:313.
- `lists` (a header lists a token): connection.ern:341 and shell.ern:181.
- `header(name, value)`, alias of `Http.Header`, four times: static.ern:404, hosts.ern:312, shell.ern:216, connection.ern:356.
- Byte escape `"\\x" <> String.padStart(Int.toStringBase(byte, 16), 2, "0")`: static.ern:255 and access_log.ern:177; config.ern:192 the same digits.
- Test certificate and key, 24 identical lines: ernest_httpd.ern:242-270 and connection.ern:478-506.
- `Smoke.parsed` (smoke.ern:140-144) repeats Config.read's read-and-decode (config.ern:113-114).

C7. `Hosts.named` reads every configured host again on every request. hosts.ern:89-104, `Config.host(configured)`. Fix: hold the hosts in the configuration, read once.

C8. `civilTime` takes the month by arithmetic on a packed string. access_log.ern:143, `String.slice("JanFebMar...", 3 * civil.month - 3, 3 * civil.month)`. Fix: index a list of twelve names.

C9. (outside src/) The launcher's comment says "an empty directory" where the code tests an empty argument. bin/ernest_httpd:12-13; code `[ -z "$2" ]`, so an existing empty directory passes to ern. §13's "one with none or with an empty one" reads the same. Fix: "an empty argument".

C10. `told` in the session does not say its work. session.ern:449, `fn told(state, message)`, no comment, sends to the attached shell, shares its name with type `Told`. Fix: `tellAttached`, commented.

C11. (outside src/) `make smoke` does not quote its arguments. Makefile:260, `smoke.erc $(HOST) $(CONFIG)`; a CONFIG with a space reaches Smoke as two words, refused with the usage. Fix: quote both.

C12. The remote address is asked twice per connection: listener.ern `admitted` calls `Tcp.remote`, the connection again. Fix: pass the endpoint along. Small.

C13. (outside src/) Template code no section states here: the `deploy/` entry in DOCS (Makefile:107-119), the `erl/` and `ebin/` branches (launcher 41-42, Makefile RUN_LIBS), `copyTops` in tools/docs.ern. The template's.

### A test that would pass with what it tests broken

C14. Client's check that the text "defines nothing on window" would pass a text that does. client.ern:290-297, `String.contains(text, "window")`; `globalThis.start = start` or `self.x = 1` passes, and the browser test does not look at globals. Fix: the page reports the keys of `globalThis` before and after the import, as a scenario line.

### Ernest's

C15. Char has `isAsciiDigit` and `toAsciiLower`, no ASCII letter predicate. 2 sites: config.ern:349 `Char.isAlpha(char) && Char.toCodePoint(char) < 128`, tools/docs.ern `isFindingName`. Principle 1. Ask: `Char.isAsciiLetter`. Line 67, Ernest's issue 7, planned.

C16. An empty path is answered two ways: `Fs.stat` and `Fs.append` answer `Path("")` NotFound (C2); E.23 answers an empty workingDirectory `Left(Invalid)`; E.17 says only U+0000 gives Invalid, silent on "". Principles 2, 1. Ask: E.17 states an empty path answers Invalid.

C17. A file's text has no library read: 3 sites (config.ern:113-114, smoke.ern:140-144, docs.ern readText/textOf) read bytes, decode, pick an error; `Io.NotUtf8(bytes)` carries the whole file and `Io.show` prints it unbounded (C1). E.17 means NotUtf8 for names and link targets. Observation, no ask.

C18. Hex digit case and width repeat: `Int.toStringBase` upper case, no width; `Bytes.toHex` lower. Pads at 3 sites, lowers at 1 (remote.ern:48). No ask.

C19. First code point through `String.toList`, 2 sites (config.ern:641, static.ern:313). The report states it (library.md:387). No ask.

Nothing opaque or refused in the toolchain.

### Checked and sound

session.ern, sessions.ern, smoke.ern, client.ern, the launcher and the Makefile's own targets keep §12, §13, §14. The listener returning at AcceptorEnded is §2's and §7's. A FIFO as 404.html answers a plain 404 in 7 ms (Fs.read refuses a non-regular file). Session's deadline, brake and key-limit tests tell broken from working.

### Not run

Smoke over TLS with a CA-signed certificate; the deployed site; make release, make install, make xterm; podman. Servers started stopped by PID (207481, 213661); first run backgrounded by mistake, found by port and stopped by PID. Ports 18180-18182. PID 213403, not from its clone, briefly listened on 18180, 18181, 18183 and ended on its own.

## K, the round, at 05debc9 (2026-11-30, Fable 5.2 high)

Over what the review's fixes wrote since `f488ca0`: the READMEs' changed passages and the module pages' changed doc blocks. Numbered as K numbered them, R1 to R13.

### Defects

1. A later piece that cannot be read cuts the download and leaves no trace. README.md:110; Connection page's second paragraph. 20 MB file, curl --limit-rate 300k, then rm / chmod 000 / truncate -s 100000 one second in: curl exit 18, 12987648 bytes missing; stderr and access log empty. Fix: write path and error on stderr when a later piece's read fails, or say it is cut in silence.
2. `a shell started, 1 running` is written for a shell whose program never started. README.md:111-112. shell.command naming no program: stderr `a shell started, 1 running` then `cannot start /no/such/program: Io.NotFound`. Fix: write the line once started, or README says it marks a session admitted.

### Clarity

3. README.md:95 `--listen host:port` reads as the site's address. Fix: "the node's own address for its peers and an operator's shell, not one of the site's".
4. README.md:121 the stop's sentence reads as every download cut at 64 KiB. Fix: "written through its first 64 KiB where it has not passed them, and is cut where it stands".
5. Connection page: write deadline reads as bounding the whole response (it bounds each piece). Fix: "each piece written within the write deadline and read within the file deadline".
6. README.md:114 "The node's own lines" are also a plain run's (the end's two lines at every stop, stamped in a file); and a node writes `listening on 127.0.0.1:18440` on stderr, like ours without the kind.
7. README.md:112 `cannot start ern: ` is the example's program; the line names shell.command's first word. Fix: "`cannot start `, the command's program, `: ` and the error".
8. README.md:93 `cannot run ern` only without ERN (with it: `ernest_httpd: cannot run /no/such/ern`); What it writes lists none of the launcher's lines (`--config-dir takes a directory` status 2, `not built: make -C ...` status 1).
9. README.md:43 and AccessLog page: "the socket's host" opaque (README's "host" is HTTP's). Fix: "the operating system".
10. Session page: 4004 at program's exit vs 1011 where the program's process ends read as one event; Os.readForever line unwrapped at 87 columns.
11. examples/README.md:27-35: the tls object's place (one of `listeners`) unstated; no link to the design.
12. README.md:10 "It serves the client as well" — without shell, /shell/client.js is 404. Fix: "With a `shell` it serves the client as well".
13. Config page, reason: `it is not UTF-8` reads as a form of its own; it stands in the error's place.

### Ernest's

- TLS failure text raw (`Io.Other("TLS client: In state wait_cert_cr at ssl_handshake.erl:2314 ...")`) — line 45, Ernest's 285, already carried.
- Met again, filed: constructors as errors (24), --config-dir refusal (26), stamped lines (27), beam.smp (25).

### Checked sound

Listener lines; failed listens; usage and refusals; new config rules; stderr lines (cannot accept, 500 path lines, turned-away lines); tls listener (key mode 0600/0400 taken, 0644/0640 refused); no shell 404s; node (ern config, pid, reload, stop); process (beam.smp, pgrep -f); make run and stop; copied config 403; ERN wrapper; make smoke args; make release / install; pieces at 65536/65537, HEAD, 304, 1.0, keep-alive; 200000-byte 404.html whole; module pages.

### Not run

Browser; operator's shell; `a listener ended`; a response caught before its first piece at the stop; Ctrl-C; make smoke against ernest-lang.org; make run on the example's own ports; systemd, setcap, logrotate.

### Left in the clone

round-K/build/ holds ernest_httpd-0.2.0.tar.gz and checksum from make release; round-K-scratch holds K's configurations, site, ws.py, a prefix, unpacked archive.

## K, the second round, at 8158bea (2026-11-30, Fable 5.2 high)

Over what the round's fixes wrote since `05debc9`, numbered as K numbered them, S1 to S8 and SE1 to SE3; the session's digest of K's list.

Defects
1. README:43 + AccessLog page: "once the operating system has taken its last bytes" is wrong: the entry is sent once Ernest's runtime has taken them (Tcp.write's "the host"); run: 1,015,808-byte file, deaf client, log line at 1 s, kernel queue 986,112; at a stop the client read 987,078. Fix: "once Ernest's runtime has taken its last bytes, which may be before the operating system or the client has them".
2. README:124 the stop: "whole where it is no larger" false: with a 4096-byte send buffer (unshare -rn), 65,536-byte file, client read 4,424, log 200 65536; 32 MiB file 4,421 bytes. Default loopback buffers hide it. Fix: "a response under way is cut where it stands, and the client reads what the operating system already held for it, which may be less than a small response's whole."
3. README:124 "Give the stop timeouts.write and timeouts.file together": the stop took timeouts.write + ~5 s (Tcp.close's wait) whatever timeouts.file: write 6000/file 1000 -> 10.59 s; write 3000/file 1000 -> 7.62 s. Two pipelined /mid.bin, nothing read, signal at 1 s. A service manager on the README's budget kills before the end. Fix: add the close's 5 s, or bound the close at the end.

Clarity
4. Session page: "the running program's process is ended without the program's exit" reads as the OS process; kill -KILL cat -> 4004, kill ern_exec -> 1011.
5. README What it writes / Ernest's lines: a fault's line and trace (`the process of ErnestHttpd.Session.serve:159 faulted: the runtime's helper ern_exec failed`) unlisted.
6. pathLine doc: U+061C (Arabic letter mark) unescaped (design's list lacks it); "as ern writes a path in a refusal" holds for the form only, ern escapes control characters alone.
7. README:99: a file replaced by a smaller one is mixed then cut, unsaid.
8. README:117 stamps "a file or a pipe"; Config.reason's alternatives need semicolons.

Ernest's
E1. Tcp.write page's "the host" reads as the OS.
E2. ern writes bidi controls raw in a refusal (report §11 promises control characters only).
E3. Os page's "the program's process" reads as the OS's; Os.start calls ern_exec failed "a fault of the installation" yet a kill of ern_exec gives it.

Sound: replaced/removed file; later piece unreadable lines; stop with a download (gone 0.05 s, 143); launcher lines and statuses; refusals; Ernest's end lines; node; shell lines; client 200/404; tls; design link after install.
Not run: stop between head and first piece on default buffers; most-at-once/per-address; cannot accept; listener ended; make run; browser.
