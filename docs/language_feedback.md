# Language feedback

What writing Ernest felt against the principles, a line each, carried to Ernest as `CLAUDE.md`'s *The work* says.

The lines are numbered on from the thirty-four of the rounds before, all answered.

Line 35 was found on 2026-11-21 against `ern 0.10.0`, while Ernest's close that waits for its bytes was read against the program's closes. Lines 45 and 50 were found on 2026-11-23 against `ern 0.11.0+93a13b13`, by the full review's readers at `f6bf173`, each naming the review's finding it comes from. Lines 62 to 72 were found on 2026-11-29 against `ern 0.12.0`, by the release review's readers at `7dab288` and its round at `2090d39`, and filed the same day on Ernest's tracker by its Feedback form, issues 2 to 12, each holding its line whole with its program.

Line 73 was found on 2026-11-30 against `ern 0.12.0`, by the launcher's test as the template's `v0.12.3` was taken, and filed the same day by the Feedback form, issue 21. Line 74 was found the same day against `ern 0.12.0`, as design §6 took a file in pieces, and filed so, issue 22. Line 75 was found the same day, as the pieces' tests closed a connection with a request unread, and filed by the Defect form, issue 23.

Lines 76 to 81 were found the same day against `ern 0.12.0`, by the release review's readers at `f488ca0` and by the agent that built §12's reader, and filed the same day by the Feedback form, issues 24 to 29. Line 82 was found the same day against `ern 0.12.0`, as the session checked the round's finding of a later piece's read, and filed so, issue 30. Lines 83 and 84 were found the same day against `ern 0.12.0`, by the release review's second round at `8158bea`, and filed so, issues 31 and 32.

Line 86 was found on 2026-12-01 against `ern 0.13.0+534071b4`, by the agent that rewrote the sources with interpolation, and filed the same day by the Feedback form, issue 37. Line 87 was found the same day against it, by the agent that took `Io.errorText`, and filed so, issue 38. Lines 88 and 90 were found on 2026-12-02 against `ern 0.13.0+afc9f833`, by the agent that split the strings by the style guide, and filed so, issues 39 and 41. Line 91 was found the same day against it, as the session read the tests against line 79's `Io.log`, and filed so, issue 43. Line 92 was found the same day against it, as the session read the known issues, and filed so, issue 44.

Ernest answered lines 35 to 60 on 2026-11-26 with `ern 0.11.0+ab68ef61`; the lines it built, and those it declined for reasons agreed with, are gone (the log's *Ernest's answers to lines 35 to 60*), and each that stays has its answer beneath it. Lines 36, 37 and 61, built for 0.12.0, went at the floor's rise to `ern 0.12.0+99ee3c62`, and line 57, declined for a reason agreed with, the same day (the log's *Ernest's verdicts on c4553aa8*, *The floor at 0.12* and *The WebSocket stays the program's*).

Ernest answered issues 2 to 12 on 2026-11-29: lines 64, 66 and 68 to 72, declined for reasons agreed with, are gone, line 65 keeps the half it took, and each line that stays has its answer beneath it (the log's *Ernest's verdicts on issues 2 to 12*); line 63 went at release 0.3.0, the refusal it quoted standing in Ernest's deployment (the log's *Release 0.3.0*).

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

62. **`Tcp.listenTls` takes a key that is not the certificate's, and every handshake then fails.** Filed as Ernest's issue 2.

    Taken: `listenTls` refuses the key, `key.pem: not the certificate's key`, in Ernest's 0.13.0, and design §4's row of the key says so since its candidate.

65. **The guide's passage on strings names `toString` alone.** Filed as Ernest's issue 5.

    Taken: the passage names `Io.show`, in Ernest's next release.

67. **`Char` has no test of an ASCII letter.** Filed as Ernest's issue 7.

    Planned, for after the launch, with Ernest's feedback 288, its MVP 4.5's item 176.

73. **`Os.workingDirectory` may be the path a shell names or the one with its links resolved, and E.23 does not say which.** Filed as Ernest's issue 21.

    Taken: E.23 says no segment of `workingDirectory` names a symbolic link, in Ernest's 0.13.0, which the launcher's test cites since its candidate.

74. **`Http` writes no later piece of a body framed by `Content-Length`.** Filed as Ernest's issue 22.

    Taken: `Http.writeBody`, in Ernest's 0.13.0, which writes the connection's later pieces since its candidate.

75. **A close with bytes it never read resets the connection and drops what the kernel holds, and the far end reads an orderly close.** Filed as Ernest's issue 23.

    Taken: E.18 says a close drops what arrived unread, up to what the kernel's buffer for receiving holds as it begins, and a read after a reset answers `Closed`, in Ernest's 0.13.0; its candidate `afc9f833` carries the second alone.

76. **No function writes an `Io.Error` in words, and `Io.show` writes `NotUtf8` with every byte.** Filed as Ernest's issue 24.

    Taken: `Io.errorText`, in Ernest's 0.13.0, which the program writes since its candidate.

77. **A running program is `beam.smp` to the host, and a run that is no node writes no pid file.** Filed as Ernest's issue 25.

    Taken in part: the deployment guide's *Stopping* finds a run that is no node by `pgrep -f` on its program, in Ernest's 0.13.0; a process under the program's name is not taken, the host naming a process by its executable, a reason agreed with.

78. **`ern run`'s refusal of a `--config-dir` that names nothing does not name `ern config`.** Filed as Ernest's issue 26.

    Taken: the refusal names `ern config --config-dir dir`, in Ernest's 0.13.0; the README's node paragraph, which has the directory made by `ern config` before the first run, stands.

79. **On a standard error that is a file, the node's lines carry a time and the program's own do not.** Filed as Ernest's issue 27.

    Taken: `Io.log`, in Ernest's 0.13.0, which writes every line the server says on standard error but its two refusals since its candidate.

80. **An empty path is answered `NotFound` by `Fs` and `Invalid` by `Os`, and E.17 says neither.** Filed as Ernest's issue 28.

    Taken: E.17 and E.23 answer an empty path `NotFound`, in Ernest's 0.13.0; no test of the program expected `Invalid` of one.

81. **E.23 says `readForever` answers as `read` does but for `Left(Timeout)`, and not which `Left` is left.** Filed as Ernest's issue 29.

    Taken: E.23 says `readForever` answers no `Left`, in Ernest's 0.13.0, and the session's clause for one faults since its candidate.

82. **`Fs` reads no file kept open, so a file read in ranges is two files where another is renamed over it between them.** Filed as Ernest's issue 30.

    Taken in part: E.17 says each call opens its path anew, in Ernest's 0.13.0; the read through a file kept open waits on Ernest's proposal, its MVP 4.5 item 186.

83. **`ern`'s refusal writes a path's bidirectional controls raw, so a path can reorder the refusal's line on a terminal.** Filed as Ernest's issue 31.

    Taken: `ern` writes a path's bidirectional controls and line and paragraph separators as `\xHH`, in Ernest's 0.13.0, the set design §5 names since its candidate.

84. **The Os page calls `the runtime's helper ern_exec failed` a fault of the installation, and a kill of the helper from outside gives it.** Filed as Ernest's issue 32.

    Taken: E.23 calls the failure the runtime's own and says that on Linux the kernel kills the program with its helper, in Ernest's 0.13.0; the README's fault line and the Session page's 1011, the helper ending before the program, stand.

86. **The guide splits an interpolation too long for a line into literals joined by `<>` and does not say where, and `ern format` leaves it whole.** Filed as Ernest's issue 37.

    Taken: the style guide gives the rule, a string too long for its line split into strings joined by `<>` after each `\n` that more text follows and, where a line still does not fit, after the last space that fits, the space ending its string; `ern format` splits no string.

87. **`Http`'s errors have no words, so a program that writes an `Io.Error` in words writes an `Http` error as a constructor.** Filed as Ernest's issue 38.

    Taken: `Http.errorText : (Error) -> String`, `malformed`, `line too long`, `headers too large` and `body too large`, Ernest's item 196, in its candidate `ern 0.13.0+afc9f833`; a `SocketError` is worded by a `match`, its `Socket(error)` by `Io.errorText`.

88. **The style guide's split of a long string says nothing of a string with no space that fits, and splits one whose rest still does not fit.** Filed as Ernest's issue 39.

    Taken: the guide's split paragraph says that a word too long for its line stands alone on it, so a string with no space stays whole and one split at an early space keeps that split, in Ernest's `1bc2195b`.

90. **Report §11.6 lays out a doc block's example and does not say whether its 100 columns count the `/// ` before it.** Filed as Ernest's issue 41.

    Taken: §11.6 says each line of a doc example is measured with the indentation and the `/// ` before it, in Ernest's `cf2dca76`.

91. **A test that captures a line `Io.log` writes sees the time before it where `ern test`'s standard error is a file or a pipe, and no time where it is a terminal.** Filed as Ernest's issue 43.

    Taken: under `Test.capture`, `Io.log` will write no time, E.1's sentence on `log` gaining the clause, Ernest's MVP 4.5 item 198.

92. **`Json.encode` writes bare the characters `ern`'s own JSON escapes: U+007F to U+009F, the bidirectional controls and the line and paragraph separators.** Filed as Ernest's issue 44.
