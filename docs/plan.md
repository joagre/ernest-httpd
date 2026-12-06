# Plan

What remains to be built, in order, and the milestones done. Why anything is the way it is belongs to [`log/`](log/README.md), and how the program is arranged to [`design.md`](design.md). A milestone's steps stand under what each waits on, a gap in the milestone whose item closes it, and a decision the user must make as a named decision in its milestone, never as "open".

## Where we are

- **Live:** release 0.2.0 serves Ernest's site at https://ernest-lang.org, with the shell, on `ern 0.12.0`, since the switch on 2026-11-29 (the log's *The switch*). `ernest-epx` releases after it (the log's *0.12.0 tagged*); release 0.3.0, tagged on 2026-11-30, is not deployed on its own, the site staying on 0.2.0 until Ernest's 0.13.0 is deployed (the log's *The site waits for 0.13.0*).
- **Next:** the rest of milestone 4, then release 0.4.0 on Ernest's 0.13.0.
- **Ernest:** floor 0.13, built against Ernest's 0.13.0 from its release archive and `http` 0.1.0, ernest-http's first release, since 2026-12-06 (the log's *The rise to 0.13.0 and Http 0.1.0*), and `main` is pushed on the user's word. Lines 62, 65, 67, 73 to 81, 83, 84, 86 to 88, 90, 91 and 94 of the language feedback are read against the release at the sweep.
- **The site's deployment** is Ernest's since 2026-11-30, its `site/deploy/`, and the shell's cap read is its plan's item 185 (the log's *The split*).

## Milestone 4: Ernest's 0.13.0

What Ernest's 0.13.0 brings, each a step with its log entry when built.

**The sweep.** Each line of the language feedback that 0.13.0 answers is read against the release, and goes once the program holds its answer.

**A renewed certificate.** Design §2 and the README's *Under a service manager* say what E.18 says at 0.13.0: a certificate and a key written over a `tls` listener's files are served within 2 minutes with no restart, unchecked as `Tcp.listenTls` checks a pair at the start, and a pair the host then cannot read or refuses fails each handshake (the log's *A renewed certificate, read without a restart*).

**The template's launcher.** The template's v0.13.5, which answers its issue 18, is taken: the launcher names the remedy, `ernest_httpd: cannot run ern: put ern on PATH, or name it with ERN=`, and the README's line on the launcher's refusals and the launcher's test take its text (the log's *The template's fix for issue 18*).

**Release 0.4.0.** Once the steps above are in, release 0.4.0 is cut on Ernest's 0.13.0 as `docs/release.md` says, and its archive is told to Ernest's session, whose plan deploys it; the push, the tag and the deploy each wait on the user's word.

## Outside the milestones

What comes when its condition does.

**Ernest's answers.** When a release answers a line, the program takes the answer in place of its own (the log's *The lines and the known issues read* and *Ernest's verdicts on issues 2 to 12*). Line 65 changes Ernest's guide alone.

- **Line 67**, its issue 7: `Config`'s `isAsciiLetter` gives way to `Char`'s.
- **Line 77**, its issue 25: the guide's sentence finds a run's process by `pgrep -f` on its program, as the README's *The process* does, and the line goes with the release.
- **Line 91**, its issue 43, built for 0.13.0 and in no candidate: a capture takes `Io.log`'s line with no time, so the tests compare a captured line as it comes, and `Smoke.untimed` stays for the end-to-end tests, which read the launched server's standard error on a pipe, its doc and design §13 following.
- **Line 94**, its issue 51: where an `Other(text)` holds the host's description on one line, the smoke test's `failed: ` for a certificate that does not verify stands on one line, as design §13 has each check; until then it writes two.

**Ernest's site.** Design §11's messages stay as Ernest's site speaks them, and a change to them is told to Ernest's session before it is built.

**The WebSocket.** When a second program asks for one, the user decides whether `web_socket.ern` becomes a package, of its own or under `Http`'s namespace in `ernest-http` (the log's *The WebSocket stays the program's*).

## Milestones

| | What | Done | Where its reasons are |
|---|---|---|---|
| 1 | the server serving the site: the configuration and the static site, the listener, the connection and the access log, TLS, the redirect listener and the hosts, the WebSocket, the shell and the sessions, the example site, the deployment on its machine, and release 0.1.0 | 2026-11-02 | the log's *Item 1: the configuration and the static site*, *Item 2: the listener, the connection and the access log*, *Item 3: TLS, the redirect listener and the hosts*, *Item 4: the WebSocket, the shell and the sessions*, *The example site*, *Item 5: the example site*, *Item 6: the deployment*, *The machine*, *The wrapper and the smoke test's configuration* and *The cold reader*, with the seven sweeps between them |
| 2 | after the first release: what its readers found, items 1 to 20, the full review at `f6bf173` in its three legs, release 0.2.0 on Ernest's 0.12.0, Ernest's MVP 4.18's item 3, and the switch to Ernest's site with the shell, its item 4 | 2026-11-29 | the log's entries *Milestone 2, item 1: the refusal's form* to *Milestone 2, item 20: the shell's line*, the full review's legs, *Release 0.2.0* and *The switch*, with the steps between them |
| 3 | after the switch: the split, the server for anyone, a file in pieces, the release review at `f488ca0` and its two rounds, and release 0.3.0 | 2026-11-30 | the log's entries *The split*, *The server for anyone, and a file in pieces*, *The release review* and *Release 0.3.0*, with the steps between them |
