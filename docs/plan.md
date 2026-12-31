# Plan

What remains to be built, in order, and the milestones done. Why anything is the way it is belongs to [`log/`](log/README.md), and how the program is arranged to [`design.md`](design.md). A milestone's steps stand under what each waits on, a gap in the milestone whose item closes it, and a decision the user must make as a named decision in its milestone, never as "open".

## Where we are

- **Live:** release 0.8.0 serves Ernest's site at https://ernest-lang.org, with the shell, on `ern 0.17.2`, installed again under it by Ernest's session from the release archive on 2026-12-29 (the log's *0.8.0 live on 0.17.2*).
- **Next:** milestone 10, Ernest's 1.0.0, below.
- **Ernest:** floor 1.0.0, built against it from its release archive since 2026-12-31, and `http` 0.6.0. 1.0.0 came straight after 0.17.2 and holds what was built for 0.18.0 (the log's *The rise to 1.0.0*).
- **The site's deployment** is Ernest's since 2026-11-30, its `site/deploy/`, and the shell's cap read is its plan's item 185 (the log's *The split*).

## Milestone 10: Ernest's 1.0.0

The rise is made. What remains, in order:

1. **Ernest's answers taken.** `Process.spawnOwned` in place of the reader's and the writer's monitor of their owner (Ernest's issue 175), `Fs.Device` where the start checks the access log (180), and the end's wait for a part in a process of its own (200). Lines 123, 128 and 134 of the language feedback go with it.
2. **The style.** The sources read against the `guide/style.md` of 1.0.0: a chain of `<>` that holds a string between quotes is one interpolation, and a string that holds a `"` and no `'` stands between single quotes.
3. **The release**, as [`release.md`](release.md) says, once the user has made the two decisions.

- **Decision: the release's number.** From 1.0.0 on, a program's version promises what its own documents say (report §11.9). A release 1.0.0 therefore needs documents that say what an operator can count on from one release to the next.
- **Decision: the smoke test's line.** Whether an operator can give the smoke test the line it types into the shell and the text its answer holds, this repository's issue 3, and whether the release waits for it.

## Outside the milestones

What comes when its condition does.

**Ernest's answers.** When a release answers a line, the program takes the answer in place of its own (the log's *The lines and the known issues read* and *Ernest's verdicts on issues 2 to 12*).

**Ernest's site.** Design §11's messages stay as Ernest's site speaks them, and a change to them is told to Ernest's session before it is built.

**The WebSocket.** When a second program asks for one, the user decides whether `web_socket.ern` becomes a package, of its own or under `Http`'s namespace in `ernest-http` (the log's *The WebSocket stays the program's*).

## Milestones

| | What | Done | Where its reasons are |
|---|---|---|---|
| 1 | the server serving the site: the configuration and the static site, the listener, the connection and the access log, TLS, the redirect listener and the hosts, the WebSocket, the shell and the sessions, the example site, the deployment on its machine, and release 0.1.0 | 2026-11-02 | the log's *Item 1: the configuration and the static site*, *Item 2: the listener, the connection and the access log*, *Item 3: TLS, the redirect listener and the hosts*, *Item 4: the WebSocket, the shell and the sessions*, *The example site*, *Item 5: the example site*, *Item 6: the deployment*, *The machine*, *The wrapper and the smoke test's configuration* and *The cold reader*, with the seven sweeps between them |
| 2 | after the first release: what its readers found, items 1 to 20, the full review at `f6bf173` in its three legs, release 0.2.0 on Ernest's 0.12.0, Ernest's MVP 4.18's item 3, and the switch to Ernest's site with the shell, its item 4 | 2026-11-29 | the log's entries *Milestone 2, item 1: the refusal's form* to *Milestone 2, item 20: the shell's line*, the full review's legs, *Release 0.2.0* and *The switch*, with the steps between them |
| 3 | after the switch: the split, the server for anyone, a file in pieces, the release review at `f488ca0` and its two rounds, and release 0.3.0 | 2026-11-30 | the log's entries *The split*, *The server for anyone, and a file in pieces*, *The release review* and *Release 0.3.0*, with the steps between them |
| 4 | Ernest's 0.13.0: the rise to it and to Http 0.1.0 with the open file, the sweep of its answers, the renewed certificate, the template's v0.13.5, the release review at `7e5a145` and its two rounds, and release 0.4.0 | 2026-12-06 | the log's entries *The rise to 0.13.0 and Http 0.1.0* to *Release 0.4.0* |
| 5 | Ernest's 0.14.0: the rise to it and to Http 0.2.0 with the template's v0.14.1, the release review at `6e91761` and its two rounds, and release 0.5.0 | 2026-12-13 | the log's entries *The template's v0.13.14 to v0.14.1* to *Release 0.5.0* |
| 6 | Ernest's 0.14.2: the template's v0.14.2 to v0.14.4, the alias, the answers of Ernest's 0.14.1, the release review at `a3327e0` and its two rounds, and release 0.5.1 | 2026-12-15 | the log's entries *The alias* to *The second round of 0.5.1's review* |
| 7 | Ernest's 0.15.0: the template's v0.14.5 to v0.15.1, the rise to it with `Json.errorText`, `http` 0.3.0, the release review at `cef0069` and its two rounds, and release 0.6.0 | 2026-12-20 | the log's entries *The template's v0.14.5* to *Release 0.6.0* |
| 8 | Ernest's 0.16.0: the rise to it with `http` 0.4.0, the template's v0.15.3, the release review at `57c42b4` and its two rounds, and release 0.7.0 | 2026-12-23 | the log's entries *The template's v0.15.3* to *Release 0.7.0 live* |
| 9 | Ernest's 0.17.0 and 0.17.1: the rise to them with `http` 0.5.0, the template's v0.17.1, the full review at `9c129af` with its three builds and its two rounds, and release 0.8.0 | 2026-12-28 | the log's entries *The template's v0.17.0 and v0.17.1* to *Release 0.8.0 live* |
