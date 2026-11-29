# Plan

What remains to be built, in order, and the milestones done. Why anything is the way it is belongs to [`log/`](log/README.md), and how the program is arranged to [`design.md`](design.md). A milestone's steps stand under what each waits on, a gap in the milestone whose item closes it, and a decision the user must make as a named decision in its milestone, never as "open".

## Where we are

- **Live:** release 0.1.0 serves the one page of https://ernest-lang.org on its machine.
- **Next:** release 0.2.0, published on 2026-11-29, waits for the switch, milestone 2's last item. `ernest-epx` releases after it (the log's *0.12.0 tagged*).
- **Ernest:** floor 0.12, built against Ernest's release `ern 0.12.0`, installed on 2026-11-29. Lines 35, 45, 50, 62, 63, 65 and 67 of the language feedback wait on Ernest, each with its answer beneath it.
- **The rehearsal:** its unit serves the shell client at https://ernest-lang.org:8443/ from the tree of `b9f7283` on `ern 0.12.0+99ee3c62`, with item 15's container and Ernest's side built and walked against it, until the switch.
- **A date:** the shell's cap waits on its reading around 2027-01-28.

## Milestone 2: after the first release

What the first release's readers found and the milestone's own items, each a step with its log entry when built.

Done: items 1 to 4 and 6 to 20; item 5's rehearsal and its release, 0.2.0, Ernest's MVP 4.18's item 3, tagged `v0.2.0` on Ernest's 0.12.0 by `docs/release.md`, its note in `CHANGES.md`, published on GitHub with its archive and its checksum (the log's *Release 0.2.0*); the full review at `f6bf173` in its three legs; and the steps between them. The log has each.

### On Ernest's 0.12.0, its MVP 4.18

**Item 5, the switch.** Release 0.2.0, with item 11's client, goes in by one switch on the path the rehearsal walked, Ernest's MVP 4.18's item 4, open since 2026-11-29, on a day the user sets: the one day both repositories change, Ernest's side going live with it (the log's *Ernest's MVP 4.18's item 4 open*).

- **The installation.** The release's `make install` replaces 0.1.0's (the log's *The template's v0.12.1*), and the unit is installed again from the release, for its stop time of 130 seconds and its `ExecStopPost` (the log's *The stop time at 85 seconds* and *The silent peer on 0.11*).
- **The node's `ernest.conf`.** The server's node and the operator's directory drop the node's own `public-key`, which a node of 0.11 or later refuses as an unknown field, as `deploy/README.md`'s step 5 has it and as the rehearsal's did on 0.11.0.
- **The shell.** `deploy/config.json` takes design §13's member `shell`, and step 7 builds the image and installs the wrapper and the slice (the log's *The wrapper and the smoke test's configuration*), making true the README's sentences on the deployed shell, which its check reads (finding D3).
- **The operator's attach.** Step 12 installs the operator's `ern` under `~/opt/local` for the first time, as the rehearsal walked it under `/home/jocke/rehearsal/` (the log's *The operator's attach on 0.11.0*).
- **Ernest's side**, built in its MVP 4.6 (the log's *Ernest's side built*): the site's script calling the client, its generator taking no configuration, the shell page's numbers from the client's limits and a stub client in its browser test.
- **The site, last.** Ernest's `make site TAG=` writes it from 0.12.0's tag into Ernest's `build/site/`; it comes out as an archive does and is copied as step 5 copies `site/` today, so that every project it lists builds on the release it names (the log's *The release before the site*, *The site on Ernest's next minor* and *The floor at the reviews*). Its largest file is first held against the size design §13's rule allows the caps, which are sized again where it is larger (the log's *The caps on 0.10.0*).
- **What goes.** The rehearsal's unit, with `/home/httpd/rehearsal/`, `/home/jocke/rehearsal/` and the shell's images of 0.9.0, 0.10.0 and 0.11.0, left without a tag; and the `ernest-lang.org` repository, which holds the one page until then (the log's *From the site's design*).

Until the switch, design §11's messages stay as Ernest's site speaks them, and a change to them is told to Ernest's session before it is built.

## Outside the milestones

What comes when its condition does.

**Line 35.** The close at a write past its deadline, which waits so that the caps count what the host holds, is opened again with Ernest's answer, its 270, planned after the launch (the log's *The closes decided*). So is the eviction of an idle connection for a newcomer, which the known issue *Enough addresses fill a listener* leaves, refused because a kill leaves the host sending for up to 3 minutes (the log's *Milestone 2, item 12: the caps by address*).

**Ernest's answers.** When a release answers a line, the program takes the answer in place of its own (the log's *The lines and the known issues read* and *Ernest's verdicts on issues 2 to 12*). Line 65 changes Ernest's guide alone.

- **Line 45**, Ernest's 285: `Smoke` matches `Io`'s error for a certificate that does not verify.
- **Line 50**, its 308: the certificate, its key and `next`, copied between the tests' modules, and `Smoke`'s exported test helpers become declarations only tests see.
- **Line 62**, its issue 2: design §4's row of the key and `deploy/README.md`'s step 6 say that a key that is not the certificate's is refused at the start.
- **Line 63**, its issue 3: step 5 quotes `ern config`'s new refusal.
- **Line 67**, its issue 7: `Config`'s `isAsciiLetter` gives way to `Char`'s.

**The WebSocket.** When a second program asks for one, the user decides whether `web_socket.ern` becomes a package, of its own or under `Http`'s namespace in `ernest-http` (the log's *The WebSocket stays the program's*).

**The shell's cap read.** Around 2027-01-28 the journal's lines of design §12's *The line* are read: the shells turned away at 40, whether 20 would have held, by the starts made while 20 or more ran, and the most at once. `shell.most-at-once` and the slice are sized again from them (the log's *The shell's cap at 40*).

## Milestones

| | What | Done | Where its reasons are |
|---|---|---|---|
| 1 | the server serving the site: the configuration and the static site, the listener, the connection and the access log, TLS, the redirect listener and the hosts, the WebSocket, the shell and the sessions, the example site, the deployment on its machine, and release 0.1.0 | 2026-11-02 | the log's *Item 1: the configuration and the static site*, *Item 2: the listener, the connection and the access log*, *Item 3: TLS, the redirect listener and the hosts*, *Item 4: the WebSocket, the shell and the sessions*, *The example site*, *Item 5: the example site*, *Item 6: the deployment*, *The machine*, *The wrapper and the smoke test's configuration* and *The cold reader*, with the seven sweeps between them |
