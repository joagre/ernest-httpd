# Language feedback

What writing Ernest felt against the principles, a line each, carried to Ernest as `CLAUDE.md`'s *The work* says.

The lines are numbered on from the thirty-four of the rounds before, all answered.

Line 35 was found on 2026-11-21 against `ern 0.10.0`, while Ernest's close that waits for its bytes was read against the program's closes. Lines 45 and 50 were found on 2026-11-23 against `ern 0.11.0+93a13b13`, by the full review's readers at `f6bf173`, each naming the review's finding it comes from. Lines 62 to 72 were found on 2026-11-29 against `ern 0.12.0`, by the release review's readers at `7dab288` and its round at `2090d39`, each naming its finding.

Ernest answered lines 35 to 60 on 2026-11-26 with `ern 0.11.0+ab68ef61`; the lines it built, and those it declined for reasons agreed with, are gone (the log's *Ernest's answers to lines 35 to 60*), and each that stays has its answer beneath it. Lines 36, 37 and 61, built for 0.12.0, went at the floor's rise to `ern 0.12.0+99ee3c62`, and line 57, declined for a reason agreed with, the same day (the log's *Ernest's verdicts on c4553aa8*, *The floor at 0.12* and *The WebSocket stays the program's*).

35. **Nothing ends a socket and drops what its host holds: after a close or a kill the bytes go on to a far end the program has given up.** E.18 has the bytes a socket has taken sent "while the far end takes them", however the socket ends, and dropped 5 seconds after the far end's last take or 3 minutes after the end. `Tcp` has no function that ends a socket without them.

    A probe on `ern 0.10.0` over ernest-httpd's plain listener on the loopback, `timeouts.write` 2000: a client asks for a 1 MiB file 33 times in one write and reads nothing. The connection closes at its write past the deadline (its design §6), and its place in the caps was free 2.1 s after the request. A client that still read nothing was reset 5.0 s after that. One that then read everything received 4.00 MiB, and one that read 256 kB every 3 s received the 4.00 MiB over 54 s.

    With `limits.connections` 16, three waves of 16 such clients came, each client reading 4 kB a second once it was given up. Every client of every wave was answered, the places of the wave before being free. The node, 107 MiB resident before, stood at 162 after the first wave, 207 after the second and 225 after the third, with 32 descriptors beyond its 18. It was back at 113 MiB 12 s after the clients stopped reading.

    So the program's caps count a connection until it gives the client up, and the host holds the megabytes after, where no cap of the program's counts them. Ernest's session says that its checkout has `close` answer once the bytes are with the kernel or dropped. The place is then held for that wait, 5 seconds against a client that takes nothing and E.18's 3 minutes against one that trickles, and a `kill` leaves the bytes as today.

    Principle 1: a reader predicts that a program which closes a connection at its deadline sends it nothing more. Principle 3: what a program holds for a connection is the program's to know and to end. Ask: `Tcp` gives a function that ends a socket at once and drops what its host holds, the far end reading a reset, and E.18 says so.

    Filed: Ernest's 270, its MVP 4.5's item 158, planned after the launch.

45. **A TLS handshake that fails at the certificate is the host's state and source line.** ernest-httpd's smoke test, dialing a site of a self-signed certificate, is answered `Io.Other("TLS client: In state wait_cert_cr at ssl_handshake.erl:2306 generated CLIENT ALERT: Fatal - Bad Certificate\n selfsigned_peer")` (the review's K24): the cause is the last word, after a line feed, behind a state and a file of OTP's, and the program can match on none of it. Principle 1 and principle 3. Ask: an error of `Io`'s own for a certificate that does not verify, with the host's reason in it.

    Filed: Ernest's 285, a cause told by a text, which names a handshake that fails at the certificate.

50. **A declaration is private or exported, and nothing between, so tests copy their fixtures.** Report §9: "`fn parse` ... is exported as `Net.Http.parse` when marked `export`; otherwise it is private to its module." ernest-httpd's tests copy a certificate and its key, 27 lines, into two modules, and a helper `next` into three; `Smoke` exports six test helpers, which `ern doc` shows as its interface (the review's C15 and C26). Principle 2. Ask: a declaration that a module's tests and its package's tests see and its users do not.

    Filed: Ernest's 308, no declaration between private and exported, which names these fixtures.

62. **`Tcp.listenTls` takes a key that is not the certificate's, and every handshake then fails.** E.18: "a key that is not the certificate's is not refused there, and fails each handshake." ernest-httpd given its own certificate and another key (the review's K3) prints its `listening on` lines, `curl -k` is answered `(35) TLS connect error`, and nothing reaches standard error, since the failed handshake is the read's `Left` and the connection then closes. Its design §4 states the gap meanwhile. Principle 1: a reader predicts that a listener handed a key it cannot use refuses it, as it refuses a key it cannot read. Ask: `listenTls` answers `Left(Other(text))` for a key that is not the certificate's, `key.pem: not the certificate's key`.

63. **`ern config` names a directory from the working directory, and refuses `--listen` as "not given".** On a directory that exists, `ern config --config-dir D --listen 127.0.0.1:8654` says `ern config: --listen is not given for a directory that exists: ern config changes nothing in` and the directory as the working directory sees it: its whole path from outside it, `srv/node` from above, `.` from inside (the review's K20 and its round's E1 and E2). A document that quotes the line holds for one of the three, and "is not given" reads as a fact where `--listen` was given. Principle 1. Ask: the directory named as it was given, and `--listen cannot be given for a directory that exists`.

64. **Through a program's launcher, `ern run`'s refusals name `ern run`.** `ernest_httpd --config-dir '' config.json` says `ern run: --config-dir is given an empty value; ern run --help describes the job`, and an unbuilt checkout `ern run: build/ernest_httpd.erc: no such file or directory` (K21): the user typed `ernest_httpd`, and `ern run --help` describes Ernest's job, not the program's. The launcher is `ernest-template`'s. Principle 1. Ask: a way for a launcher to have `ern run` name the program in its refusals.

65. **A string holding `#{...}` compiles and prints as written, and the guide's passage on strings names `toString` alone.** A cold reader's program over ernest-httpd's pages (K22) wrote `"connect: #{error}"`, which printed literally, and found `Io.show` only by searching the library report. The guide says there is no interpolation. Principle 1. Ask: the guide's passage on strings names `Io.show` for a value of any type; a warning for `#{` in a literal is Ernest's to weigh.

66. **`Bytes.toHex` writes lower case and `Int.toStringBase` upper** (E.20, E.11). ernest-httpd wraps each where it wants the other: `String.toAsciiUpper(Bytes.toHex(<<byte>>))` in `static.ern` and `access_log.ern`, `String.toAsciiLower(Int.toStringBase(group, 16))` in `remote.ern` (C18). Principles 1 and 2. Ask: one case for both, or the case an argument.

67. **`Char` has no test of an ASCII letter.** E.6 has `isAsciiDigit`, `toAsciiLower` and `toAsciiUpper`; ernest-httpd's `config.ern` writes `Char.isAlpha(char) && Char.toCodePoint(char) < 128`, used twice (C19), a function the library lacks written in the program. Principle 2. Ask: `Char.isAsciiLetter`.

68. **`ern config` cannot write a node's `limits`.** `ern config --help` takes `--config-dir`, `--listen` and `--peer-dir`, and the guide's `deployment.md` has a small node state `"limits"`. ernest-httpd's `deploy/Containerfile` writes them into each `ernest.conf` by `sed -i '1s/^{$/&\n  "limits": {"processes": 65536, "ports": 4096},/'` and greps the edit back, the image holding no JSON tool (C20): a workaround. Principle 2. Ask: `ern config` writes the limits, as options.

69. **`Os.Command` sets no limit of open files.** ernest-httpd's `Smoke.launch` starts `sh -c 'ulimit -n N && exec "$@"'` in front of the launcher, so that its listener's test meets a failed accept (C21): a second program as a workaround. Principle 2. Ask: a limit of open files on `Os.Command`.

70. **An `Address` has no `==`** (§3.10). ernest-httpd compares two addresses by `Process.fromAddress(a) == Process.fromAddress(b)` at five sites of `sessions.ern` and `session.ern` and seven of their tests (C22): a form repeated site after site. Principle 2. Ask: `==` on addresses, comparing their processes.

71. **`Os.Output` admits `Stderr` where a terminal never gives it.** E.23: under `startTerminal`, `read` answers `Stdout(bytes)` alone and last `Exited(status)`. ernest-httpd's `session.ern` must still match `Stderr` from its terminal's read, and faults on it (C23). Principle 1: a type says what can come. Ask: a terminal's read answers a type that holds no `Stderr`.

72. **`Http.Header` has its named form alone** (G.11). ernest-httpd's `connection.ern`, `static.ern`, `shell.ern` and a test of `hosts.ern` each write the same `fn header(name, value) = Http.Header(=name, =value)`, used some 125 times, and its `client.ern` and `smoke.ern` write the named form, so the program builds a header two ways (C24): a form repeated site after site. Principle 2. Ask: `Http.header(name, value)`.
