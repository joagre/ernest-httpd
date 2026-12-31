# Findings

The release review at `bf06de7`, before release 1.0.0, on Ernest 1.0.0: K, the cold reader, and C, the code reader, in two parts, C1 the server, its configuration and the Makefile, and C2 the shell, the sessions, the client and the smoke test. C read what changed since `9c129af`. S, the security reader, did not read, and the release does not wait for it (the log's *1.0.0 without a security reader*).

A line says what is decided for its finding: *build*, an agent's, *edit*, the session's, *user*, a decision that waits for the user, or why nothing is done. The number of a line gone from here is said by the commit that took it.

## The lines

The configuration and the start:

- K5, an `access-log` that is a listener's certificate or key is taken: build, a rule of §4.
- C1-1, `limits.request-line` bounds each header line too, and nothing says so: edit, §4 and the page of `Config.Limits`.
- C1-4, rules that no test holds, the deadlines swapped among them: build.
- K9, §4 gives the shell's members no meaning: edit.
- K14, a number is shown as `Json.encode` writes it: dropped, since it is the same number and §4 says so.
- C1-9, a rule written twice: build, where one helper is shorter.

The connection, the listener and the site:

- C1-2, a test compares a wait with the constant it tests: build.
- C1-5, a comment says who makes the site wrongly: edit.
- C1-6, a failed part is said after the whole stop: build, §2 says the line first.
- C1-8, C1-10, a name of two things and a function of one value: build.

The shell and the sessions:

- C2-3, C2-4, C2-6, rules that no test holds: build.
- C2-5, an attach that waited starts a session for a shell that has gone: dropped, since it is the known issue *A restart slower than the idle deadline closes with 1011*.
- C2-9, §12 states a case the code does not have: edit.
- C2-11, the example page can say `connected` too early: build.
- C2-13, a field that does almost nothing: build, and §11.
- C2-14, a comment not refilled: build.

The smoke test and the Makefile:

- C2-2, no test holds that the smoke test looks for the answer: build.
- K4, C2-7, `HOST` and `CONFIG` are not passed as written, and a line feed is the shell's error: build, §13.
- K6, an empty line or answer is not refused by name: build, §13.
- C2-8, a comment says more than `unexport` does: edit.
- C2-10, the smoke test's fixture lacks `frame-ancestors`: edit.
- C1-3, `make xterm` keeps an old script after its pin moves: build, §13.

The names:

- C1-7, C2-12, functions that act and are not named by a verb: build, each word searched first.

The README and the example:

- K3, K7, K8, K10 to K13: edit.
- K7, whether the promise names the exit statuses, the stop at the signal and the installed paths: user.
- C1-11, the defect form's placeholders: edit, at the release.

Ernest's and `http`'s:

- K15, K16, C1-12 to C1-15, C2-16, C2-17: each searched for on its tracker, then a line of `language_feedback.md` or dropped.

## The lists

### K

#### Defects

**K3. The README's line for an installation's smoke test is refused for the site it names.**
- Place: README.md:122.
- Quote: "ern run --package-dir PREFIX/lib/ernest_httpd PREFIX/lib/ernest_httpd/build/ernest_httpd/smoke.erc ernest-lang.org config.json".
- What is wrong: ernest-lang.org has a shell (README.md:8), and the line gives no line and no answer.
- Shown by: the same line on my configuration with a `shell`: `smoke: ../K/op/etc/config.json: the configuration has a shell, so give the line to type and its answer: LINE= and ANSWER= for make smoke, and otherwise the two arguments after the path`, status 2.
- Fix: end the line with `'1 + 2' '3 : Int'`.

**K4. `make smoke` passes `LINE` and `ANSWER` as written, but not `HOST` and `CONFIG`, and a line feed in either value is a shell's error.**
- Place: Makefile:422-425; docs/design.md:406.
- Shown by:
```
make smoke HOST=localhost CONFIG='op/etc/no$HOME.json'
ern run build/ernest_httpd/smoke.erc "localhost" "op/etc/noOME.json"
smoke: op/etc/noOME.json: cannot read the file: no such file or directory

make smoke HOST=localhost CONFIG='op/etc/a"b.json'
/bin/sh: 1: Syntax error: Unterminated quoted string

make smoke HOST='local`echo host`' CONFIG=op/etc/nofile.json
ern run build/ernest_httpd/smoke.erc "local`echo host`" ...

make smoke HOST=localhost CONFIG=op/etc/config.json LINE=a ANSWER="$(printf 'q\nr')"
/bin/sh: 1: Syntax error: Unterminated quoted string
```
- Fix: quote `HOST` and `CONFIG` as `LINE` and `ANSWER` are quoted, and refuse a line feed in words.

**K5. An `access-log` that names a listener's key is taken, and the log's lines are appended to the key's file.**
- Place: docs/design.md:109.
- Shown by: `"key": "etc/k2.pem", "access-log": "etc/k2.pem"` started. After two requests, `tail etc/k2.pem` showed `-----END PRIVATE KEY-----` followed by two log lines. Handshakes still passed. A log that names the configuration itself started too.
- Fix: refuse an `access-log` that is a listener's certificate or key.

**K6. An empty answer, given to the installed smoke test, is refused in words that say something else; an empty line runs.**
- Shown by: `ern run --package-dir ... smoke.erc localhost config.json 'expr 1200 + 34' ''` answered `smoke: the line must not hold the answer: ""`, status 2. Through `Smoke.checks`, an empty line with the answer `x` ran for 15 s: `.../shell/session runs  and closes with 4004 at a stop: failed: output "\r\n$ $ " then nothing more within the time`.
- Fix: refuse an empty line or answer by name.

#### Clarity

**K7. *What a release keeps* promises less than its first sentence, and less than the README has an operator build on.** README.md:204-211.
- Read twice: "keeps what you build on the server" (204) against "Nothing else is promised" (211).
- Read twice: "but only where the server never did what the member says, or lost or exposed something" (206).
- Read twice: "keep their forms" (208) against "A release may add to each of these" (211). A parser of the `listening on` line or of a log line cannot tell what may be added.
- Not on the list, though *Under a service manager* has an operator build on each:
- the termination signal's orderly stop and the exit statuses;
- a renewed pair served with no restart;
- the log rotated by rename;
- the installed paths, `PREFIX/lib/ernest_httpd/build/ernest_httpd/smoke.erc` and `VERSION`;
- `make smoke`'s arguments, its lines and its status.
- Fix: name these as kept, or say in one sentence that they are not.

**K8. *Under a service manager* gives no whole unit, and I had to assemble one.** README.md:181-200.
- My first unit failed: `ern: erl, of Erlang/OTP 29, is not on the path`, status 1. The section does not say that the unit's `PATH` must find `ern`, `erl` and the shell's program, or that `ERN=` names `ern`.
- Line 186 does not say what a stop looks like without `KillMode=mixed`. Under systemd's default, with one session live, the journal had:
```
the process <process.214> of ErnestHttpd.Sessions.admitted:179 faulted: the runtime's helper ern_exec failed
    Os.closeInput:773
    ErnestHttpd.Session.end:482
the process <process.217> of ErnestHttpd.Session.serve:166 faulted: the runtime's helper ern_exec failed
```
The unit still ended with `Result=success`.
- Line 187 allows up to 3 minutes and names no `TimeoutStopSec=`. The other bullets name their settings.
- Fix: one unit, whole, with `Environment=PATH=`, `WorkingDirectory=`, `KillMode=mixed`, `LimitNOFILE=`, `UMask=` and `TimeoutStopSec=`.

**K9. "the design's §4, which can be read alone" (README.md:137) does not hold for the shell's members.**
- docs/design.md:115-118 gives units and rules for `shell.most-at-once`, `shell.starts`, `shell.lifetime`, `shell.warning` and `shell.message-limit`, and not what each does. I took the meanings from examples/README.md.
- Read twice, docs/design.md:104: "a request's head, an idle connection, a write, a file's piece among them, and a read or an append of the file system, a file's piece among them".
- Fix: a clause of meaning in each of those rows.

**K10. The README does not say what a shell without a container can reach.** README.md:195 says only that background jobs may outlive the session.
- My `sh` shell answered `id -u` with the server's user and `pwd` with the server's working directory, where the configuration and the key stand. Its variables were `HOME` and `PATH`.
- Only examples/README.md says "It runs as you", and of the example alone.
- Fix: one sentence at line 195: the program runs as the server's user, in its directory, and reads its key.

**K11. Nothing says how a program of my own uses the modules.** The pages are published (README.md:12) and CHANGES.md has "A program that calls the modules".
- I guessed the package's name `ernest_httpd`, the archive's name, and the namespace `ErnestHttpd`. `ern` told me the rest: `package.conf: ernest_httpd 1.0.0 needs http from 0.6.0, and no entry names http`.
- Fix: three lines in the README with the `package.conf` entry, or a sentence that it is not meant as a library.

**K12. "host" has three meanings in one section, and "E.18" is not said to be the report's.**
- README.md:183 "A host's usual limit is 1024": the machine.
- README.md:190 "A file the host cannot read or refuses": Ernest's runtime.
- `HOST` and the canonical host: a name.
- README.md:187 and :189 "as Ernest's E.18 says": I searched the installation to find that it is an appendix of the report.
- Fix: "the machine" at 183, "the runtime" at 190, "the report's Appendix E.18".

**K13. Other sentences I read twice.**
- README.md:67 "and so find the file `ERN` names only where that file is called `ern`".
- README.md:119 "then the line and the answer below where there is a `shell`".
- README.md:145 "Every other file under the root is served": other than which? The paragraph before is about `Content-Type`.
- README.md:160: one bullet holds two lines of two statuses.
- README.md:177 "systemd's journal, the stream `JOURNAL_STREAM` names, each line".
- README.md:191 "It passes on the old pair as on the new."
- build/doc/ernest_httpd/smoke.md:16-17 "the host dialed without a port it names". I guessed `HOST=localhost` for a canonical host of `localhost:18743`.

**K14. A number refused is shown otherwise than the file writes it.** docs/design.md:129, "as `Json.encode` writes it".
- Shown by: `"idle": 60000.0` answered `timeouts.idle must be an integer: 6.0e4`.
- Fix: show the number as the file has it.

#### Ernest's, not the program's

**K15. `Io.errorText` of a failed TLS dial carries the host's internals.** The smoke test against my own site with its self-made certificate wrote: `https://localhost:18743/ answers 200: failed: TLS client: In state wait_cert_cr at ssl_handshake.erl:2316 generated CLIENT ALERT: Fatal - Unknown CA`. An operator with an untrusted certificate reads this line. Ask: the words alone, such as `the certificate's authority is not known`.

**K16. The deployment guide's unit has no `KillMode`.** the installation's share/doc/ernest/guide/deployment.md:132-146. A node that starts programs by `Os` faults at each stop under systemd's default, as K8 shows. Ask: a sentence on `KillMode=mixed` beside `AmbientCapabilities`.

Nothing else of the installation was opaque. Its other messages said what to do: `ern unpack` naming the download, `ern run` naming `--package-dir`, and `write <> to concatenate`.

### C1

#### Defects

**C1-1. `limits.request-line` also bounds every header line, and nothing says so (ran).**
- Where: `src/ernest_httpd/connection.ern:143`, `Http.Limits(line = config.limits.requestLine, headers = config.limits.headers, ...)`. `http`'s `line` bounds "any line", and a header past it is `HeadersTooLarge`.
- What is wrong: design §4's table says only "integers, bytes". `Config.Limits`' comment (`config.ern:68`) says "the most bytes of a request line and of the headers together". `README.md` does not mention the field.
- What shows it, with the example's own limits of 8192 and 16384:
- one `Cookie` of 8000 bytes: 200
- one `Cookie` of 8200 bytes: 431
- two of 7000 bytes: 200
- Why now: design §1 keeps each member's meaning from 1.0.0 on, so this unstated meaning becomes permanent.
- Fix: say in §4's table and at `config.ern:68` that `limits.request-line` bounds each header line too, or decide on another meaning before the release.

**C1-2. The test "accepts again a second after an accept fails" passes with the second gone (ran).**
- Where: `src/ernest_httpd/listener.ern:890` or so, in `retriesAtTheLimit`: `let waited = Clock.monotonic() - since >= retryMs`. The bound is the constant under test.
- What shows it: with `retryMs` set to 10 in a copy, this test and the whole suite pass. Its comment claims "no sooner than a second".
- Fix: compare with the literal `1000`. In the copy the test then fails at 10 and passes at 1000.

**C1-3. `make xterm` keeps an old script after the pin changes (ran).**
- Where: `Makefile`, target `xterm`: `test -f examples/site/root/xterm/$$name.js && continue`. The name has no version.
- What shows it: with an `xterm.js` holding `old` in place and `XTERM` naming a new version with its right digest, the target fetches nothing, says nothing, exits 0, and `old` stays. So the new digest check does not cover what is already there.
- It predates `9c129af`. Design §13 says each archive is fetched and checked, and does not mention the skip.
- Fix: keep the digest beside the script and fetch again where it differs, or state the skip in §13.

**C1-4. Rules that no test holds (ran, each by one change in a copy, whole suite still passing).**
- Deadlines swapped. The tests of `connection.ern:472`, `listener.ern:305` and `ernest_httpd.ern:275` give `write` and `file` the same 5000. These survive:
- `connection.ern:324`: `timeouts.write` to `.file`
- `connection.ern:359`: `timeouts.file` to `.write`
- `connection.ern:181`: `.file` to `.write`
- `connection.ern:170`: `.file` to `.write`
- `ernest_httpd.ern:107`: the log's `.file` to `.idle`
- `ernest_httpd.ern:131`: the challenge site given `Map.empty` in place of the configuration's content types (design §9).
- `listener.ern:173`: a connection with no known remote address counted under one shared address, where §7 says "under no address".
- `config.ern:521-527`: a key that is both under root and of a wrong mode, refused by the wrong rule first (§4's order).
- Fix: give each deadline a value of its own in the tests, and add a row for each of the other three. A file read that times out is hard to provoke, so the `file` ones may be left knowingly.

**C1-5. A comment that does not hold (read).**
- Where: `src/ernest_httpd/static.ern:5`: "A connection makes the site once, with `site`". The entry process makes it, `ernest_httpd.ern:106`, as design §2 says. The sentence was there at `9c129af`.
- Fix: "The program makes the site once, at its start, and each connection answers its requests with `serve`".

**C1-6. A failed part is said only after the whole stop (read, and I am not sure it is wrong).**
- Where: `ernest_httpd.ern:219`, `fail`: `stop(started, count)` and then `Io.log(...)`. Design §2 states this order, so the code keeps the design.
- What may be wrong: the stop has no time of its own, and `README.md` says one shell's close can take up to 3 minutes. Until then the listeners are gone and no line says why.
- Fix, if wanted: design §2 says the line first, then the stop.

#### Clarity

**C1-7. Names against the style guide (read).** `guide/style.md` says a function that does something is a verb. `static.ern` was brought to that since `9c129af` (`refused` to `refuse`, `fileServed` to `serveFile`), but these were not:
- `connection.ern`: `headRefused` 166, `answered` 177, `upgraded` 238, `responded` 266, `sent` 322, `piecesSent` 349
- `listener.ern`: `asked` 155, `admitted` 167, `closingShell` 232, `messageTaken` 262 (it closes a socket)
- `static.ern`: `answered` 306 (it reads the file)

Fix: `refuseHead`, `answer...`, `respond`, `send...`, `admit` and so on.

**C1-8. `open` names two things (read).** In `listener.ern:141` and `:220` it is the map of connections. In `:196` and `:205` it is one `Open`. Fix: `remaining` or `connections` for the map.

**C1-9. The same rule written twice (read).**
- `isControl`: `config.ern:710` and `static.ern:427`.
- A character as `\xHH` bytes: `static.ern:379` and `access_log.ern:187`.
- "Host not empty, no `%`, port 1 to 65535": `config.ern:480` and `:740`. Fix: one helper for both.

**C1-10. `version(major, minor)`, `connection.ern:417` (read).** The program calls it only as `version(1, 0)`, twice. Fix: `let http10`, beside `Http.http11`.

**C1-11. `defect.yml` (read).** Its placeholders pair release `0.8.0` with `ern 1.0.0`, though `package.conf` now needs 1.0.0. Fix: name the coming release.

#### Ernest's, and not the program's

**C1-12. Tests cannot share a helper without shipping it (read).** They live in the modules they test. In my modules:
- the test certificate stands in 3 modules, byte for byte the same (compared)
- `openFiles` and `patterned` stand in 2 each, and a helper named `next` in 3
- `Smoke`, a shipped module, exports helpers the tests use

**C1-13. Lining up error types by hand (read).** `Either.mapLeft` stands on 84 lines of my modules, 82 of them in tests, mostly to turn `Io.Error`, `Http.SocketError` and `Config.Error` into a `String` so that one `<-` block takes them.

**C1-14. Small gaps in the library (read).**
- There is no ASCII-only control test beside `Char.isAsciiDigit` and `Char.isAsciiLetter`; `Char.isControl` is the whole category Cc. Written by hand in 2 places.
- I found no function that writes a path as `ern` does, with `\xHH`. Written by hand in 1 place.
- None makes a named pipe, so a test of `config.ern` runs `mkfifo`.
- `if ... then Left(...) else Right(Unit)` as a guard: 2 in `static.ern`, and `config.ern` has its own `rule` for it.

**C1-15. The package `http`, not Ernest (read).** It exports no function that says how a request's body is framed. So `connection.ern:404` calls the socket reader `readRequestBody` with no bytes, a limit of 0 and 0 ms, and needs a `fault` clause for errors that cannot come.

There is no `foreign fn` in `src/`.

### C2

#### Defects

**C2-2. No test holds that the smoke test looks for `ANSWER`, and the case that claims to does not.** Ran, survived.
- Where: `smoke.ern:427-440`, `let held = fn(output) = holdsTheAnswer(output, shell.answer);`
- What is wrong: with this replaced by `fn(output) = Bytes.size(output) > 0`, all tests pass. The case "checks a shell and stops its session whatever came" (1062) says it covers "one whose program answers something else and ends". My reading of why it passes: its stand-in sends the attach, the wrong output and the close together, so the check fails on the close before the search is asked.
- Fix: give `newSession` the attach and the wrong output as `carried`, with the close alone on the socket.

**C2-3. No test holds that the shell passes the visitor's address to the sessions.** Ran, survived.
- Where: `shell.ern:496`, `remote = connected.remote,`
- What is wrong: with the constant `"192.0.2.9"` there, everything passes. `per-address` and `starts` would then count all visitors as one. `sessions.ern`'s tests give the address themselves.
- Fix: have a stand-in for the sessions in `shell.ern`'s tests compare the whole `Sessions.Attach`: cookie, remote and size.

**C2-4. No test holds that a refused attach counts no start.** Ran, survived.
- Where: `sessions.ern:167-172`; design §12, "the start then counted; else the shell is told `Unavailable`".
- What is wrong: with refused attaches counted too, everything passes. A visitor who keeps trying would then stay locked out.
- Fix: a case with `starts.count` 1 that is refused once inside the window and starts a session once the first start has left it.

**C2-5. An attach that waits for an ending session starts a program for a shell that has gone.** Ran.
- Where: `sessions.ern:231-241` (`ended`) and `126-146` (`attached`)
- What is wrong: a waiting shell is not monitored. If it closes with 1011 at `timeouts.idle` before the old session ends, its attach is still taken: a start is counted, a place is held up to `shell.lifetime`, and the visitor's next attach is told `joined`. It needs `shell.hangup` longer than `timeouts.idle`, which §4 allows and the example does not have, so few would meet it. Design §12 is silent on it.
- What shows it, with idle 1000, hangup 4000 and a program that ignores HUP: the second shell got `('close', 1011)`. About 3 s later the log said `a shell started, 1 running` with no shell there. The next attach got `{ "attached": "joined" }`.
- Fix: monitor each waiting shell and drop its attach at its end, or have §4 require `shell.hangup` below `timeouts.idle`.

**C2-6. Smaller rules whose break no test sees.** Ran, each survived.
- `session.ern:397`, `if unwritten == 0 then readNext(...)`: reading after any `Written` passes, though §12 says after every piece.
- `session.ern:340-346`, `attach`: dropping the keys held for a write under way at a takeover passes.
- `sessions.ern:180`: starting the session at 3 by 3 passes, since the attach resizes it afterwards.
- `sessions.ern:239`: taking a waiting attach at 3 by 3 passes.
- `shell.ern:482`: refusing 1 and 65535 as rows or columns passes.
- `shell.ern`, `reading`, `Tcp.read(socket, idle)`: five times the idle deadline passes.
- In the client, against `client.erc` alone: these pass when removed or loosened:
- the 65535 bound in `checkSize`
- `!attached &&`
- the `null` check
- the drop of a text that is not JSON
- `Number.isInteger(message.warning)`
- `url.search = ""`
- Fix: one case each for the first two and for the client's 65535; the rest are cheap to add to existing cases.

**C2-7. A line feed in `LINE` gives the shell's syntax error, not the smoke test's refusal.** Ran, low.
- Where: Makefile, `smoke` and `as_written`; design §13, "each passed on as it is written".
- What shows it: `LINE=$'one\necho INJECTED' ANSWER=z` gives `/bin/sh: 1: Syntax error: Unterminated quoted string` and make's Error 2. The second line was not run. The operator never sees `smoke: the line must hold no control character`.
- Fix: refuse a value that holds a line feed in the Makefile, or except it in §13.

**C2-8. The Makefile says the values are kept from every command's environment, and they are in `MAKEFLAGS`.** Ran, low.
- Where: Makefile, comment over `unexport LINE ANSWER`: "kept from the environment of every command".
- What shows it: a stub `ern` that printed its environment showed no `LINE` or `ANSWER`, but both values inside `MAKEFLAGS` when they were given on make's command line. A `$(shell ...)` in them was not run.
- Fix: say "neither is exported" in the comment.

**C2-9. Design §12 states a case the code does not have.** Read.
- Where: `docs/design.md:364`, "or at once after an answer that gave the shell nothing".
- What is wrong: `session.ern` sends every answer to the attached shell as `Output`, or holds it when none is attached (375-385), so no answer gives an attached shell nothing. The clause is also in `9c129af`.
- Fix: drop the clause.

**C2-10. The smoke test's fixture has a shell and no `frame-ancestors 'none'`.** Read, low.
- Where: `smoke_config.json:26`; design §11 and `examples/README.md:47` say a site with a shell has it.
- Fix: add it to the fixture's `Content-Security-Policy`.

**C2-11. The example page can say "connected" before it is.** Read, not run, low.
- Where: `examples/site/root/shell.js:74-77`, `statusLine.textContent = "connected";`
- What is wrong: a paste refused while the page is still "connecting", followed by a key, writes "connected" though nothing is attached.
- Fix: keep the text the status line had when the paste was refused, and put that back.

#### Clarity

**C2-12. The renaming to verbs is half done.** Read. `guide/style.md:39`: "A function that does something is a verb whatever it answers". This change renamed `close`, `attach`, `detach`, `end` and `finish`. These still send, write, wait or log under a participle or a noun:
- `shell.ern`: `answered` 286, `received` 411, `handled` 429, `resized` 491, `toldSize` 511, `toldBy` 546, `attached` 588, `readerEnded` 658
- `session.ern`: `waitedOut` 236, `output` 375, `writtenBy` 390, `typed` 415, `wrote` 425, `alarmed` 445, `rang` 458, `writerEnded` 504, `readerEnded` 545
- `sessions.ern`: `attached` 126, `admitted` 154, `ended` 231
- `smoke.ern`: `passes` 179 (runs the check and prints its line), `opened` 340, `answered` 349, `clientAnswered` 362, `shellAnswered` 384, `shellOver` 400
- Fix: name each for its work, for example `handle`, `resize`, `admit`, `awaitWriterEnd`, `runCheck`.

**C2-13. `Attaching.since` does almost nothing.** Read, and ran its removal (survived).
- Where: `shell.ern`, the field and its uses in `serving`, `attaching`, `resized` and `toSession`.
- What is wrong: `attaching` is entered once, right after the `Received` that began the attach, and never loops. `since` only subtracts the time spent on the rest of that one `Received`, such as writing pongs.
- Fix: wait `after connected.timeouts.idle` and drop the field; §11's "from its `Sessions.Attach`" becomes "from the wait's start".

**C2-14. One doc comment is not refilled.** Read. `session.ern:79`, "detach, the attached shell's end; from a shell, with its address, the visitor's keys, its word", is about 95 characters among lines of about 75. Fix: refill it.

#### Ernest's, not the program's

**C2-16. An address has no equality and no direct `kill` or `monitor`.** Read. `Process.fromAddress` stands on 19 lines outside the tests: 3 in `shell.ern`, 13 in `session.ern`, 3 in `sessions.ern`. Eleven only pass a process to `monitor`, `demonitor` or `kill`, or to a function that compares it. The others compare two processes or make a map's key.

**C2-17. E.23 does not say when an owned program is dead relative to its owner's `Down`.** Read. `sessions.ern:29-31` promises a restart "never runs two programs at once" and rests on this. I tried to break it: 87 restarts of a program that ignores HUP, with a 50 ms hangup, and the old process was gone each time. So this is an unstated guarantee, not a defect I can show.
