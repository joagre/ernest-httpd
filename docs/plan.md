# Plan

What remains to be built, in order, and the milestones done. Why anything is the way it is belongs to [`log/`](log/README.md), and how the program is arranged to [`design.md`](design.md). A milestone's steps stand under what each waits on, a gap in the milestone whose item closes it, and a decision the user must make as a named decision in its milestone, never as "open".

## Where we are

- **Live:** release 0.2.0 serves Ernest's site at https://ernest-lang.org, with the shell, on `ern 0.12.0`, since the switch on 2026-11-29 (the log's *The switch*). `ernest-epx` releases after it (the log's *0.12.0 tagged*); release 0.3.0, tagged on 2026-11-30, is not deployed on its own, the site staying on 0.2.0 until Ernest's 0.13.0 is deployed (the log's *The site waits for 0.13.0*).
- **Next:** milestone 4, the rise to Ernest's 0.13.0 once it is released.
- **Ernest:** floor 0.13, built against Ernest's candidate `ern 0.13.0+afc9f833`, installed on 2026-12-01 (the log's *Interpolation on the candidate* and *The candidate afc9f833*), and `main` is pushed once 0.13.0 is published, since its sources build on no earlier release. Lines 35, 45, 50, 62, 65 and 67 of the language feedback wait on Ernest, each with its answer beneath it, and lines 73 to 84, 86 and 87 on their answers.
- **The site's deployment** is Ernest's since 2026-11-30, its `site/deploy/`, and the shell's cap read is its plan's item 185 (the log's *The split*).

## Milestone 4: Ernest's 0.13.0

What Ernest's 0.13.0 brings, each a step with its log entry when built.

**The rise.** When Ernest releases 0.13.0, the program is built against the release in place of its candidate, `Http` comes as the package `http` that `make lib` fills, and each line it answers is taken as *Ernest's answers* says, line 74's `Http.writeBody` and line 79's `Io.log` among them.

## Outside the milestones

What comes when its condition does.

**Line 35.** The close at a write past its deadline, which waits so that the caps count what the host holds, is opened again with Ernest's answer, its 270, planned after the launch (the log's *The closes decided*). So is the eviction of an idle connection for a newcomer, which the known issue *Enough addresses fill a listener* leaves, refused because a kill leaves the host sending for up to 3 minutes (the log's *Milestone 2, item 12: the caps by address*).

**Ernest's answers.** When a release answers a line, the program takes the answer in place of its own (the log's *The lines and the known issues read* and *Ernest's verdicts on issues 2 to 12*). Line 65 changes Ernest's guide alone.

- **Line 45**, Ernest's 285: `Smoke` matches `Io`'s error for a certificate that does not verify.
- **Line 50**, its 308: the certificate, its key and `next`, copied between the tests' modules, and `Smoke`'s exported test helpers become declarations only tests see; `isControl` and the byte's escape, copied in `Config`, `Static` and `AccessLog`, and `lists`, in `Connection` and `Shell`, become one each that the modules share.
- **Line 62**, its issue 2: design §4's row of the key says that a key that is not the certificate's is refused at the start.
- **Line 67**, its issue 7: `Config`'s `isAsciiLetter` gives way to `Char`'s.
- **Line 73**, its issue 21: the launcher's test of a program not built takes what E.23 then says of `Os.workingDirectory`.
- **Line 74**, its issue 22: the connection's writer of a file's later pieces gives way to `Http`'s.
- **Line 75**, its issue 23: E.18 now has a close with unread bytes reset; the connection's tests that read to a close take what a read after a reset answers once Ernest's round on what a close holds decides it, and the refusal of a request whose client still sends is weighed again if the closer then reads and drops what arrives.
- **Line 77**, its issue 25: the guide's sentence finds a run's process by `pgrep -f` on its program, as the README's *The process* does, and the line goes with the release.
- **Line 78**, its issue 26: `ern run`'s refusal of a missing `--config-dir` names `ern config`, and the README's node paragraph is read against it.
- **Line 79**, its issue 27: the lines the server writes for its log take `Io.log`, and its answers to the one who started it, the usage and a refused configuration, stay `Io.printlnError`, as Ernest's rule divides them, the design first.
- **Line 80**, its issue 28: E.17 has the empty path `NotFound` everywhere; `access-log`'s `not be empty` stays, and a test of an empty path that expects `Invalid` takes `NotFound`.
- **Line 81**, its issue 29: E.23 lists no `Left` of `readForever`, so the session's clause for one faults, as a shape the library rules out, or goes where the type then holds none.
- **Line 82**, its issue 30: the connection reads a file's later pieces through the file it opened, and the known issue of a file replaced during its download goes.
- **Line 83**, its issue 31: a refusal holds no character of Bidi_Control nor U+2028 or U+2029, each written `\xHH`, the set §5 lists beside the control characters; §5's sentence names `ern`'s set in place of its list, read against report §11 then.
- **Line 84**, its issue 32: the kernel kills a program when its helper `ern_exec` dies, E.23 saying the signal reaches the program and not what it started, and the Os page no longer calls the fault the installation's; the README's fault's line and the Session page's 1011 where the helper is killed, which has the helper end before the program, are read against them.
- **Line 86**, its issue 37: the program's strings split by hand are split again by the style guide's sentence for a string too long for its line, which the candidate carries.
- **Line 87**, its issue 38: the smoke test's `failed: ` line says an `Http` error by `Http.errorText`, which the candidate carries, a `SocketError`'s `Socket(error)` by `Io.errorText`, the design first, and the program's other `Io.show` of an `Http` error follows.

**Ernest's site.** Design §11's messages stay as Ernest's site speaks them, and a change to them is told to Ernest's session before it is built.

**The WebSocket.** When a second program asks for one, the user decides whether `web_socket.ern` becomes a package, of its own or under `Http`'s namespace in `ernest-http` (the log's *The WebSocket stays the program's*).

## Milestones

| | What | Done | Where its reasons are |
|---|---|---|---|
| 1 | the server serving the site: the configuration and the static site, the listener, the connection and the access log, TLS, the redirect listener and the hosts, the WebSocket, the shell and the sessions, the example site, the deployment on its machine, and release 0.1.0 | 2026-11-02 | the log's *Item 1: the configuration and the static site*, *Item 2: the listener, the connection and the access log*, *Item 3: TLS, the redirect listener and the hosts*, *Item 4: the WebSocket, the shell and the sessions*, *The example site*, *Item 5: the example site*, *Item 6: the deployment*, *The machine*, *The wrapper and the smoke test's configuration* and *The cold reader*, with the seven sweeps between them |
| 2 | after the first release: what its readers found, items 1 to 20, the full review at `f6bf173` in its three legs, release 0.2.0 on Ernest's 0.12.0, Ernest's MVP 4.18's item 3, and the switch to Ernest's site with the shell, its item 4 | 2026-11-29 | the log's entries *Milestone 2, item 1: the refusal's form* to *Milestone 2, item 20: the shell's line*, the full review's legs, *Release 0.2.0* and *The switch*, with the steps between them |
| 3 | after the switch: the split, the server for anyone, a file in pieces, the release review at `f488ca0` and its two rounds, and release 0.3.0 | 2026-11-30 | the log's entries *The split*, *The server for anyone, and a file in pieces*, *The release review* and *Release 0.3.0*, with the steps between them |
