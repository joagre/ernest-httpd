# Findings

The release review of 0.4.0 at `7e5a145`: K, the cold reader, and C, the code reader over the diff since `v0.3.0`, both on Ernest 0.13.0. A line each until it is done, dropped or planned; each reader's whole list stands below the lines.

## The lines

- **K1.** The README's *Building* quotes 0.12's refusal at `make`'s second step, where 0.12 stops at its first, `ern unpack: package.conf: the entry for http names Http, which a library of the toolchain's own provides`. *Fixed: the README quotes 0.12.0's line.*
- **K2.** The README's quick start fails on a fresh clone: `make run` stops until the `http` archive is under `lib/`, a step only *Building* names. *Fixed: the quick start fetches the archive.*
- **K3.** `CHANGES.md`'s 0.4.0 section holds one line, and not what an operator moving from 0.3.0 does. *The release's step 6.*
- **K4.** `VERSION` is 0.3.0, so `make release` names the archive 0.3.0. *The release's step 7.*
- **K5.** `make examples`, which the Makefile's head lists, fails with the status 2 where `examples/` holds no program. *The template's, its issue 30.*
- **K6.** The launcher run with `ERN=` gives the example's shell no `ern`, and the README names only the log's directory and xterm.js as what the launcher needs first. *Fixed: the README names `ern` on `PATH`.*
- **K7.** `CONFIG=path make run` reads a configuration's relative paths from the checkout, and the README does not say so. *Fixed: the target's comment says so.*
- **K8.** `make smoke` takes only a deployment shaped as ernest-lang.org's, and the README does not say so. *Fixed: the target's comment says so.*
- **K9.** The README says nothing of the site's files: `index.html`, `404.html`, a segment beginning with `.`, links followed out of the root, the content types. *Fixed: a README paragraph on the site.*
- **K10.** The README's sentence on an `ERN` not named `ern` took a test to understand. *Fixed: the sentence reworded.*
- **K11.** The example's README leaves out the per-address cap, and that a session counts until it expires. *Fixed: the example's README names the cap.*
- **K12.** A page that rejoins its session shows nothing until the program writes, seen at the socket level. *A known issue.*
- **K13.** `make test` writes into the example site's access log, `build/examples/site/access.log`. *The agent's.*
- **K14.** Ernest's: `ern unpack` checks no manifest's floor, so 0.12's first line names `Http` and not the release. *Line 95 of the language feedback.*
- **K15.** Ernest's: no job fetches a package, though its refusal names the URL and the digest. *Dropped: no principle is at stake, the refusal naming what to fetch as principle 3 asks, and principle 5 holds the toolchain small.*
- **C1.** A configuration's refusal, a session's `cannot start` and the access log's line write a C1 control and a bidirectional control bare on standard error. *Known issue 2, which now names the two lines.*
- **C2.** An empty argument is read as a path: `bin/ernest_httpd ""` says `: cannot read the file: not found`, and the design is silent. *Design §2's sentence, and the agent's.*
- **C3.** A read of the open file that answers `NotFound` or `NotAFile` is answered 404, where §5 answers a refused read 500. *The agent's.*
- **C4.** §2's line by `Io.log` is tested at `cannot listen` alone: the acceptor's test would pass were its line `Io.printlnError`'s. *The agent's.*
- **C5.** §4's refusal of a key that is not the certificate's has no test. *The agent's.*
- **C6.** `session.ern`'s module doc says the reader's read answers `Left(Closed)` where `ern_exec` is killed, where it faults. *Fixed: the comment.*
- **C7.** The comment on `writing` says a write ends by its fault, where §12 has it answer `Left(Closed)`. *Fixed: the comment.*
- **C8.** The comment on `endsItsReaderAndWriterWithIt` says the same. *Fixed: the comment.*
- **C9.** `Static` closes the open file in four places, where one would state §5's rule. *The agent's.*
- **C10.** The open file is `opened` in `Static` and `file` elsewhere, since `Static`'s function `file` takes the name. *The agent's.*
- **C11.** Three string splits do not follow the style guide: `config.ern:1277`, `access_log.ern:260` and its doc example. *The agent's.*
- **C12.** `Smoke.untimed` could be a split, a map and a join. *Dropped: `untimed` holds, and a split by `\n` takes CR LF as one grapheme.*
- **C13.** Ernest's: E.23 does not say that `readForever` faults where the helper fails, as `read` does. *Line 96 of the language feedback.*
- **C14.** Ernest's: no function writes a text in the escape `ern` writes a path in. *Dropped: Ernest's issue 44, which known issue 2 names.*
- **C15.** Ernest's: an open file is told among `Process.owned` by its site's text alone. *Dropped: E.24 has `Process.owned` tell its processes apart by their sites.*
- **C16.** Ernest's: a hole holds a name or a field alone, so 28 `let`s of the diff exist to fill one. *Dropped: Ernest's verdict on its issues 34 and 35, a call alone joined by `<>`.*
- **C17.** Ernest's: a launched `ern run`'s standard error on a pipe carries the time, and nothing asks for it without. *Dropped: design §2 has the time on a pipe, which the end-to-end tests check.*

## The round

K over what `ef0621c` wrote in what a user reads: the README, the example's README and the module pages.

- **R1.** The quick start's sentence says *Building* tells that `make` checks the archive's digest, which *Building* does not. *Fixed: the pointer goes.*
- **R2.** The quick start's `It serves` reads as the `curl` line. *Fixed: `make run` then serves.*
- **R3.** "name a link `ern` to another" took a guess. *Fixed: make a link called `ern`, and name it with `ERN=`.*
- **R4.** The example's README leaves out a program's exit as a session's end, and has a start count toward the four alone, and its per-address cap equals the four. *Fixed: the three ends, the hour's count, and four whatever their addresses.*
- **R5.** The README's smoke comment has a clause with no verb, no word that `redirect-hosts` is not empty, and no place for the Smoke module's page. *Fixed.*
- **R6.** The README says nothing of 0.11, which stops `make` as 0.12.0 does, shown by 0.11.0's release archive. *Fixed: 0.11 and 0.12.*
- **R7.** The paragraph on the site's files leaves out that an extension is compared in its case, that a `404.html` the server cannot read turns every 404 to 500, and that `.jpg` and `.jpeg` are not in the table, which a first user meets. *Fixed: the two sentences, and on the user's word §5's table gains `.jpg`, `.jpeg`, `.gif`, `.webp` and `.pdf`.*
- **R8.** The Session page's sentence on 1011 leaves `or faults` with no clear subject. *Fixed: two sentences.*
- **R9.** Ernest's: a failed TLS verification's text shows Erlang's internals. *Dropped: Ernest's verdict on its issue 48 keeps the host's text for a person to read.*
- **R10.** Ernest's: `ern unpack`'s refusal of a digest names no remedy. *Dropped: the refusal cannot tell whether the archive or the entry is wrong, and names both.*

## The second round

K over what `5229136` wrote since `ef0621c`, the release's note among it, against `v0.3.0` built with `ern 0.12.0`.

- **S1.** The note gives the not-UTF-8 refusal alone, where every refusal of an unreadable configuration is now in words, `not found` where it was `Io.NotFound`. *Fixed: one line for both, with what each was.*
- **S2.** The note says nothing of what `ern 0.13.0` brings an operator: OTP 29, a kernel of 5.3, the operator's own `ern` at 0.13.0, `setcap` again. *Fixed, after Ernest's 0.13.0 note.*
- **S3.** Design §12's type block has `Answered(Either(Io.Error, Os.Output))` where the program has `Answered(Os.Output)`, and the note leaves the change out. *Fixed: the block, and the note's line for a program.*
- **S4.** The Static page lists no content type. *Fixed: `contentTypes`' doc points at §5's table.*
- **S5.** The note's line on errors in words leaves out §12's lines. *Fixed.*
- **S6.** "Where standard error is a file or a pipe" is narrower than §11.2, which leaves the journal's stream unstamped, in the note and the README. *Fixed: neither a terminal nor systemd's journal.*
- **S7.** The note's `key.pem` reads as a file's name. *Fixed: the key's path.*
- **S8.** The not-UTF-8 line gives no former text. *Fixed with S1.*
- **S9.** The note leaves out that `make smoke`'s failed check is in words. *Fixed: a line.*
- **S10.** The note words `Smoke.untimed` as a line's, and the Session page names no way for the writer to end first. *Fixed.*
- **S11.** Ernest's: a failed TLS handshake's text shows Erlang's internals. *Dropped, as R9.*

## K, the cold reader

Defects:

1. README *Building*, line 59: `ern` 0.12 stops `make` at its first step, `ern unpack: package.conf: the entry for http names Http, which a library of the toolchain's own provides`, both on a fresh clone and with the archive under `lib/`, a 0.3.0 operator's first line, which says nothing of a later `ern`. Shown by `ERN=<0.12.0>/bin/ern make` on a fresh clone. Fix: quote the line 0.12 writes, or check `ern --version` before `ern unpack`.
2. README quick start, lines 45 to 53: with `ern` on `PATH`, `make run` on a fresh clone stops with `ern unpack: package.conf: http 0.1.0 is not under lib; download ... to lib/http-0.1.0.tar.gz`. Fix: `mkdir -p lib && curl -fLo lib/http-0.1.0.tar.gz <url>` in the quick start, or a fetch target as `make xterm` is.
3. `CHANGES.md`'s 0.4.0 section holds the launcher's line alone; since `v0.3.0` the floor is 0.13.0 with `http` 0.1.0, 0.12 is refused, a checkout fetches the archive by hand, a file renamed over during its download is served whole, and a renewed certificate is served with no restart. Fix: a *Moving from 0.3.0* paragraph and the lines.
4. `VERSION` is 0.3.0: `make release` writes `build/ernest_httpd-0.3.0.tar.gz`. Fix: 0.4.0 before the archive.
5. `make examples`: `no program under examples/: nothing to build`, status 2, though the Makefile's head lists it. Fix: succeed with nothing to do, or leave it out of this program's list.

Clarity:

6. The launcher with `ERN=` and no `ern` on `PATH` serves the example's shell `cannot start ern: not found`; README line 97 names the log's directory and xterm.js alone. Fix: name `ern` on `PATH` for the shell's command.
7. `CONFIG=path make run` refused `listeners[1].certificate must name a regular file: "tls/cert.pem"` for a configuration elsewhere. Fix: the target's comment says relative paths are read from the checkout.
8. `make smoke HOST=localhost CONFIG=...` refused `redirect-hosts must not be empty: []`; only the Smoke page says it needs a tls listener, a redirect listener, a redirect host and a certificate the system verifies. Fix: a sentence on the README's smoke line.
9. The site's conventions, found by probing: `index.html` for a directory, the root's `404.html`, a segment beginning with `.` answered 404 so `/.well-known/` is never served on a plain or tls listener, links followed out of the root (a link to `/etc/hostname` served 200), and the content types, `.mjs`, `.pdf`, `.webp`, `.md` and `.htm` served as `application/octet-stream`. Fix: a short paragraph on the site's files.
10. README line 61, "what names `ern` by its name reaches that file only where it is called `ern`", held under a test. Fix: "a file not called `ern` builds, but the tests and the example's shell, which run `ern` by name, do not find it; name a link `ern`."
11. `examples/README.md`'s *Running it* gives four at once and ten starts an hour, not `per-address: 4`, and a session counts after its tab closes until it expires.
12. After `{"attached":"joined"}` no output came until a key was typed, so a reloaded page shows an empty terminal; seen at the socket level, not on screen.
13. `build/examples/site/access.log` held about 30 lines of the tests, `GET /?a[]=1` among them, before the first request of `make run`.

Ernest's:

14. `ern unpack` checks no manifest's `ernest` floor: with a floor of 0.14.0, 0.13.0's `ern unpack` asked for the archive and unpacked it, and only `ern build` said `written for ern from 0.14.0`. Ask: every job that reads a manifest checks the floor before its entries.
15. No job fetches a package; `ern unpack` reads no network, as §9.6 of the guide and §11.9 of the report say, though its refusal names the URL and the digest. Ask: a step that downloads and checks.

What held: `make` and `make test`; every curl line of the example's README; the launcher's refusals; 15 broken configurations in §4's forms; the server's lines; a renewed certificate served 95 s after it was written; a file renamed over during its download served whole, one cut in place cut; the log's rotation; the shell's caps and closes; a reload in Chromium rejoining its session; the stops; a node's `ernest.pid`, `ern reload` and an attached shell; the archive with `lib/http`, its install, uninstall and launcher through a link; `make release` refusing a candidate `ern`. Not checked: 0.11, `cannot accept`, a 1011 fault, a failed append, setcap, podman, `Extend`, a rebuild after `ern` changes.

## C, the code reader

Read: the diff from `v0.3.0` to `7e5a145`, each changed declaration whole with its callers, and the declarations 0.13.0's note touches. No `foreign fn`; nothing loops on a `Left` 0.13.0 answers where it faulted.

Defects:

1. `config.ern:614` to `618`, `shown`: 0.13.0's `Json.encode` writes U+0080 to U+009F and §2.1's fourteen characters as themselves (G.6), so a refusal writes them bare, as do `session.ern:181`'s `cannot start` and `access_log.ern:100`'s line. Shown by a `root` of `"/no/such\u009b31mred‮evil"`. Fix: `shown` escapes them, and §4 says so.
2. `ernest_httpd.ern:50`: `bin/ernest_httpd ""` says `: cannot read the file: not found`, status 1, the empty path `NotFound` at 0.13.0. Fix: refuse it with the usage line, or a sentence in §2.
3. `static.ern:313` to `315`: `readAt`'s `Left(NotFound)` or `Left(NotAFile)` goes through `unserved` to 404, where §5 answers a file the file system refuses to read 500. Fix: `answered`'s `Left` to `refused`.

Tests:

4. `listener.ern:742` to `751`, `retriesAtTheLimit`, compares `Smoke.untimed(line)` alone. Fix: compare `untimed(line) != line` too, as `refusesStarts` does.
5. §4's refusal of a key that is not the certificate's has no test, though it holds (`k2.pem: not the certificate's key`, status 1). Fix: a mismatched key in `refusesStarts`.

Comments:

6. `session.ern:31` to `37`: the reader ends by `Left(Closed)` "as where Ernest's helper `ern_exec` is killed"; a probe that kills `ern_exec` has `Os.readForever` fault with `the runtime's helper ern_exec failed`, the 1011 holding. Fix: "or faulting where `ern_exec` fails".
7. `session.ern:233` to `238`, on `writing`: "it ends by the write's fault", where §12 and E.23 answer `Left(Closed)`, dropped by `waitedOut`, the writer returning at `WriterSessionEnded`. Also line 337's `a write that faulted` could name a kill, and lines 79 and 80 of `SessionMsg`'s doc are wrapped into a stub line.
8. `session.ern:1546` to `1549`, on `endsItsReaderAndWriterWithIt`: the same as 7.

Clarity:

9. `static.ern:275`, `297`, `305` and `314` close the open file, and `withoutBody` too; one close in `file` after `answered`, but for `Pieces`, states §5's rule once.
10. The open file is `opened` in `Static`, breaking the pun of `Pieces(file = opened)`, and `file` in `Connection` and `Body`, since `Static`'s function `file` takes the name. Fix: rename the function.
11. `config.ern:1277` is 201 columns, split twice and the rest left whole; `access_log.ern:260` to `263` is 105 columns after its split; the doc example at `access_log.ern:24` splits a short string. Fix: bind the requests first.
12. `smoke.ern:621` to `652`, `untimed`, could be `String.join(List.map(String.split(text, "\n"), timeDropped), "\n")`, though `split` takes CR LF as one grapheme.

Ernest's:

13. E.23's paragraph on the helper's failure names `read` and not `readForever`, which faults the same, a probe shows.
14. No library function writes a text in the escape `ern` uses: `Json.encode` writes the C1 controls and the fourteen bare, and `Static`'s `escaped`, `escapedChar` and `isBreaking`, about 25 lines, rebuild §11's `\xHH`.
15. An open file is told among `Process.owned` by its site's text, `"Fs.open"`, a helper written twice (`static.ern:803`, `connection.ern:1495`). Ask: a resource's kind in `Process.Status`.
16. A hole holds a name or a field (§2.5): about 28 `let`s in the diff exist to fill one, `Io.errorText` 12 of them, and six chains of literals and calls stay chains.
17. A launched `ern run`'s standard error on a pipe always carries the time (§11.2), so a deployed module exports `Smoke.untimed`, about 35 lines, for the end-to-end tests.
