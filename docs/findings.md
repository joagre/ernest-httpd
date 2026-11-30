# Findings

The release review's findings, read at `f488ca0` on 2026-11-30 as `docs/release.md` has them, by K, the cold reader, and C, the code reader, with `ern 0.12.0`. C read the full review's area, wider than the step gave it then; C9's launcher and C13 fall outside the area the template's `v0.12.4` gives it. Each line stands until a commit does it, drops it or plans it, which the commit messages say, and the file goes when every line is decided. Each reader's list stands below the lines.

## The lines

### K, the cold reader

- **K1.** A stop cuts a response its client has not taken: a 60 MB file read at 2 MB a second, the server ended 0.5 s after the termination signal and the client had 13.5 MB. The README's *Under a service manager* reads as though the stop waits for responses.
- **K2.** A connection whose client reads nothing holds its response whole, about twice the file in memory: five such clients of a 60 MB file took the server from 107 to 693 MB, each held about the idle deadline and twice the write deadline. Nothing a user reads says a file is held whole, nor that `timeouts.write` does not bound a steady slow reader.
- **K3.** The access log writes a response's line once the host has taken it, before its client has it, where the README and the `AccessLog` page say "written".
- **K4.** `a shell started, 1 running` is written before a program that cannot start says `cannot start ern: Io.NotFound`.
- **K5.** The server's process is `beam.smp`, which `pgrep ernest_httpd` does not find, and a run with no `--config-dir` has no pid file; the README says to signal it and not how to find it.
- **K6.** The README leaves `--config-dir` to Ernest's guide: not that `ern config` makes the directory first, nor what the server gains as a node.
- **K7.** As a node, the node's `listening on` line on standard error and the server's on standard output have one form.
- **K8.** The lines the server writes on standard error are listed nowhere a user reads.
- **K9.** Operator messages show Ernest's constructors, `Io.Other("address already in use")` and `Io.NotFound`.
- **K10.** `README.md`'s paragraph on the configuration is one sentence of five facts, and gives neither the access log's directory nor `make xterm` as a command for an unpacked archive.
- **K11.** `README.md`'s "A file not called `ern` is not reached this way" took three readings.
- **K12.** The README's *Running* does not say the launcher takes `ERN=`, and `cannot run ern` names no remedy.
- **K13.** No `tls` listener and no configuration without a `shell` is shown.
- **K14.** `examples/README.md`'s paragraph on `localhost` is one sentence of about 110 words.
- **K15.** The README does not say that `make release` runs in a checkout alone.
- **K16.** Ernest's: `Tcp.write` takes a write whole and holds it, so a server cannot bound memory per connection without cutting the body itself, and E.18's sentence on it took three readings.
- **K17.** Ernest's: no function writes an `Io.Error` in words.
- **K18.** Ernest's: a running program is `beam.smp` to `ps`, and a run that is no node has no pid file.
- **K19.** Ernest's: `ern run`'s refusal of a `--config-dir` that names nothing does not name `ern config`.
- **K20.** Ernest's: with standard error a file, the node's lines are stamped and the program's are not.

### C, the code reader

- **C1.** A configuration that is not UTF-8 is refused with the whole file written on standard error as decimal bytes, as design §4 prescribes, 549,528 bytes for a 124,536-byte file.
- **C2.** `"access-log": ""` passes both of its rules, and the server then writes no log and says `: Io.NotFound` at each append.
- **C3.** `"command": [""]` is accepted, and every attach then fails, `cannot start : Io.NotFound`, closing with 4003.
- **C4.** Two `headers` names that differ only in ASCII case are both accepted, and both are written on every response.
- **C5.** The terminal's read within `timeouts.idle` serves nothing, wakes each idle session's reader every idle deadline, and would bounce at full speed on a `Left(Closed)` that only a kill from outside makes.
- **C6.** The same work is written twice or more: `isControl`, the first code point's test, `lists`, the alias `header` four times, the byte escape, the test certificate and key, and `Smoke.parsed`'s read.
- **C7.** `Hosts.named` reads every configured host again on every request.
- **C8.** `civilTime` takes the month by arithmetic on a packed string.
- **C9.** The launcher's comment and design §13 say "an empty directory" where the code refuses an empty argument.
- **C10.** `told` in the session does not say its work.
- **C11.** `make smoke` passes `$(HOST) $(CONFIG)` unquoted, so a path with a space is refused with the usage line.
- **C12.** The remote address is asked twice for each connection.
- **C13.** The template's code that no section states here: the `deploy/` entry in `DOCS`, the `erl/` and `ebin/` branches, and `copyTops`.
- **C14.** The client's test that its text defines nothing on `window` would pass a text that sets `globalThis.start`.
- **C15.** Ernest's: `Char` has no ASCII letter's test, at two sites. Line 67 of `language_feedback.md`, Ernest's issue 7.
- **C16.** Ernest's: an empty path is answered `NotFound` by `Fs` and `Invalid` by `Os`, and E.17 says nothing of one.
- **C17.** Ernest's: no library function reads a file's text, at three sites, and `Io.NotUtf8` then carries the whole file.
- **C18.** Ernest's: `Int.toStringBase` writes upper case with no width and `Bytes.toHex` lower, padded at three sites and lowered at one.
- **C19.** Ernest's: a first code point is tested through `String.toList`, at two sites, as the report states.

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
