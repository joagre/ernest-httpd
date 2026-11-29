# Findings

The release review's findings, read at `7dab288` on 2026-11-29 as `docs/release.md` has them, by K, the cold reader, and C, the code reader, with `ern 0.12.0`, and the round's, K's over what the fixes wrote, read at `2090d39`. Each line stands until a commit does it, drops it or plans it, which the commit messages say, and the file goes when every line is decided. Each reader's list stands below the lines, since a line is too short to fix from.

## The lines

### K, the cold reader

- **K1.** `deploy/README.md`'s step 5 quotes `ern config` refusals that 0.12.0 does not print: a directory made before is refused only where `--listen` is given, and a missing parent says `no such file or directory` with its path. Fixed: step 5 quotes 0.12.0's three answers, each run again.
- **K2.** The example served on other ports gives a shell page that says only *disconnected*, since `shell.origins` still names port 8080, and nothing is said on standard error. Fixed: `examples/README.md` says a copy on other ports changes `shell.origins` with them.
- **K3.** A key that is not the certificate's starts a server whose every handshake fails, and nothing says so; Ernest's `listenTls` does not refuse it. Fixed by the narrower promise: design §4 and step 6 say such a key is not refused and every handshake fails; the ask is line 62 of `language_feedback.md`.
- **K4.** A `shell.command` that names no program is not refused at the start, and each start's line says `a shell started` before `cannot start`. Dropped: a start that fails is said at each start, design §12's *The program*, and a check at the server's start would make the start's lookup of `PATH` twice.
- **K5.** The `ErnestHttpd.Session` page tells the attached shell the end after the program is killed, where design §12 and the code tell it first. Fixed: the page tells the attached shell first, as design §12 does.
- **K6.** Step 11 quotes a shell check's failure as `WebSocket.Close`, where the smoke test writes `ErnestHttpd.WebSocket.Close`. Fixed.
- **K7.** `CONFIG=path make run` fetches xterm.js for a configuration that is not the example's. Fixed: `RUN_NEEDS` names the terminal and the log's directory for the example's configuration alone.
- **K8.** `VERSION` and `CHANGES.md` are still 0.1.0's at the commit read. The release's own steps.
- **K9.** `README.md`'s comment on `make test` reads as cut off, "as you". Fixed.
- **K10.** The `ErnestHttpd.Config` page puts `reason`'s text both before and after the file's path. Fixed.
- **K11.** `ErnestHttpd.Static.error`'s sentence on 431's phrase does not parse. Fixed.
- **K12.** The node's two lines at an orderly end are named nowhere in the program's pages. Fixed: `examples/README.md` names the two lines where it names `kill -TERM`.
- **K13.** The installed program cannot say its version: it has no `--version`, and `VERSION` is not installed. The template's: its issue 10.
- **K14.** `README.md`'s launcher from a checkout does not say that `make` comes first, nor that the example's log directory must exist. Fixed.
- **K15.** What a session's program starts apart from it, in a process group of its own or ignoring the hangup, outlives the session, which the pages do not say. Fixed: the `Session` page and `examples/README.md` say it.
- **K16.** The `ErnestHttpd.Static` page does not say that a link out of the root is followed, nor that a segment beginning with `.` answers 404. Fixed: `Static.serve`'s block says both, as design §5 does.
- **K17.** A listener's `address` takes a name, which neither design §4 nor the `ErnestHttpd.Config` page says. Fixed: design §4 and the `Config` page say an address or a name.
- **K18.** The `ErnestHttpd.Smoke` page's first two paragraphs are each one sentence of some twenty lines. Fixed: the two paragraphs are lists.
- **K19.** Ernest's: a TLS failure's text carries the host's state and source line. Line 45 of `language_feedback.md`, Ernest's 285.
- **K20.** Ernest's: `ern config` names a directory by its last segment, `ern config changes nothing in node`. Line 63 of `language_feedback.md`, which the round's E2 corrects: it names the directory from the working directory.
- **K21.** Ernest's: through the launcher, `ern run`'s refusals name `ern run`, a command the user did not type. Line 64 of `language_feedback.md`.
- **K22.** Ernest's: a string holding `#{...}` compiles and prints as written with no warning, and the guide's passage on strings names `toString` and not `Io.show`. Line 65 of `language_feedback.md`.

### C, the code reader

- **C1.** At an acceptor's early end the entry writes `a listener ended: Returned`, and the listener says nothing of the acceptor's reason. Dropped: the node writes every fault on standard error, the guide's `deployment.md`, so the acceptor's fault and its trace come before `a listener ended`.
- **C2.** A request whose `Host` is empty, or a port alone, answers 421, where the reader holds 400 required. Dropped: an empty `Host` is a field value RFC 9110 §7.2 has a client send, and it names no host of the site's, so design §9's 421 holds.
- **C3.** `deploy/shell.sh` reads `jobs` in dash's format, so under a `/bin/sh` that is bash, HUP and TERM never kill podman. Fixed: the wrapper names `#!/bin/dash`, as design §13 now says, and the deployment's test holds that line.
- **C4.** A test passes with the sessions' pruning of old starts removed. Fixed: `prunesTheStarts`, which fails with the pruning removed.
- **C5.** A test passes with the access log's batching removed, one append a line. Fixed: `appendsWhatWaitsInOne`, which fails with one append a line.
- **C6.** No test reads step 7's `shell` member against design §13. Fixed: the deployment's test parses step 7's member with `deploy/config.json` and holds design §13's *The shell's member*.
- **C7.** A hex digit is written three ways: a table in `Config`, `Bytes.toHex` in `Static` and `AccessLog`, and `Int.toStringBase` in `Remote`. Fixed: every digit is `Int.toStringBase`'s.
- **C8.** Five functions are written twice, `isControl`, `headed`, `lists`, a character's `\xHH` and a first character's test, and `headed` names nothing of its work. Fixed for `headed`, one copy as `Static.withoutBodyForHead`, design §5; dropped for the other four, whose two modules import neither each other nor a module where they belong.
- **C9.** The tests' certificate, its key and `next` are copied between modules. Line 50 of `language_feedback.md`, Ernest's 308.
- **C10.** `Smoke` builds `Config.Invalid` values that `Config` never makes, its rule's text holding `must`. Fixed: `Smoke` says its two refusals itself, as design §13 now quotes them.
- **C11.** `Sessions`' header says a restart "never meets the cap", naming no cap, and a restart counts a start. Fixed.
- **C12.** A comment of `Smoke`'s points at the log for a rule design §13 owns. Fixed.
- **C13.** `Smoke.said` reads a piece of output by `String.fromUtf8`, so a piece that cuts a character shows as `?`. Fixed: `String.fromUtf8Piece`, the cut bytes carried.
- **C14.** `Shell`'s tests leave the sessions' lines in `make test`'s output. Fixed: the two tests capture the lines and check them.
- **C15.** `capsStarts` polls by `Test.until` until its window passes, where the window's end is a time it knows. Fixed: an alarm at the window's end, then one attach.
- **C16.** `tools/docs.ern` names `template/log.md`, and two paths as literals beside its named ones. The template's: its issue 11.
- **C17.** Ernest's: `Markdown.parse` gives no block its line, so `tools/docs.ern` reads Markdown itself. The template's line of its language feedback, Ernest's 320.
- **C18.** Ernest's: `Bytes.toHex` writes lower case and `Int.toStringBase` upper, and each site that wants the other wraps it. Line 66 of `language_feedback.md`.
- **C19.** Ernest's: `Char` has no test of an ASCII letter, which `Config` writes. Line 67 of `language_feedback.md`.
- **C20.** Ernest's: `ern config` cannot write a node's `limits`, so the Containerfile edits `ernest.conf` by `sed`. Line 68 of `language_feedback.md`.
- **C21.** Ernest's: `Os.Command` sets no limit of open files, so `Smoke.launch` starts `sh -c 'ulimit -n ...'` in front of the launcher. Line 69 of `language_feedback.md`.
- **C22.** Ernest's: an `Address` has no `==`, so twelve sites compare by `Process.fromAddress`. Line 70 of `language_feedback.md`.
- **C23.** Ernest's: `Os.Output`'s `Stderr` cannot come under a terminal, and `Session` faults on it. Line 71 of `language_feedback.md`.
- **C24.** Ernest's: `Http.Header` has its named form alone, so four modules write the same `header` wrapper. Line 72 of `language_feedback.md`.

### The round, K over the fixes

- **R1.** The `Session` page and `examples/README.md` say that what ignores `HUP` outlives the session, where only what left the program's process group does. Fixed: both say what is started outside that group, E.23's kill reaching the group.
- **R2.** A copy of the example on other ports meets the access log's directory and a missing xterm.js before *disconnected*, since `make run` makes both for the example alone. Fixed: `examples/README.md` serves the copy once a first `make run` has made them.
- **R3.** Step 5's quote of the `--listen` refusal ends `node`, where the step's absolute path is named whole. Fixed.
- **R4.** The `Static.error` page says `Http.reason` names no phrase for 431, which 0.12.0's does. Fixed: the page and design §5 say `Http.reason`'s phrase, and the program's own phrase for 431 goes, by an agent.
- **R5.** `Static.serve`'s page has every segment beginning with `.` answer 404, where `.` and `..` answer 400. Fixed.
- **R6.** `README.md`'s "fetching no terminal" names neither xterm.js nor the log's directory. Fixed.
- **R7.** `examples/README.md` calls `make run` a node and leaves out make's own `Terminated`. Fixed.
- **R8.** The `Session` page's "since the end's code" reads as a time. Fixed.
- **R9.** `Static.withoutBodyForHead`'s sentence ends in a phrase that is no clause. Fixed.
- **E1.** Ernest's: `--listen is not given for a directory that exists` is written where `--listen` was given. Line 63 of `language_feedback.md`.
- **E2.** Ernest's: `ern config` names a directory three ways by the working directory. Line 63 of `language_feedback.md`.

## The readers' lists

## K, the cold reader

Held: build, make test, make run + examples curl lines, shell page (Chromium, Firefox) reload/stop/restart/warning/extend/expire/caps, SIGINT/SIGTERM ends (1001, 143), make release/install/uninstall + refusals, ~60 bad configs refused clearly, node steps 5 and 12, smoke vs local, module pages' examples.
Not run: deploy steps 2,3,7-10 (sudo/OTP/podman/systemd/certbot/logrotate); make smoke HOST=ernest-lang.org; refusals by ern < 0.12; step 4's "compiled by another build of ern".

### Defects
- K1 deploy/README.md:89 quotes ern config messages 0.12.0 doesn't print. "A directory made before is refused, `ern config: /home/httpd/ernest-httpd/node exists`" / "A parent that is not there is refused, `no such directory`". Actual: with --listen on existing dir: `ern config: --listen is not given for a directory that exists: ern config changes nothing in node` status 1; without --listen (~/ops): not refused, prints public key, status 0; missing parent: `ern config: nope: no such file or directory`. Fix: quote 0.12's three behaviors.
- K2 README.md:68-69 / examples/README.md:23: example on other ports -> shell page says only *disconnected*; upgrade 403 since shell.origins names http://localhost:8080; nothing on stderr, only access log 403. Fix: sentence in examples/README *Running it*: change shell.origins with the port.
- K3 deploy/README.md:102 + ErnestHttpd page "refused … before anything listens": a key not the certificate's starts a server that serves no one, says nothing (three listening lines, every handshake fails curl (35) provider signature failure; nothing on stderr or access log). Ernest's library report says listenTls doesn't refuse this. Fix: say case + symptom in step 6, or say failed handshake on stderr.
- K4 ErnestHttpd.Sessions page: shell command naming no program not refused at start; `"command": ["/no/such/program"]` -> 4003 to visitor; stderr `a shell started, 1 running` then `cannot start /no/such/program: Io.NotFound`. Fix: check at start the first word is a program, or word the line so it doesn't claim a start.
- K5 ErnestHttpd.Session page 2nd para "kills the program where it has not exited, and tells every shell whose attach has reached it the end's code": on Stop the socket closed 4004 at 0.0 s, sh (trap '' HUP; sleep) gone at 2.01 s (hangup 2000). Fix: say the attached shell is told at the end's beginning.
- K6 deploy/README.md:247 quotes `failed: output "..." then WebSocket.Close(code = Some(4003), reason = "")`; actual `ErnestHttpd.WebSocket.Close(...)` (seen via own program calling readOutput, not make smoke). Fix: write ErnestHttpd.WebSocket.Close.
- K7 README.md:68-69: `CONFIG=path make run` fetches xterm.js (after make clean, filled examples/site/root/xterm/ from npm) for a config not the example's. Fix: need terminal only for default CONFIG, or say it fetches.
- K8 version and note still 0.1.0's: make release wrote ernest_httpd-0.1.0.tar.gz; CHANGES.md:7 says "built with `ern 0.9`"; deploy/README.md:9 sends the operator there. Fix: release's own section and VERSION before the tag. (release step itself)

### Clarity
- K9 README.md:67 "its tests serve the shell of the example for seconds at a time, as you" followed by `make run` reads cut off. Fix "as your own user".
- K10 ErnestHttpd.Config page: reason's order contradicts: head "to stand after the file's path"; ErnestHttpd.Config.reason "after which the operator reads the file's path". Program prints path first. Fix: "which the operator reads after the file's path".
- K11 ErnestHttpd.Static.error: "`Http.reason`'s and 431's, `Request Header Fields Too Large`, which it names none." unparseable.
- K12 End's two lines (`the end waits for 1 subscriber: ErnestHttpd.main`, `the subscriber ErnestHttpd.main answered`) mentioned nowhere in the program's pages; examples/README.md:19 and step 8 list start lines only. Under `timeout 5` with stderr a pipe got only `Terminated`. Fix: one sentence where kill -TERM is named.
- K13 installed program can't say its version: `ernest_httpd --version` -> usage status 2; VERSION not installed. Fix: install VERSION or answer --version.
- K14 README.md:85-88 launcher "from the checkout" doesn't say make comes first (`ern run: build/ernest_httpd.erc: no such file or directory`; then access-log dir must exist "build/examples/site/access.log"). ErnestHttpd page example same. Fix: "after make, and mkdir -p build/examples/site".
- K15 What a session's program started in another process group and ignoring hangup outlives the session (sleep & under trap '' HUP; setsid sleep &), sh itself killed. Session page says only "kills the program"; examples/README.md:21 doesn't say it of uncontained example. Fix: "the program, and not what it started apart from it".
- K16 Static: a symlink under root pointing outside is served (200), /.hidden answers 404; page says only "the file the target names under the root". Fix: a sentence each.
- K17 listener's address takes a name (localhost listens; "999.1.1.1" looked up, fails `Io.Other("non-existing domain")`); Config page doesn't say. Fix: "an address or a name".
- K18 ErnestHttpd.Smoke page's first two paragraphs each one ~20-line sentence. Fix: a list.

### Ernest's
- K19 TLS failure text carries host internals (ssl_handshake.erl:2314, line feed). = line 45 / Ernest 285.
- K20 ern config names a directory by its last segment ("changes nothing in node").
- K21 through the launcher, Ernest's refusals name `ern run` (`ern run: --config-dir is given an empty value; ern run --help describes the job`).
- K22 own guesses: `"connect: #{error}"` compiled and printed literally, nothing warned; Io.show took a search of the library report (guide's strings passage names only toString).

## C, the code reader

Baseline make test 200/0, 42/0. Read src/ whole except later tests of session.ern (640-1534), shell.ern (1240-1821), web_socket.ern (560-1059) by design comments/test names; examples/, deploy/, Makefile, launcher, package.conf, .gitignore, .github/; tools/docs.ern in part. No foreign fn. Dropped by C: sub-second IMS (Fs to the second), 404.html not regular (handled), session busy loop on Answered(Left) (only Timeout), restart counted as start (design says so).
Mutations caught: AccessLog backslash escape, 1.0 keep-alive, Remote lower case, Shell cookie form, session HOME, Listener per-address cap. Static 304 mutation equivalent.

### Defects
- C1 listener.ern:133 `| AcceptorEnded(_) -> Tcp.closeListener(listening.socket)`; ernest_httpd.ern:167 `"a listener ended: " <> Io.show(down.reason)`. Acceptor's Down (Fault(text)) dropped; listener returns normally; operator always reads `a listener ended: Returned`, status 1; Ernest reports no fault of a non-entry process, cause lost. Design §2/§7 prescribe exactly this (never says to report the acceptor's reason). No test of this path or the line. Fix: listener says the acceptor's Down on stderr (as acceptor says `cannot accept`) or ends with that reason; §7 gains a sentence; test of §2's early end.
- C2 connection.ern:296 `|| List.any(hosts, fn(host) = Config.host(host) == None)`; Config.host (config.ern:210) answers Some("") for "" and ":8080". Config guards empty twice (config.ern:479 `!String.isEmpty(host)`, :677 `Some(name) when !String.isEmpty(name)`). `Host:` / `Host: :8080` -> 421, RFC 9112 §3.2 / 9110 §4.2.1 require 400. §6 silent on empty host. Shown: `printf 'GET / HTTP/1.1\r\nHost: \r\nConnection: close\r\n\r\n' | nc -q 2 127.0.0.1 $PORT` -> 421. Fix: Config.host answers None for empty host; both guards go.
- C3 deploy/shell.sh:24-26 `jobs > "$dir/jobs"; read -r number current state ...; if [ "$state" = Running ]` works only where /bin/sh is dash (bash writes `[1]+  Running`, state = command line; HUP/TERM never kill podman). Shown: `bash --posix -c 'sleep 5 & jobs > j; read -r n c s < j; echo "[$s]"'` -> `[sleep 5 &]`. Low: Debian 13. Fix: comment says needs dash's jobs format, or test the job by a form not depending on format.
- C4 sessions.ern:178 `starts = Map.put(pruned(held.starts, window), address, now :: made))`: mutation to `Map.put(held.starts, address, now :: made)` passes all 9 Sessions cases (design §12 "Each start counted drops every remote address's starts older than the window"). Fix: a case on `pruned` itself, or reading held starts after the window.
- C5 access_log.ern:74 `| lines -> appended(path, lines, ms)`: mutation to one append per line passes all 7 cases; `appendsBatches` doesn't hold batching (§8 *Batches* "in one Fs.append"). Fix: a case counting appends (e.g. stderr lines from a failing path for entries waiting together), or rename.
- C6 deploy/README.md step 7's json block (shell member) checked by no test; holdsTheDeployment (smoke.ern:1121) holds deploy/config.json which has no shell. C spliced it: parses, no drift today. Fix: holdsTheDeployment splices the block, Config.parse, compares against §13's values.

### Clarity
- C7 hex digit three ways: config.ern:188-195 table `String.slice("0123456789ABCDEF", digit, digit + 1)`; static.ern:231 and access_log.ern:176 `String.toAsciiUpper(Bytes.toHex(<<byte>>))`; remote.ern:48 `String.toAsciiLower(Int.toStringBase(group, 16))`. Fix: one form.
- C8 one function written again: isControl config.ern:649 = static.ern:282; headed connection.ern:328 = hosts.ern:189 (name says nothing: drops HEAD's body); lists connection.ern:342 ~ shell.ern:181; `\xHH` of UTF-8 bytes static.ern:228-234 ~ access_log.ern:175-177; beginsWith config.ern:643 ~ beginsWithDot static.ern:289. Fix: one copy each in the module others import; name headed for its work.
- C9 test fixtures repeated: cert+key ernest_httpd.ern:245-263 = connection.ern:482-500; next(socket) ernest_httpd.ern:446, connection.ern:587, listener.ern:373. (= line 50 / Ernest 308)
- C10 smoke.ern:122-132 `Config.Invalid(field = "listeners", rule = "must hold a tls listener and a redirect listener", value = None)`: §4 says value None only for `is required`/`is no field of`; Config.reason (config.ern:164-165) inserts " must " only with a value. Fix: Smoke gets its own refusal type or writes its line directly.
- C11 sessions.ern:30 `...never meets the cap, nor runs two programs at once` names no cap; restart avoids most-at-once and per-address but counts a start. Fix: "never meets most-at-once or per-address; it counts a start".
- C12 smoke.ern:1054-1055 `the caps the log's measurement sized`: §13 owns the 256 MiB rule. Fix: cite design §13.
- C13 smoke.ern:559 `Optional.withDefault(String.fromUtf8(bytes), "?")`: chunk cutting a UTF-8 char becomes "?" whole; E.5 has String.fromUtf8Piece. Fix: carry the piece's tail.
- C14 shell.ern:1051-1265 tests start Sessions without Test.capture; make test output carries `a shell started, 1 running` x2 and `...turned away by shell.most-at-once, 1 running`. Fix: capture or check.
- C15 sessions.ern:498 capsStarts polls attach through Test.until for >= 400 ms; each refusal writes a line, polled filters. Window end is a time the test knows. Fix: alarm at begun + 400, then one attach; filter goes.
- C16 tools/docs.ern:351 `["docs/plan.md", "docs/findings.md", "template/log.md"]` names the template's file; literals beside named constants. Template's file -> goes there.

### Ernest's
- C17 Markdown.parse gives no source lines; tools/docs.ern re-parses (fences fenceAfter :479, opening, unfenced; spans spansIn :385, closedIn, spanText; paragraphStep :559, isItem, isBullet; slugOf :1371, anchorsOf :1346). (template's file; = template's line, Ernest 320)
- C18 Bytes.toHex lower case (E.20), Int.toStringBase upper (E.11); 3 sites wrap (static.ern:231, access_log.ern:176, remote.ern:48), config.ern:194 table. Principles 1, 2. Ask: one case or a case argument.
- C19 Char has no ASCII-letter predicate; config.ern:351 `Char.isAlpha(char) && Char.toCodePoint(char) < 128` used at :347, :442. Function the library lacks, written in the program.
- C20 ern config cannot write a node's limits (only --config-dir, --listen, --peer-dir); guide deployment.md:46 tells a small node to state "limits"; deploy/Containerfile:46-49 sed -i's each ernest.conf and greps back ("the image having sed and no JSON tool"). Ask: --limits.
- C21 Os.Command sets no open-file limit: Smoke.launch (smoke.ern:539-550) `sh -c 'ulimit -n N && exec "$@"'`; Listener's failed-accept test relies on it.
- C22 Address has no == (report §3.10): Process.fromAddress(...) == at 5 code sites (sessions.ern:219, 253; session.ern:370, 382, 405) and 7 test sites (shell.ern:1337-1347, session.ern:1292).
- C23 Os.read's type admits Stderr under a terminal though E.23 says it never comes; session.ern:312-313 faults on a case the library rules out.
- C24 Http.Header(name =, value =) has no shorter form; four modules define `fn header(name, value) = Http.Header(=name, =value)` (connection.ern:357, static.ern:385, shell.ern:216, hosts.ern:314 a test's), ~125 uses; client.ern and smoke.ern write the direct form.

## The round, K over the fixes at 2090d39

Read: the changed lines of `README.md` (67, 69-70, 86, 94), `examples/README.md` (19, 21, 23) and `deploy/README.md` (89, 102, 247), each in its paragraph, and on the pages under `build/doc/ernest_httpd/` the heads of Config, Static, Session, Sessions and Smoke, Config's `Listener` and `reason`, and Static's `serve`, `withoutBodyForHead` and `error`. Tried and kept: the launcher before and after `make`; a fresh `make run`; `CONFIG=` fetching nothing; `make test`; step 6's key that is not the certificate's, every handshake failing with standard error empty; step 11's text word for word; a listener named `localhost`; the restart waiting for its ending session, and the two refusals' lines; the stop's 4004 at once, and a program ignoring `HUP` killed at `hangup`; Smoke's seven refusals and its six checks. Not tried: ernest-lang.org, podman, a CA-signed certificate, and the race of an attach reaching an ending session.

- R1 `session.ern:41` page and `examples/README.md:21`: "What the program started that outlives the hangup, in a process group of its own or ignoring `HUP`, it does not end." A child ignoring HUP (SigIgn in /proc) in the program's process group was gone within 0.5 s of the stop; in the example's `ern shell`, what `Os.run` starts has a process group of its own and was ended with the session too; only what left its group (`setsid`) survived. Shown: `"command": ["sh","-c","(trap '' HUP; exec sleep 3212) & sleep 3213 & setsid sleep 3211 & exec sleep 3215"]`, attach, `{"stop":true}`, `ps`: only `sleep 3211` left. Fix: "what has left the process group it was started in, as `setsid` does".
- R2 `examples/README.md:23` with `README.md:69-70`: in a fresh checkout `CONFIG=copy.json make run` is refused for the access log's directory, then with it made the page stays *connecting*, `/xterm/xterm.js` 404; only after `make xterm` or a plain `make run` does it say *disconnected* with the 403. Fix: the copy served after a first plain `make run`.
- R3 `deploy/README.md:89`: `changes nothing in node`; ern 0.12.0 writes the path given, cut only under the working directory, so the step's line ends `changes nothing in /home/httpd/ernest-httpd/node`.
- R4 Static.error page: "431's, for which that names none"; under 0.12.0 `Http.reason(431)` is `"Request Header Fields Too Large"`. Fix: end at "the phrase is `Http.reason`'s".
- R5 Static.serve page: `/sub/.` and `/sub/./a.b.txt` answered 400; `/.hidden`, `/sub/.b/c.txt`, `/..hidden`, `/%2Ehidden` 404. Fix: "but for `.` and `..`, which answer 400". A link out of the root served, a linked directory 301 then its index.
- R6 `README.md:69-70` "fetching no terminal": nothing has said the example fetches xterm.js, and the log's directory goes unsaid. Fix: "fetching no xterm.js and making no directory for it".
- R7 `examples/README.md:19` "the node then writing": `make run` gives no `--config-dir`, so no node; make then adds `make: *** [Makefile:239: run] Terminated` and exits 2. Fix: "the run then writing ..., and make then `Terminated`".
- R8 Session page "tells every shell whose attach has reached it since the end's code" reads as a time. Fix: "tells the end's code to every shell whose attach has reached it since".
- R9 Static.withoutBodyForHead: "...and as it is for any other method: a response the connection or a host answers itself, before the site serves." Fix: "It is for a response ...".
- E1 Ernest's: `ern config: --listen is not given for a directory that exists` where `--listen` was given. Ask: "--listen cannot be given for a directory that exists".
- E2 Ernest's: `ern config` names a file three ways by the working directory, `/abs/ops/ernest.conf`, `ops/ernest.conf`, `ernest.conf`. Ask: one rule the page states, or the path as given.
