# Findings

The release review of 0.7.0 at `57c42b4`, on Ernest 0.16.0: K, the cold reader, over the diff since `v0.6.0` of what a user reads, and C, the code reader, over its area's diff since `v0.6.0` and each declaration that 0.16.0's notes touch.

## The lines

- K1, the module pages' link under `/packages/` answers 404: dropped, since the page answers once ernest-lang.org runs on 0.16.0, which it does once every package it lists has released on 0.16.0, this one among them.
- K2, the README's `make format` sentences under an older `ern`: rewritten as a paragraph of their own, and carried to the template, whose sentences they are.
- K3, "each target below that builds the program": rewritten, and carried to the template.
- K4, "the program is then brought to that release": rewritten, and carried to the template.
- K5, "for the release the page names": rewritten, and carried to the template.
- K6, the README's releases spelled four ways: written one way.
- K7, the quoted refusal of an installation is 0.6.0's: the sentence says so.
- K8, `errorText`'s example names a member the top object never holds: the example is `root`'s, in design §4, the page and the note.
- K9, `make lib`'s comment not a verb: dropped, since `make test`, `make smoke` and `make release` comment so too, as the template's table does.
- K E1, the prompt's help offers the `use` it just refused: `language_feedback.md`'s line 115, Ernest's issue 124.
- K E2, a value printed whole under a `use`: one line with C E1, 111.
- K E3, the refusal of an installation says `ern build compiles it again`: dropped, since Ernest's verdict on its issue 95 keeps the refusal's words and the README says what to do.
- C1, a configuration that opens with a byte-order mark is now taken, unsaid: design §4 and §11 say it, with a test each and a line of the note.
- C2, design §12's *The helper's failure* leaves out a `Written` and the start's `Os.startTerminal`: both added.
- C3, a re-read key or certificate that fails each handshake writes no line: stated, in design §2 and the README's *A renewed certificate*, which says `make smoke` shows it; C E4 asks Ernest for more.
- C4, `connection.ern` cites design §2 for the handshake's failure: cites §6.
- C5, `cause` names an `Io.Error` or a `Json.Error`: renamed, as the style guide's glossary has `error`, the two sites the finding did not list among them.
- C6, `cannot accept` written without binding its text first: bound, as every other such line is.
- C's line outside its area, the note leaves out the byte-order mark, the `cannot listen on` words for a key that does not decode, and the attaching `ern`: the note says each.
- C E1, `Io.show` writes a constructor whole under a `use`: `language_feedback.md`'s line 111, with K E2, Ernest's issue 121.
- C E2, an exported declaration's example writes a `use` of its own module: `language_feedback.md`'s line 112, Ernest's issue 122.
- C E3, `Io.show` writes a format character such as U+FEFF bare: `language_feedback.md`'s line 113, known to Ernest and not filed.
- C E4, a listener's owner learns of a re-read file that fails only as a stranger's failed handshake: `language_feedback.md`'s line 114, Ernest's issue 123.

## K, the cold reader

Defects:

K1. README.md:12 the module pages' link /packages/ernest-httpd/ answers 404, and /packages/ too; /projects/ernest-httpd/ answers 200, names 0.6.0. 0.16.0's note says the site moves to /packages/, not redeployed yet. `curl -s -o /dev/null -w '%{http_code}\n' https://ernest-lang.org/packages/ernest-httpd/` -> 404. Fix: publish 0.7.0 only once the site serves it; check the link as a release step.

Clarity:

K2. README.md:67 `make format` sentence: "With an ern before 0.16.0, make format lays out each module it reads in that ern's layout. It leaves one it does not read as it stands, writes the error, and fails." Read twice: "reads" means parses, "one it does not read" cryptic; names a hazard without result or remedy. Under 0.15.0 and 0.14.2 make format exits 0 and rewrites connection.ern, listener.ern, shell.ern; 0.16.0's format --check (make test) then refuses all three. `ERN=/home/jocke/opt/ernest-0.15.0-release/bin/ern make format; git status --short`. Also opens the ERN= paragraph, where it does not belong. Fix: move to the paragraph before; "An ern before 0.16.0 does not refuse make format: it rewrites the modules in its own layout, which make test then refuses, and git checkout -- src tools undoes it; a module it cannot parse it leaves alone, writes the error and fails."

K3. README.md:65 "stops each target below that builds the program": scans as "below that"; "below" points past the next paragraph to the code block; reader works out which are not stopped (format, xterm, clean, uninstall). Fix: "Of the targets listed below, each that builds the program stops under an ern older than the release package.conf names; make format does not."

K4. README.md:63 "and the program is then brought to that release": passive; who, and what the user does meanwhile; half-contradicts "or a later one". Fix: "...a later release of ernest_httpd then rises to it; until then, use the release package.conf names."

K5. README.md:12 "for the release the page names": which page? Fix: "Each page there names its release; make doc writes this checkout's under build/doc/."

K6. README.md:65 mixed spellings: "from 0.14.0 on", "Release 0.13.0", "Releases 0.11 and 0.12", "before 0.11.0". Fix: one way.

K7. README.md:106 the quoted refusal is a 0.6.0 installation's, not this release's; real line opens `ern run: PREFIX/lib/ernest_httpd/build/ernest_httpd.erc: `. Fix: "as 0.16.0 refuses an installation 0.15.0 built".

K8. build/doc/ernest_httpd/config.md errorText: `the member "port" named twice in the object at line 1, column 1`; line 1 column 1 is the top-level object, which never holds port; the example config's real refusal is `... at line 3, column 5`. Fix: a listener's object's position.

K9. README.md:71 `make lib        # lib/ filled by ern unpack` is the only non-verb-phrase comment. Fix: "fills lib/: ern unpack unpacks each archive package.conf names".

Notes: pages.diff's "Only in build/doc: index.md" is a stale file of the session's build/doc (0.16.0 writes only _index.md). VERSION reads 0.6.0 at this commit; release commit bumps it.

Ernest's:

KE1. At the prompt, `use ErnestHttpd.AccessLog` refused `no module ErnestHttpd.AccessLog is in scope` help `:load ErnestHttpd.AccessLog puts it in scope`; next input `AccessLog.line(...)` gets `[unknown-module] no module AccessLog under the source root or on the load path` with help ``write `use ErnestHttpd.AccessLog`, and `AccessLog.line` then names it``, the use just refused. `printf 'use ErnestHttpd.AccessLog\nAccessLog.line(AccessLog.Entry(remote = "::1", time = 0, request = None, status = 408, size = 15))\n:quit\n' | ern shell`. Ask: when not in scope, the help names :load first. A page's example pasted at the prompt meets it at its first line; the guide's §11 says it.

KE2. Under a use, a value is printed whole, in a form the shell refuses: after `use ErnestHttpd.WebSocket`, `Left(ErnestHttpd.WebSocket.TooBig) : Either(WebSocket.Error, ...)`; typing it back is refused [overqualified-name]. Pages show `// => Right([ErnestHttpd.WebSocket.Text("Hello")])` under `use ErnestHttpd.WebSocket`. 0.16.0's note and §11.2 list types, :browse and :doc in session names, silent on values. Ask: print values in the session's names, or say a value is printed whole. (Same as C's E1.)

KE3. The stale-installation refusal advises `ern build compiles it again` to an installation with no sources; the README corrects it (line 106). Probably known.

## C, the code reader

No defect. Design silent or incomplete:

C1. BOM-led configuration now accepted, silently. config.ern:113-125 read -> String.fromUtf8 -> parse -> Json.parse; 0.15.0 refused `is not JSON: unexpected byte 0xEF at line 1, column 1`, 0.16.0 passes over it (G.6). Design §4 silent, no test, no CHANGES line. Reaches §11: shell.ern:454 reads a client Text `\u{FEFF}{"resize": [24, 80]}` as a resize, where it closed 1008. Probe c/probe/bom.ern. Fix: §4 sentence, test, CHANGES line.

C2. §12 *The helper's failure* incomplete. (a) "at an attach, a key, a resize or its end" omits the attached shell's `Written` -> writtenBy -> readNext (session.ern:413-433) sends Read, readForever faults; the commonest trigger for an attached session. (b) "the session's own call, a Resize's Os.resize or the end's Os.closeInput" omits Os.startTerminal in serve (session.ern:161): E.23 faults it where the helper fails as the program starts; session's process ends with the sessions' Attach in its mailbox, told nothing; sessions already logged `a shell started` and counted it; shell closes 1011 at idle deadline. §12's "a start that fails ... 4003" covers Left only. Probe c/probe/helper.ern: one ern_exec per program; after killing the helpers Os.resize faults with Fault("the runtime's helper ern_exec failed"); a new startTerminal in the same run succeeds, so (b) needs the helper to fail inside the start, rare. Fix: add `a Written`; add the start's Os.startTerminal.

C3. TLS reread key/cert unreadable fails every handshake, server says nothing. connection.ern:100-108 nextRequest `Left(_) -> Tcp.close`; §2, §6. 0.16.0's first read now names the cause: probe c/probe/reread.ern (key mode 000, after 2-minute reread) gives Left(Io.Other("reread/key.pem: permission denied")); client sees Left(Closed). Operator whose renewal leaves the key unreadable sees every HTTPS connection fail with no line. Logging every first-read Left(Other) is no fix: a client writing plain text gives Left(Other("TLS server: In state hello at tls_record.erl:524 generated SERVER ALERT: Fatal - Unexpected Message {unsupported_record_type,71}")) (probe c/probe/tlsread.ern), a stranger-made log line per connection. Fix for the session: a known issue (narrower promise) or a design decision; see E4.

Clarity:

C4. connection.ern:26-28 (module doc) and :97-99 (nextRequest comment) cite design §2 for "a handshake that fails closes the connection as a read that fails does"; the rule is §6's first paragraph. Fix: cite §6.

C5. `cause` names an Io.Error or a Json.Error: Config.errorText (config.ern:169-176, 3 bindings), Static.refused and its feeders (static.ern:246, 269, 284, 294, 324, 344-345, 524). Style glossary: cause is a fault's cause, error an error a function answers. Fix: rename to error (or ioError/jsonError inside errorText).

C6. listener.ern:101 `Io.log("cannot accept: " <> Io.errorText(error))`; every other line binds `let errorText = Io.errorText(error)` and a hole (access_log.ern:102, session.ern:177, config.ern:170, ernest_httpd.ern:145), as the style guide's example. Fix: same two lines.

Ernest's:

E1. Io.show's form no longer reads back under a `use`: E.1 says a constructor is written as code outside its module writes it, "the one form that reads back as code from any module"; under `use ErnestHttpd.WebSocket`, `ErnestHttpd.WebSocket.Text("Hello")` is refused `[overqualified-name] ... is written longer than its shortest resolving form` (probe c/probe/longname.ern). So the `// =>` lines of the 27 examples with a use show names their code may not write. Principle 1. Ask: E.1 qualifies its promise, or show writes under the example's uses, as the shell does for :doc.

E2. Each exported example repeats a `use` of its own module (§11.2: an exported declaration's example is a module of its own at the root): 25 of 35 examples, 27 use lines, 12 in web_socket.ern. Principle 5. Ask: give an exported declaration's example its own module's last segment.

E3. Json.errorText writes U+FEFF bare, invisible: a second BOM gives `is not JSON: unexpected '﻿' at line 1, column 1`, reads as ''. E.1's show escapes controls, bidi controls, line/paragraph separators, not format characters (U+FEFF, U+200B). Principle 3. Maybe issue 44's.

E4. E.18 gives an unreadable reread file the same Left(Other(text)) as any stranger's failed handshake; told apart only by matching text against the configured paths; the host's reason carries host internals (tls_record.erl:524). Principle 3. Ask: a way for a listener's owner to learn its files failed, apart from each socket's first read.
