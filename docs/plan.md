# Plan

What remains to be built, in order, and the milestones done. Why anything is the way it is belongs to [`log/`](log/README.md), and how the program is arranged to [`design.md`](design.md). A milestone's steps stand under what each waits on, a gap in the milestone whose item closes it, and a decision the user must make as a named decision in its milestone, never as "open".

## Where we are

- **Live:** release 0.2.0 serves Ernest's site at https://ernest-lang.org, with the shell, on `ern 0.12.0`, since the switch on 2026-11-29 (the log's *The switch*). `ernest-epx` releases after it (the log's *0.12.0 tagged*).
- **Next:** milestone 3, what the switch left.
- **Ernest:** floor 0.12, built against Ernest's release `ern 0.12.0`, installed on 2026-11-29. Lines 35, 45, 50, 62, 63, 65 and 67 of the language feedback wait on Ernest, each with its answer beneath it.
- **A date:** the shell's cap waits on its reading around 2027-01-28.

## Milestone 3: after the switch

What the switch left, each a step with its log entry when built.

**The split.** `deploy/README.md`, whose step 5 copies Ernest's site from its archive since the switch, moves with the rest of `deploy/` and design §13 to Ernest's repository, its MVP 4.5's item 184, after the launch (the log's *The site's source goes to Ernest* and *Step 5 takes Ernest's site*).

**The next release.** It carries the shell's image writing each `ernest.conf` whole (the log's *The shell's nodes' ernest.conf written whole*). Its first step takes the template's newest tag, `v0.12.3` since 2026-11-29, from `v0.12.1`, the tag the log last names, which answers the template's issues 14, 10 and 11: design §13's *The installation* names `VERSION` beside `package.conf` first (the log's *The template's issue 10*), and `docs/known_issues.md`'s line on how the checker reads Markdown ends at Ernest's issue 20 where it names Ernest's feedback 320, as the tag's message says (the log's *The template's v0.12.3*).

## Outside the milestones

What comes when its condition does.

**Line 35.** The close at a write past its deadline, which waits so that the caps count what the host holds, is opened again with Ernest's answer, its 270, planned after the launch (the log's *The closes decided*). So is the eviction of an idle connection for a newcomer, which the known issue *Enough addresses fill a listener* leaves, refused because a kill leaves the host sending for up to 3 minutes (the log's *Milestone 2, item 12: the caps by address*).

**Ernest's answers.** When a release answers a line, the program takes the answer in place of its own (the log's *The lines and the known issues read* and *Ernest's verdicts on issues 2 to 12*). Line 65 changes Ernest's guide alone.

- **Line 45**, Ernest's 285: `Smoke` matches `Io`'s error for a certificate that does not verify.
- **Line 50**, its 308: the certificate, its key and `next`, copied between the tests' modules, and `Smoke`'s exported test helpers become declarations only tests see.
- **Line 62**, its issue 2: design §4's row of the key and `deploy/README.md`'s step 6 say that a key that is not the certificate's is refused at the start.
- **Line 63**, its issue 3: step 5 quotes `ern config`'s new refusal.
- **Line 67**, its issue 7: `Config`'s `isAsciiLetter` gives way to `Char`'s.

**Ernest's site.** Design §11's messages stay as Ernest's site speaks them, and a change to them is told to Ernest's session before it is built.

**The WebSocket.** When a second program asks for one, the user decides whether `web_socket.ern` becomes a package, of its own or under `Http`'s namespace in `ernest-http` (the log's *The WebSocket stays the program's*).

**The shell's cap read.** Around 2027-01-28 the journal's lines of design §12's *The line* are read: the shells turned away at 40, whether 20 would have held, by the starts made while 20 or more ran, and the most at once. `shell.most-at-once` and the slice are sized again from them (the log's *The shell's cap at 40*).

## Milestones

| | What | Done | Where its reasons are |
|---|---|---|---|
| 1 | the server serving the site: the configuration and the static site, the listener, the connection and the access log, TLS, the redirect listener and the hosts, the WebSocket, the shell and the sessions, the example site, the deployment on its machine, and release 0.1.0 | 2026-11-02 | the log's *Item 1: the configuration and the static site*, *Item 2: the listener, the connection and the access log*, *Item 3: TLS, the redirect listener and the hosts*, *Item 4: the WebSocket, the shell and the sessions*, *The example site*, *Item 5: the example site*, *Item 6: the deployment*, *The machine*, *The wrapper and the smoke test's configuration* and *The cold reader*, with the seven sweeps between them |
| 2 | after the first release: what its readers found, items 1 to 20, the full review at `f6bf173` in its three legs, release 0.2.0 on Ernest's 0.12.0, Ernest's MVP 4.18's item 3, and the switch to Ernest's site with the shell, its item 4 | 2026-11-29 | the log's entries *Milestone 2, item 1: the refusal's form* to *Milestone 2, item 20: the shell's line*, the full review's legs, *Release 0.2.0* and *The switch*, with the steps between them |
