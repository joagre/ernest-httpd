# Changes

Each release's note, newest first, from the first release on. Between releases, the first section says what the next release will change. In the repository, `docs/release.md` says what a section holds and when it is written.

## 1.0.1, unreleased

Nothing yet.

## 1.0.0, 2026-12-31

The tenth release, built and installed with `ern 1.0.0`, where 0.8.0 was with `ern 0.17.1`, and with the package `http` 0.6.0, where 0.8.0 had 0.5.0. It closes two holes that every earlier release has: a visitor to a site with a `shell` could make the server take far more memory than the visitor sent, and a key or an access log could stand where the redirect listener serves it. With `ern 1.0.0` it closes a third, in Ernest, which a visitor cannot use.

From this release on, every later 1.x release keeps what you build on the server: the configuration's members, the command line, the `listening on` line, the access log's line, the client's interface, the exit statuses, the orderly stop at the termination signal, a renewed certificate served without a restart, the log's rotation by a rename, and the server's place under `PREFIX`. The README's *What a release keeps* says what that means and what is not promised: §1.

**Moving from 0.8.0.** What an operator of 0.8.0 changes:

- Where your site has a `shell`, set `shell.message-limit` to 4096 until you install 1.0.0, and start 0.8.0 again. Every release before this one parsed any text of up to that many bytes that came on the shell's path. The client needed no session, so none of the shell's caps applied. While the limit is 4096, a visitor cannot paste more than 4096 bytes at once. 1.0.0 closes the connection with 1008 at a text of more than 1024 bytes and does not parse it, so put the limit back as you start 1.0.0, where it bounds the keys: §11.
- Look whether a `tls` listener's `key` or the `access-log` stands under `.well-known/acme-challenge`, below a redirect listener's `acme-challenge`. Every release before this one took it there, and served it over plain HTTP to anyone who asked for its name. If your key stood there, take it as read by others, and get a new certificate with a new key. 1.0.0 refuses it at the start: `listeners[0].key must not stand under what acme-challenge serves`. A key elsewhere in the `acme-challenge` directory was not served, and is taken: §4.
- Before you stop 0.8.0, look through your configuration for what else 1.0.0 refuses at the start and 0.8.0 took: an `access-log` that is a listener's certificate or key, into which the log's lines were written; and one that names a named pipe or a socket, which got none of its lines. `/dev/stdout` names one where the server's output is piped or goes to systemd's journal, so name a file in its place. A device, such as `/dev/null`, is taken as before: §4.
- To try the configuration while 0.8.0 still serves, unpack 1.0.0's archive, which stands with its checksum at https://github.com/joagre/ernest-httpd/releases. Run `make` there. Then run its `bin/ernest_httpd` by its path, both under `ern 1.0.0`, first on `PATH` or named by `ERN=path/to/ern`, as the server's user and in the directory the server runs in, over a copy of the file whose listeners have free ports. A configuration that is refused is said with its rule, and one that is taken gets a `listening on` line for each listener. Then stop it. A request made to it meanwhile is a line of the access log the file names.
- The server needs `ern 1.0.0` or a later 1.x release, and an operator attaches to it with an `ern` of the same minor release, 1.0.x. With the configuration right, stop 0.8.0, run `make install` from the archive under that `ern`, and start the server again under it, its unit's `PATH` or `ERN` naming it. In a checkout moved from 0.8.0, fetch `http` 0.6.0 into `lib/` as the README's *Building* says, and remove `lib/http` before `make`.
- `ern 1.0.0` closes a hole in Ernest's file functions that every release of this program before this one has: another user of the machine who may write in the site's directory could stop the server from serving any file until it was started again. A visitor cannot use it. Ernest published it as [GHSA-xj6c-4c28-grvw](https://github.com/ernest-language/ernest/security/advisories/GHSA-xj6c-4c28-grvw). If you cannot move yet, 0.8.0 installed again under `ern 0.17.2`, by `make install` from its own archive, and started again, is closed too.
- `make smoke` types the line you give into the shell and looks for the answer you give, `LINE='1 + 2' ANSWER='3 : Int'`, and needs both where the configuration has a `shell`. It typed `1 + 2` and looked for `3 : Int` whatever the shell ran, so it failed over a working shell that runs another program than `ern shell`. An installation's smoke test takes the two after the configuration's path. The answer has 15 seconds to come, where it had 5: §13.

The other changes, each where the design holds it:

- The design says what each member of `shell` means, and that `limits.request-line` bounds each header's line as it does the request line. A request with one longer header, such as a large cookie, is answered 431, as before: §4.
- A certificate and a key written over a `tls` listener's files are served from the next handshake on, where it took up to 2 minutes, so `make smoke` can run right after a renewal: §2. A named pipe put in place of either file fails the handshakes, where it kept the listener from accepting anyone.
- A handshake that cannot open the certificate or the key at the limit of open files is said, `a handshake failed: /etc/site/cert.pem: too many open files`: §6.
- A visitor's session ends as its program exits. It stayed, and counted toward the caps, while a job the visitor had left behind held the terminal: §12.
- `cannot listen on` says what is wrong with an address or a name it cannot take, `cannot listen on 127.1:8080: the host "127.1" is not an address written in four numbers`, where it said `invalid argument`: §2.
- A configuration that is not JSON is refused with the character between double quotes, `is not JSON: unexpected "o" at line 1, column 2`, where it stood between single ones: §4.
- `make` takes an `ERN` that begins with `~`, `make ERN=~/opt/ernest/bin/ern`, from a shell that leaves the `~` in it, as zsh and dash do: §13.
- `make install` and `make uninstall` take a `DESTDIR`, for one who builds a package: `make install DESTDIR=stage` puts the launcher at `stage/usr/local/bin/ernest_httpd`, and the staged installation runs from wherever it is moved. A `DESTDIR` was accepted without a word, and the installation went under `PREFIX` itself. One set in your environment now takes effect: §13.
- `make` with no `ern` it can run says which release it needs, where Ernest is found and how to name another `ern`. It said `make: ern: No such file or directory`.
- `make smoke` passes `HOST` and `CONFIG` on as you write them, and refuses a line feed in any value it takes. A `$` or a quote in either was read by `make` and the shell: §13.
- `make xterm` fetches a script again when the Makefile names another release of it. It kept the one that was there. A checkout or an unpacked archive filled before this release fetches once more: §13.
- A server one of whose parts ends early says which, `a listener ended: `, before it stops the others. It said so only after the stop, which a visitor's shell could hold up for minutes: §2.
- The example's page says `connecting` again, and not `connected`, at the first key after a paste it refused before its shell was attached.
- The README has a whole unit for systemd: *Under a service manager*.
- The README says who may write in the directories of the certificate, the key and the access log: *Under a service manager*.
- A program that calls the modules: `AccessLog.Flush` and `Sessions.Stop` carry an `Address(Unit)`, to which `Unit` is sent, where they carried a `Reply(Unit)`; and `Shell.ReaderMsg` has no `ShellEnded`, `Session.ReaderMsg` no `ReaderSessionEnded` and `Session.WriterMsg` no `WriterSessionEnded`; and `Smoke.Paths` has a `line` and an `answer`: §8, §11, §12, §13.

## 0.8.0, 2026-12-28

The ninth release, built and installed with `ern 0.17.1`, where 0.7.0 was with `ern 0.16.0`, and with the package `http` 0.5.0, where 0.7.0 had 0.4.0. It refuses a configuration under which the site would serve its own key or log, holds a request to 100 headers, and says each handshake that fails over a certificate or a key of its own. A page that comes back to its shell finds the terminal at its own size and the session's time begun again.

**Moving from 0.7.0.** What an operator of 0.7.0 changes:

- The server needs `ern 0.17.0` or a later release, and an operator attaches to it with an `ern` of the same minor release, 0.17.x, since a node of 0.17.0 and one of 0.16.1 do not connect, as Ernest's 0.17.0 note says. `ern 0.16.1` stops `make` with a line that names both releases, as the README's *Building* says.
- Until you install 0.8.0, lower `limits.connections` and `limits.headers`, and start 0.7.0 again. A head may now hold 100 headers, and one of more is answered 431, where only their bytes were limited. A header takes memory beside its bytes, so on 0.7.0 or an earlier release a client that opens many connections, and sends each a head of many small headers, takes far more of the server's memory than it sends: §6.
- Before you stop 0.7.0, look through your configuration for what 0.8.0 refuses at the start and 0.7.0 took: a `tls` listener's `key` or the `access-log` under `root`, where the site served it to anyone who asked by its name; an `access-log` that ends in `/`, which no line was written to; a `content-types` name that no file's extension can match, such as `.tar.gz`, or two that differ in case alone; a `canonical-host` or a redirect host with the port 0, a port past 65535, a `%` or more than a port after an IPv6 address's `]`; and an origin of `shell.origins` with a `%`. If your key stood under `root`, take it as read by others, and get a new certificate with a new key: §4.
- To try the configuration while 0.7.0 still serves, unpack 0.8.0's archive, which stands with its checksum at https://github.com/joagre/ernest-httpd/releases. Run `make` there. Then run its `bin/ernest_httpd` by its path, as the server's user and in the directory the server runs in, over a copy of the file whose listeners have free ports. A configuration that is refused is said with its rule, and one that is taken gets a `listening on` line for each listener. Then stop it. A request made to it meanwhile is a line of the access log the file names.
- Where your site has a `shell`, put `frame-ancestors 'none'` in the `Content-Security-Policy` of your configuration's `headers`, if it is not there. Without it a page of another site can hold your shell's page in a frame its reader does not see, and what that reader types goes to the shell. The example's configuration had no such line, so a site that began as a copy of it lacks it. A browser that holds the page keeps the old policy until it asks for the page again: §11.
- Where your `shell.command` runs a container, read the README's *A shell under podman*, whose rules for the wrapper were too few. Under a wrapper that removes the container at the hangup and the termination signal alone, a visitor who types Ctrl-P and Ctrl-Q leaves the container running, and no cap or deadline counts it. ernest-lang.org's wrapper keeps the rules.
- Where `AmbientCapabilities=CAP_NET_BIND_SERVICE` gives the server its ports and your `shell.command` runs no container, begin the command with `setpriv --ambient-caps=-all --inh-caps=-all`. Each visitor's program could otherwise listen on a port below 1024.
- With the configuration right, run `make install` from the archive under the new `ern`, 0.17.0 or later, and start the server again. Until then that `ern` refuses the installed 0.7.0 and names the one that built it, `compiled by ern 0.16.0, and this is ern 0.17.1; ern build compiles it again`, as the README's *Running* says: design §13.
- In a checkout moved from 0.7.0, fetch `http` 0.5.0 into `lib/` as the README's *Building* says, and remove `lib/http` before `make`; `lib/http-0.4.0.tar.gz` may go too. Until `lib/http` is removed, `ern unpack` says `the entry for http says 0.5.0, and lib/http holds 0.4.0; remove it, and ern unpack puts 0.5.0 there`.
- If root unpacked the archive of 0.7.0 or an earlier release with `tar`, remove that directory. Its files name the user who made the archive, and root's `tar` keeps the owner: the machine's user `jocke` where it has one, and otherwise the user number 1000, or for 0.1.0 the number 1001. That user, and the group `jocke` or number 1001, can change what root runs at the next `make` there. `ls -l` in the directory shows the owner.
- If another user changed a file there before root ran `make`, root has run that user's code, and no install undoes it. Otherwise `make install` from 0.8.0's archive replaces the installation whole. Every file of that archive is root's. A directory that a user other than root unpacked is that user's own, and may stay: §13.

The other changes, each where the design holds it:

- A request whose path holds a name longer than the host holds, or is longer as a whole, answers 404, as a path that names no file does. 0.7.0 built under `ern 0.16.1` answers it 500 and writes a line on standard error: §5.
- A line that names a file of the site writes each format character of its path as its bytes, `\xE2\x80\x8B` for U+200B, as it writes a control character. It wrote only the bidirectional controls so: §5.
- An IPv6 address with more than a port after its `]`, such as `[::1]8080`, is no host. A request that names one answers 400, and a configuration that names one is refused. The host was read as `::1]8080`: §4, §6.
- A configuration that names a member twice is refused at the name's second place, `the member "root" named again at line 1, column 18`, where it named the object's, `the member "root" named twice in the object at line 1, column 1`: §4.
- Where a renewed certificate or key cannot be read or is refused, the server says each handshake that fails over it, `a handshake failed: /etc/site/key.pem: permission denied`, where it wrote nothing: §2, §6.
- A `tls` listener whose certificate does not decode is refused at the start with `cannot listen on` and `cert.pem: no certificate`, where it listened and every handshake failed: §2.
- A `tls` listener whose key file holds an `ENCRYPTED PRIVATE KEY` block with no encrypted key in it is refused at the start with `cannot listen on` and `key.pem: not a key`, where it was the host's raise, naming no file: §2.
- A configuration that is not JSON for a character the eye does not see, such as a second byte-order mark, is refused with the character's escape, `is not JSON: unexpected '\u{FEFF}' at line 1, column 1`, where it stood as itself between the quotes: §4.
- `make test`, `make install`, `make release` and `make format` refuse a checkout where git tracks a symbolic link or a submodule, or a file under `src/`, `examples/` or `assets/` whose name holds anything but ASCII letters, digits and `. _ - + @ = ,`: §13.
- `make xterm`, which the first `make run` runs, checks each archive it fetches against a digest the Makefile pins, by `sha256sum`: §13.
- A file's extension is compared in ASCII case, so `photo.JPG` is served as `image/jpeg` and `INDEX.HTML` as a page. Both were served as `application/octet-stream`, which a browser saves: §5.
- A request with `If-None-Match` is answered with the file, whatever its `If-Modified-Since`. The server writes no `ETag`, so such a request comes from a browser that has the page from another server, and it was answered 304 where the file was no newer: §5.
- The `listening on` and `cannot listen on` lines write an IPv6 address in brackets, `listening on [::1]:8080 (plain)`: §2.
- A server whose access log's or sessions' process ends says `the access log ended: ` or `the sessions ended: ` and the reason, and ends with the status 1, as it does for a listener. It ran on without: §2.
- A refusal of `shell.origins` says what an origin is, and one of a `content-types` or a `headers` member names it as `content-types[".md"]`, where it was `content-types..md`: §4.
- A page that joins a live session, as a reloaded one does, has the session's terminal set to its own size. The terminal kept the size it had until the page's next resize: §12.
- A join moves a session's end, as a key and an extend do. A page that joined after the warning was told no warning and cut off at the end's time: §12.
- The client's `limits` holds `messageLimit`, `shell.message-limit` in bytes, and `keys` of more bytes throws a `RangeError` and sends nothing. The connection closed with 1009, which the page was told as `lost`. A page that lets a visitor paste checks the limit, or catches the error: §14.
- The example's page says when a paste is larger than `shell.message-limit` and was not sent.
- A listener that has met the limit of open files accepts again a second later. It waited out `timeouts.idle` first, so a burst of connections, opened and closed at once, kept new visitors out for that time: §7.
- A listener whose listening socket has ended says `cannot accept: closed` and ends the server with the status 1, for the service manager to start again. It wrote the line each `timeouts.idle` and served nobody: §7.
- An empty line that a client sends after a request is waited past as an idle connection. It was answered 408 after `timeouts.head`: §6.
- The 426 of the shell's path carries `Connection: Upgrade, close`, as RFC 9110 asks, and an HTTP/1.0 request whose `Connection` lists both `close` and `keep-alive` closes the connection: §6.
- The smoke test prints each check's line as the check ends, and a check of the shell that fails stops the session it started: §13.
- The example's Restart starts a new session though another tab has taken the old one over, where it joined that one.
- A program that calls the modules: `AccessLog.LogMsg` is `Append` of an `AccessLog.Entry`, or `Flush`, and `AccessLog.line` takes an `Entry` and answers a `String`; `Smoke.checks` takes a `Smoke.Deployed` and answers checks that are yet to run; `Smoke.launch` and `Smoke.terminate` take the milliseconds last; `Session.Attach` carries the size and `Session.Ending` its reply alone; and `Static.site` is given its extensions in ASCII lower case: §4, §5, §8, §12, §13.
- `make release` refuses a `VERSION` that ends in `-dev`, which a checkout between releases now holds: §13.
- `make install` refuses a `share/doc/ernest_httpd` under the prefix where no `lib/ernest_httpd` stands, `PREFIX/share/doc/ernest_httpd is there already and is not this program's`, where it replaced it: §13.
- An installation is readable by every user, whatever mask `make install` runs under, and holds the license of the package `http`, as the archive does: §13.

## 0.7.0, 2026-12-23

The eighth release, built and installed with `ern 0.16.0`, where 0.6.0 was with `ern 0.15.0`, and with the package `http` 0.4.0, where 0.6.0 had 0.3.0. The server answers as 0.6.0 does but for the words of some refusals and a byte-order mark it now reads past.

**Moving from 0.6.0.** What an operator of 0.6.0 changes:

- The server needs `ern 0.16.0` or a later release, and an operator attaches to it with an `ern` of the same minor release, 0.16.x, since a node of 0.16.0 and one of 0.15.0 do not connect, as Ernest's 0.16.0 note says. A shell of 0.15.0 is refused as unreachable, and the server's standard error names the cause, `the peer … was refused: it stands on another floor, …`. Erlang/OTP stays 29. `ern 0.15.0` stops `make` with a line that names both releases, as the README's *Building* says.
- Run `make install` from 0.7.0's archive under `ern 0.16.0`, and start the server again. Until then `ern 0.16.0` refuses the installed 0.6.0, `compiled by ern 0.15.0, and this is ern 0.16.0; ern build compiles it again`, as the README's *Running* says: design §13.
- In a checkout moved from 0.6.0, fetch `http` 0.4.0 into `lib/` as the README's *Building* says, and remove `lib/http` before `make`; `lib/http-0.3.0.tar.gz` may go too. Until `lib/http` is removed, `ern unpack` says `the entry for http says 0.4.0, and lib/http holds 0.3.0; remove it, and ern unpack puts 0.4.0 there`.

The other changes, each where the design holds it:

- A configuration that names a member twice is refused with the place of the object that names it, `the member "root" named twice in the object at line 1, column 1`, where it was `the member "root" named twice`. One that is not JSON quotes a character as Ernest writes one, `is not JSON: unexpected 'o' at line 1, column 2`, where it was ``is not JSON: unexpected `o` at line 1, column 2``: §4.
- A configuration, or a page's message to the shell, that opens with a byte-order mark is read past it, as Ernest's `Json` now reads one, where it was refused as `is not JSON: unexpected byte 0xEF at line 1, column 1` or closed with 1008: §4, §11.
- A `tls` listener whose key file holds an encrypted key, or a `PRIVATE KEY`, `RSA PRIVATE KEY` or `EC PRIVATE KEY` block that does not decode, is refused at the start with `cannot listen on` and `key.pem: not a key`, where it was the host's `key.pem: wrong_password`, or `function_clause` with no file named: §2.
- Where a file or a program is not there, the server says Ernest's `no such file or directory`, where it said `not found`: a configuration's `cannot read the file: no such file or directory`, an access log's append, and a session's program that cannot start: §4, §8, §12.
- In a checkout where git does not answer, as with no `git` on `PATH`, `make release` refuses before its tests and `make test` before its build, each in its own name, `make test in a checkout asks git which files it tracks, and git did not answer`. `make release` stopped at the shell's `git: not found` with no words of its own, and `make test` ran every test before the documents' check failed: §13.
- `make test` in a directory with `tools/` and no `.git` refuses before its build, where it refused after it, so that in GitHub's source download, which has no `lib/`, it no longer sends you to download `http` for a run it then refuses. Each of its refusals comes first under `make -j` too: §13.

The design's diff is `git diff v0.6.0..v0.7.0 -- docs/design.md`.

## 0.6.0, 2026-12-20

The seventh release, built and installed with `ern 0.15.0`, where 0.5.1 was with `ern 0.14.2`, and with the package `http` 0.3.0, where 0.5.1 had 0.2.0. The server answers as 0.5.1 does but for the words of two refusals of a configuration.

**Moving from 0.5.1.** What an operator of 0.5.1 changes:

- The server needs `ern 0.15.0` or a later release, and an operator attaches to it with an `ern` of the same minor release, 0.15.x, since a node of 0.15.0 and one of 0.14.2 do not connect, as Ernest's 0.15.0 note says. A shell of 0.14.2 is refused as unreachable, and the server's standard error names the cause, `the peer … was refused: it stands on another floor, …`. Erlang/OTP stays 29. An older `ern` stops `make` with a line that names both releases, as the README's *Building* says.
- Run `make install` from 0.6.0's archive under `ern 0.15.0`, and start the server again. Until then `ern 0.15.0` refuses the installed 0.5.1, `compiled by ern 0.14.2, and this is ern 0.15.0; ern build compiles it again`, as the README's *Running* says: §13.
- In a checkout moved from 0.5.1, fetch `http` 0.3.0 into `lib/` as the README's *Building* says, and remove `lib/http` before `make`; `lib/http-0.2.0.tar.gz` may go too. Until `lib/http` is removed, `ern unpack` says `the entry for http says 0.3.0, and lib/http holds 0.2.0; remove it, and ern unpack puts 0.3.0 there`: §13.

The other changes, each where the design holds it:

- The release's archive carries `http` 0.3.0, whose `ebin/http_head.beam` no longer holds the directory of the machine that built it: §13.
- A configuration that is not JSON is refused in Ernest's words after `is not JSON: `, ``is not JSON: unexpected `o` at line 1, column 2``, where it was `is not JSON: line 1, column 2: "o" was not expected`: §4.
- A configuration that names a member twice is refused as `the member "port" named twice`, where it was `names the member "port" twice`: §4.
- `make release` in a directory with `tools/` and no `.git`, as a tree of `git archive` or GitHub's source download is, refuses first in its own words, `make release runs in a checkout of the repository; this directory has no .git`, where it ran every test before the documents' check failed: §13.
- `make test` in a directory with `tools/` and no `.git` refuses after its build and before any test, `make test runs in a checkout of the repository; this directory has no .git`, where it ran every test before the documents' check failed: §13.
- `make release` refuses a `PATH` that finds no `sha256sum` before its tests, `make release writes the archive's checksum with sha256sum, which is not on PATH`, where it failed at its last step and left an empty checksum beside the archive: §13.
- In a checkout where git does not answer, as with no `git` on `PATH`, `make install` refuses before it installs anything, `make install in a checkout asks git which files it tracks, and git did not answer`, where it installed without the documents under `examples/` and `assets/` and exited 0: §13.

The design's diff is `git diff v0.5.1..v0.6.0 -- docs/design.md`.

## 0.5.1, 2026-12-15

The sixth release, a patch, built and installed with `ern 0.14.2`, where 0.5.0 was with `ern 0.14.0`. The server answers as 0.5.0 does, and no configuration, script or program of 0.5.0 changes.

**Moving from 0.5.0.** What an operator of 0.5.0 changes:

- To move to 0.5.1, run `make install` from this release's archive and start the server again. Under `ern 0.14.2` the install compiles nothing again. Under `ern 0.14.0`, still the least release the server needs, or `ern 0.14.1`, it compiles every module again: §13.
- An `ern` refuses a module another build compiled. So once the `ern` under an installed server is replaced, run `make install` under the new one, from the archive of the release the server runs, and start the server again. An installation of 0.5.0 moves to `ern 0.14.2` the same way. The README's *Running* says more.
- An operator's own `ern` can stay at 0.14.0 or 0.14.1 and still attach a shell to a server on 0.14.2. The installation's smoke test needs the `ern` that built the installation.

The other changes, each with the design's section where one holds it:

- `make release` in a directory without `tools/`, as an unpacked archive is, refuses first in its own words, `make release runs in a checkout of the repository; this directory has no tools/`, where it refused in `make test`'s: §13.
- `Static.Response` is a new name for `#(Http.Response, Static.Body)`, a response with its body beside it. A program that writes out the tuple still builds: §5.
- In a checkout, 0.5.0's `make test` fails one case on `ern 0.14.1` and later, `waits out a write past its deadline`. The fault was the case's and not the server's, and this release's `make test` passes on `ern 0.14.0` and later.

The design's diff is `git diff v0.5.0..v0.5.1 -- docs/design.md`.

## 0.5.0, 2026-12-13

The fifth release, built and installed with `ern 0.14.0`, where 0.4.0 was with `ern 0.13.0`, and with the package `http` 0.2.0, where 0.4.0 had 0.1.0. An operator, a script that reads the access log, and a program of 0.4.0 each change, as below.

**Moving from 0.4.0.** What an operator, a script or a program of 0.4.0 changes:

- It needs `ern 0.14.0` or a later release, for the server and for the `ern` an operator attaches to it with, since a node of 0.14.0 and one of 0.13.0 do not connect, as Ernest's 0.14.0 note says. Erlang/OTP stays 29. The server is installed again from its archive, since an `ern` refuses a module another build compiled: §13.
- A checkout fetches `http` 0.2.0 into `lib/` before `make`, where it fetched 0.1.0, as the README's *Building* says. A checkout of 0.4.0 removes its `lib/http` first, as `ern unpack` then says. The release's archive carries the package: §13.
- The access log writes `-` as a line's size where no byte of a body went, as Common Log Format does. A 301, a 304, a 101 and a `HEAD`'s answer are among them. It wrote `0` before, so a script that sums the sizes now meets `-`: §8.
- A program that calls the modules writes `Option` wherever it wrote `Optional`, `Config.host`, `Hosts.decide` and `Smoke.checks` among them, and its own `package.conf` names `http` 0.2.0: §4, §5, §6, §8, §9, §10.

The other changes, each where the design holds it:

- An installation runs the smoke test with no archive and from any directory, `ern run --package-dir PREFIX/lib/ernest_httpd PREFIX/lib/ernest_httpd/build/ernest_httpd/smoke.erc HOST CONFIG`, with the host and the configuration's path that `make smoke` takes: §13.
- Under `sudo`, `make install` leaves the compiled modules, the program's and each package's, and the documents owned by root. Before, they kept the owner of the files they were copied from. A document that cannot be copied now fails the install, where it was left out before: §13.
- The archive and the installation leave out `assets/social.png`, the repository's social preview, which GitHub takes from its settings: §13.
- The example's shell page says *the terminal is missing: make xterm fetches it* until xterm.js is fetched. It said *connecting* for ever before. The example's README says so.

The design's diff is `git diff v0.4.0..v0.5.0 -- docs/design.md`.

## 0.4.0, 2026-12-06

The fourth release, built and installed with `ern 0.13.0`, where 0.3.0 was with `ern 0.12.0`, and with the package `http` 0.1.0, which holds the HTTP the server reads and writes. An operator, a script that reads the server's lines, and a program of 0.3.0 each change, as below.

**Moving from 0.3.0.** What an operator or a program of 0.3.0 changes:

- It needs `ern 0.13.0` or a later release, under the server's prefix and the operator's own alike, since a node of 0.13.0 and one of 0.12.0 do not connect, on Erlang/OTP 29 and, on Linux, a kernel of 5.3 or later, as Ernest's 0.13.0 note says; the server is installed again from its archive, and a `setcap` on the BEAM binary done again for the new OTP: §13.
- A checkout fetches the `http` archive into `lib/` before `make`, as the README's *Building* says; the release's archive carries it: §13.
- Every line the server says on standard error, but the usage and a configuration's refusal, begins with its time where standard error is neither a terminal nor systemd's journal, and an error stands in words, `cannot listen on 127.0.0.1:8080: address already in use` where it was `Io.Other("address already in use")`: §2, §5, §6, §7, §8, §12.
- A configuration the server cannot read is refused with the error in words, `cannot read the file: not found` where it was `Io.NotFound`, and `cannot read the file: not UTF-8` where it was `it is not UTF-8`: §4.
- A failed check of `make smoke` writes its error in words, `failed: connection refused`: §13.
- A `tls` listener whose key is not its certificate's is refused as it starts, with `cannot listen on`, the address, the port, the key's path and `: not the certificate's key`, and the status 1, where it started and failed every handshake: §2, §4.
- A program that calls the modules: `Config.reason` is `Config.errorText`, a `Static.Body`'s `Pieces` carries the file open, which the connection closes and `Static.withoutBody` closes too, `Session.SessionMsg`'s `Answered` carries an `Os.Output`, and the program's own `package.conf` names `http` 0.1.0: §4, §5, §12, §13.

The other changes, each where the design holds it:

- A certificate and a key written over a `tls` listener's files are served within 2 minutes, with no restart: §2.
- A file is read through one open, so that one renamed over during its download is served whole as it was opened, its `Content-Length` and `Last-Modified` describing the bytes sent: §5, §6.
- A file that fails to be described or read once it is open answers 500, as every refused read does, where a read that answered `NotFound` or `NotAFile` answered 404: §5.
- An empty argument is refused with the usage line and the status 2, as a word that begins with `-` is, where it was read as a configuration's path: §2.
- The launcher's refusal of an `ern` it cannot run names the remedy, `ernest_httpd: cannot run ern: put ern on PATH, or name it with ERN=`: §13.
- The built-in table of content types gains `.jpg` and `.jpeg` as `image/jpeg`, `.gif`, `.webp` and `.pdf`: §5.
- `Smoke.untimed` is new: a text with the time `Io.log` writes dropped from each of its lines, for a test that reads a launched server's standard error: §13.

The design's diff is `git diff v0.3.0..v0.4.0 -- docs/design.md`.

## 0.3.0, 2026-11-30

The third release, built and installed with `ern 0.12.0`, as 0.2.0 was. It serves any static site, ernest-lang.org's deployment having moved to Ernest's repository: a configuration, a script that reads the server's lines, and a program of 0.2.0 each change, as below.

**Moving from 0.2.0.** What an operator or a program of 0.2.0 changes:

- ernest-lang.org's deployment is no longer in this repository: its steps and files are at https://github.com/ernest-language/ernest/tree/main/site/deploy, and `make smoke` takes `CONFIG=`, the deployed configuration's path, beside `HOST=`: §13.
- A configuration whose `access-log` is empty, whose `shell.command` begins with an empty program, or whose `headers` name one header twice in ASCII case is refused: §4.
- Each listener's line ends with its kind, `listening on 127.0.0.1:8080 (plain)`, and a listen that fails is said as `cannot listen on 127.0.0.1:8080: ` and the error: §2.
- A program that calls the modules: `Static.serve`, `Static.error`, `Static.methodNotAllowed`, `Static.withoutBody`, `Static.withoutBodyForHead`, `Hosts.Answer` and `Client.serve` carry a `Static.Body`, `Whole` or `Pieces`, where they carried `Bytes`, `Connection.Told` is `Upgraded` alone, and `Smoke.launch` takes the listeners' kinds where it took their count: §5, §6, §9, §13, §14.

The other changes, each where the design holds it:

- The server serves one static site and, where its configuration has a `shell`, a program for each visitor: §1.
- A file larger than 64 KiB is read and written a piece at a time, so that a connection holds at most a piece, and a client that stops reading is closed within the write deadline: §5, §6.
- A file is served to the size its `stat` read, one grown since its `stat` included: §5.
- `Static.piece`, the bytes a file is read and written in, and `Static.pathLine`, the line a file's failure is said in, are new: §5.
- A later piece that cannot be read, or that the file no longer holds, cuts the download and is said on standard error as the path and the error: §6.
- A path the server writes on standard error has its Arabic letter mark, U+061C, written as its bytes, as its other bidirectional controls are: §5.
- The stop ends every connection but a shell's at once, so that each response under way is cut where it stands and the stop waits for none: §7.
- A configuration that is not UTF-8 is refused as `cannot read the file: it is not UTF-8`, where every byte was written: §4.
- A session's reader waits on its program without a deadline, and a program whose process has ended closes its session with 1011: §12.

The design's diff is `git diff v0.2.0..v0.3.0 -- docs/design.md`.

## 0.2.0, 2026-11-29

The second release, built and installed with `ern 0.12.0`, from Ernest's archive `ern-0.12.0.tar.gz`, where 0.1.0 was built with `ern 0.9`: a configuration, a deployment and a program of 0.1.0 each change, as below.

**Moving from 0.1.0.** What an operator or a program of 0.1.0 changes:

- Ernest is installed anew, `ern 0.12.0`, the release `package.conf` names, from its archive under the server's prefix and the operator's own, since a node runs only what its own `ern` compiled: https://github.com/joagre/ernest-httpd/blob/v0.2.0/deploy/README.md, *Ernest and the server* and *Looking in*.
- `make install PREFIX=` from this release's unpacked archive replaces an installation of 0.1.0 directly, whole, with no `make uninstall` before it: design §13.
- A configuration directory made before Ernest 0.11, the server's `node/` and the operator's own among them, loses the node's own `public-key` from its `ernest.conf`, which `ern 0.12.0` refuses as an unknown field, a peer's staying: https://github.com/joagre/ernest-httpd/blob/v0.2.0/deploy/README.md, *The directories*.
- A `shell` member gains two required fields, `client` and `per-address`, and its `warning` must be a multiple of 1000 and at most half the `lifetime`, where it was only below it: §4.
- `shell.path` holds only a path's ASCII characters, and `shell.origins` is not empty, each an origin as a browser writes it: `http://` or `https://`, a host in lower case, no port that is its scheme's own, and nothing after: §4.
- `canonical-host` and each of `redirect-hosts` must be a host, with or without a port, and `headers` refuses nine more names the server writes itself, `Cache-Control`, `Content-Type` and `Set-Cookie` among them: §4.
- A member named twice in one object, an `access-log` that names a directory, a certificate the server cannot read and a key its own user cannot read are each refused: §4.
- An operator whose configuration has a `shell` builds the image again with https://github.com/joagre/ernest-httpd/blob/v0.2.0/deploy/shell-start.sh beside the `Containerfile`, installs https://github.com/joagre/ernest-httpd/blob/v0.2.0/deploy/shell.sh again and https://github.com/joagre/ernest-httpd/blob/v0.2.0/deploy/ernest-shell.slice, and writes the command's new arguments: https://github.com/joagre/ernest-httpd/blob/v0.2.0/deploy/README.md, *The shell*, and §13.
- The unit, https://github.com/joagre/ernest-httpd/blob/v0.2.0/deploy/ernest-httpd.service, is installed again: its `ExecStopPost` removes every container of the user's once the server has stopped, and its `TimeoutStopSec` also covers `timeouts.file` and the 85 seconds a silent peer holds the node's end: §13.
- A program that calls the modules names each under `ErnestHttpd`, `ErnestHttpd.Config`, their files now under `src/ernest_httpd/`: §3.
- A page that speaks the shell's protocol itself is sent a text message it did not have, `{"attached": "new"}` or `{"attached": "joined"}`, before any output, and takes it, drops it, or imports the client in its place: §11, §14.

The other changes, each where the design holds it:

- The usage line is `usage: ernest_httpd [--config-dir dir] config.json`, and a word that begins with `-` is refused with it: §2.
- A port below 1024 that the host denies says so, `Io.Denied: a port below 1024 needs CAP_NET_BIND_SERVICE`: §2.
- A refusal says the value refused, the rule read after `must`, `listeners[0].port must be 0 to 65535: 70000`, and `Config.Invalid` carries the value: §4.
- A text that is not JSON is refused in words, with its line and column, `is not JSON: line 1, column 2: "o" was not expected`: §4.
- A target is read by Ernest's `Http.target` and placed under the root by `Http.filePath`: a `.` segment answers 400, where it was dropped, and so does an absolute-form target that names userinfo: §5.
- A directory's 301 keeps the request's query in its `Location`: §5.
- A 500's line on standard error writes the path's control characters, and those that turn or break a line, as `\xHH`: §5.
- A request whose `Host` is no host, or names userinfo, answers 400: §6.
- The caps count an IPv6 address by its first 64 bits, `2001:db8:0:1::/64`, the counted address, in `limits.connections-per-address` and in the shell's caps: §7, §12.
- `WebSocket.decode` drops the messages its bytes completed before an error in them, where it answered them with the error: §10.
- The shell's cookie is `__Host-shell`, set with `Path=/`, where it was `shell`, set with the shell's path: §11.
- A shell reads its socket only as it handles what it read, and a session its program only as the page takes its output, so that a fast client and a slow page wait and nothing piles up: §11, §12.
- A shell keeps one resize outstanding and tells the latest size alone, and an attach that nothing answers within the idle deadline closes with 1011: §11.
- Keys that come while the program reads none are held up to `shell.message-limit` bytes, and a message of keys past that is dropped whole: §12.
- `shell.per-address` caps the sessions started from one counted address, beside `shell.most-at-once` and `shell.starts`: §12.
- A restart, a stop and an attach under one cookie, waits for the session that is ending, starts in its place, and never meets the cap: §12.
- Each shell started or turned away writes a line on standard error, its count and no address, `a shell started, 3 running`, `a shell was turned away by shell.most-at-once, 6 running`: §12.
- A session's program is given the server's `PATH` and `HOME` and no other variable: §12.
- What a shell no longer attached sends its session, keys, a resize, an extension or a stop, is dropped: §12.
- The launcher follows a symbolic link to itself, refuses a `--config-dir` with no directory with the status 2, and says an `ern` it cannot run with the status 127: §13.
- `make` given an `ERN` that is a path stands that path's directory first on `PATH`, so that a test and the example's shell run the same `ern`: §13.
- `make release` refuses an `ern` that is no release, and its archive carries `package.conf`, `docs/design.md` alone of the repository's own documents, and the icon and preview under `assets/`: §13.
- `make install` builds first, and refuses a `PREFIX/lib/ernest_httpd/` that holds no installation of the program, before anything is changed: §13.
- The shell's image starts two nodes, `foo`, listening on the loopback, and `a`, which the visitor's shell runs on, each listing the other, by its new command, `shell-start`: §13.
- The shell's wrapper kills podman at `HUP` and at `TERM` and removes the container in a session of its own, so that a kill of the wrapper's process group leaves the removal running: §13.
- The shell's command maps the container's users to the user's subordinate numbers alone, keeps no log, gives no swap, and stands each container in the shell's slice, which holds them together to three of four cores: §13.
- The deployed `shell` member takes 40 sessions at once, sized to 8 GB of memory, and 2 from one address: §13.
- The smoke test runs on the ports of the configuration's first `tls` and first `redirect` listener, checks the client and a new session's attach, and refuses a configuration with no redirect host or without either listener: §13.
- The client, an ES module served at `shell.client` with `Cache-Control: no-store`: `start` answers a handle of `keys`, `resize`, `extend` and `stop` and tells `output`, `attached`, `warning` and `ended`, and `limits` holds the configuration's: §14.
- `make test` runs the client in Chromium, `chromium` on `PATH`, and fails on a machine without it: §14.
- The interfaces that changed with these: `Config.host` for `Config.withoutPort`, `Hosts.decide` for `Hosts.answer`, `Static.pathAndQuery` of a request, `Smoke.checks`' arguments, and the shell's and the sessions' messages: §4, §5, §9, §11 to §13.
- The example site's shell page runs over the client, whose limits write the page's sentence on a session's life: `examples/README.md`.

The design's diff is `git diff v0.1.0..v0.2.0 -- docs/design.md`.

## 0.1.0, 2026-11-02

The first release: the HTTP/1.1 server of ernest-lang.org, an Ernest program built with `ern 0.9`, serving a static site over plain HTTP and TLS with a redirect listener and its hosts, a live shell over a WebSocket, an example site, and its deployment under systemd, serving https://ernest-lang.org. There is no previous release, so nothing changes for anyone.

- The configuration, one JSON file, each field with its rule and its error: design §4.
- The static site, its files and types, the conditional request, the directory's slash and the 404 page: §5.
- The connection, HTTP/1.1 with its deadlines and limits, one write a response: §6.
- The listener, its acceptor and its caps on connections: §7.
- The access log, one process appending by path: §8.
- The hosts, the canonical host's 301 and 421, and the redirect listener on 80 with the challenge directory: §9.
- The WebSocket's frames, client and server side: §10.
- The shell page's protocol over the WebSocket, and the sessions behind it with their program, lifetime and caps: §11, §12.
- The deployment, `deploy/` as installed, `make install`, `make uninstall`, `make smoke` and the operator's steps: §13 and https://github.com/joagre/ernest-httpd/blob/v0.1.0/deploy/README.md.
- The example site `make run` serves, with its shell page: `examples/README.md`.

The design is `docs/design.md` whole, there being no earlier tag to diff against.
