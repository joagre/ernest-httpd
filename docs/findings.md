# Findings

The release review of 0.6.0 at `cef0069`, on Ernest 0.15.0: K, the cold reader, over the diff since `v0.5.1` of what a user reads, and C, the code reader, over its area's diff since `v0.5.1` and each declaration that 0.15.0's notes touch.

## The lines

- K1, the module pages link to a page of 0.5.0: dropped, since the page names its release, as `docs/release.md`'s step 2 has the sentence, and Ernest's session refreshes the pages at this release.
- K2, `VERSION` still 0.5.1: dropped, since the release sets it, as `docs/release.md`'s step 7 has it.
- K3, the note's `make test` refusing first: fixed in the note, and design §13 gains `make test`'s refusal.
- K4, the note's `make install` refusing before anything is changed: fixed in the note and in design §13, before it installs anything.
- K5, the note's checkout of 0.5.1 that removes its `lib/http`: fixed.
- K6, the note's line of two changes: split in two.
- K7, `errorText`'s page, two phrases read twice: fixed.
- K8, the README's older `ern` lines: fixed, 0.14.2 writing one line and 0.13.0 two.
- K E1, a repeated member has no position: `language_feedback.md`'s line 107, Ernest's issue 111.
- K E2, a byte-order mark refused as a byte: `language_feedback.md`'s line 108, Ernest's issue 112.
- K E3, what 0.13.0 does with a package written for 0.15.0: dropped, a past release's.
- C1, `shown`'s comment claims more than it escapes: fixed, and the two spellings of one control join the known issue on controls in *The configuration*.
- C2, `notJson`, a helper of one use: inlined into `errorText`.
- C3, `writesJsonErrors` claims a backtick it does not test: fixed, one case to each constructor under the prefix's rule.
- C4, the name `NotJson`: dropped, since it names what `Json.parse` refused, and the rename would cross the design, the code and the pages for a name no operator reads.
- C5, `ErnestHttpd.ran` and `Smoke.ranSmoke` alike: dropped, older than the release, and one export from Smoke for a test's sake widens its listing.
- C E6, a repeated member's name in `Io.show`'s spelling: `language_feedback.md`'s line 109, a comment on Ernest's issue 108.
- C E7, G.6 silent on the case of `errorText`'s hexadecimal: dropped, since its example, `byte 0xC3`, shows it.

## K, the cold reader

### Defects
1. README.md:12, the module pages link: the page is headed "For ernest-httpd 0.5.0" and its Config.errorText still gives `names the member , the name and  twice`; a reader of 0.6.0 is sent to another release's pages, unsaid. Fix: say the site's pages are those of the release each page names, and that make doc writes this checkout's own under build/doc/.
2. VERSION is still 0.5.1 at cef0069: make release wrote build/ernest_httpd-0.5.1.tar.gz. Fix: raise VERSION when the unreleased section opens; drop if the release step does it by design.

### Clarity
3. CHANGES bullet 4, "refuse first in their own words": only make release refuses first; make test runs ern unpack and ern build src before `... has no .git`; in a source download lib/ is empty, so ern unpack's line comes first. Fix: "make release refuses first, and make test after its build and before any test, each in its own words".
4. CHANGES bullet 6, "make install refuses before anything is changed": in a fresh checkout it unpacks lib/http and builds first; only the prefix is untouched; the shell's `/bin/sh: 1: git: not found` comes before. Fix: "refuses before it installs anything".
5. (read twice) CHANGES bullet 1, "A checkout of 0.5.1 removes its lib/http first, as ern unpack then says": reads as the checkout's own act. Fix: "In a checkout of 0.5.1, remove lib/http first, as ern unpack says: ...".
6. (read twice) CHANGES bullet 3 carries two changes and two "where it was" halves. Fix: split in two.
7. (read twice) config.md errorText: "`not UTF-8` for a text that is not, without its bytes" (whether it follows `cannot read the file: `; "without its bytes" opaque) and "as Json.errorText writes it alone". Fix: "`not UTF-8` among them, the bytes not shown; ... in Json.errorText's words with no `is not JSON: ` before them".
8. README.md:65, "with lines that name both releases. For 0.14.2 the first is": 0.14.2 writes one line only, 0.13.0 two. Fix: "For 0.14.2 it is ...; for 0.13.0 the first of two is ...".

### Ernest's
E1. RepeatedMember has no position (G.6: "which the host's reader gives none of"): with "port" in every listener, `config.json: the member "port" named twice` does not say which listener. Ask: a position, or the object's path.
E2. A UTF-8 byte-order mark is refused as `unexpected byte 0xEF at line 1, column 1`; RFC 8259 §8.1 lets a parser ignore one. Ask: skip it, or name it. Minor.
E3. Past releases, no ask: 0.13.0's ern unpack unpacks http 0.3.0 before its ern build refuses; its ern run on a 0.6.0 installation says only `compiled by another build of ern`.

### Kept
make without lib archive (exact, exit 2); curl line and build; 0.5.1 checkout's "remove it" line; http_head.beam no path, archive carries lib/http; ERN= 0.14.2 and 0.13.0 lines exact; not-JSON and repeated-member lines; replaced ern line exact; make install installs examples/assets (checkout, git archive, unpacked release with git off PATH); git off PATH refusal exact, prefix never created; make release with no .git exact; no sha256sum refusal before any test; full make release 217/55 cases; make run 200/404/301/client.js; errorText entry matches.

### Not tried
ern before 0.11, 0.11, 0.12 (not installed); 0.5.1's empty checksum (out of proportion); git present but not answering (no root); a later ern refusing 0.6.0 (none exists).

## C, the code reader

Read: the diff of src, examples, package.conf, .gitignore, .github and docs/design.md since v0.5.1; changed declarations Config.errorText, notJson, shown, invalid and callers (ErnestHttpd.started, refused, servesTheExample, Smoke.configured); for 0.15.0's notes every Address.call/callForever (none can reach its own process, no wrap calls), every Os.run (all tests) and Process.live/owned filter, Session's Os-standing declarations (§12, nothing 0.15.0 changes), all 13 local fns (all annotated), no foreign fn, no hand-written Tcp.readLine. Summary: the diff keeps §4, none of 0.15.0's changes reaches a declaration. Built in /home/jocke/opt/httpd-0.6.0-work/c/ernest-httpd; config tests 26 pass.

### Defects

1. config.ern:600-604, `shown`: its comment says U+007F is escaped "so that a control character is seen", but Json.encode writes U+0080..U+009F, bidi controls and U+2028/2029 bare, so an Invalid value puts them raw on stderr: `"canonical-host": "a‮b\u009bc"` gives `canonical-host must be a host, with or without a port: "a 342 200 256 b 302 233 c"` (od -c). New in this release: one character, two spellings: `{"d\u007f": 1}` gives `the configuration must hold no control character: "d\u007f"`, while `{"d\u007f": 1, "d\u007f": 2}` gives `the member "d\u{7F}" named twice` (Io.show). The code keeps §4 to the letter; the gap is the design's. Fix, the user's: write a string inside an Invalid value as Io.show writes a String, §4 gaining it; at the least correct shown's comment (only U+0000..U+001F and U+007F escaped).

### Clarity

2. config.ern:174-182, `notJson`: a 9-line helper with one use; its local `let errorText` takes the module's exported name; its comment calls the repeated-member text JSON inside `NotJson`. Two clauses of errorText replace it: `| NotJson(Json.RepeatedMember() as cause) -> Json.errorText(cause)` and `| NotJson(cause) -> "is not JSON: " <> Json.errorText(cause)`; tried: builds, format clean, 26 cases pass, 9 lines shorter. Fix: inline, drop notJson.
3. config.ern:1473-1477, `writesJsonErrors`: comment says "a printable ASCII byte as its character but the backtick" but no input holds a backtick (`{"a": \`}` gives `unexpected byte 0x60 at line 1, column 7`, unchecked); "each with its line and column" covers the end, which has none; the eight cases test Json's wording, where the program's work is the prefix and its absence for RepeatedMember. Fix: one input per constructor (UnexpectedEnd, UnexpectedByte, UnexpectedSequence) under a comment stating the prefix rule, or add the backtick input. writesErrorTexts' NotJson(UnexpectedEnd) case repeats the first.
4. The name `NotJson` (§4, config.ern:102) holds RepeatedMember, which RFC 8259's grammar admits and the code's comment calls JSON; predates the release. Fix, design: name it after what refused it, e.g. `Unparsed(Json.Error)`.
5. `ErnestHttpd.ran` (ernest_httpd.ern:293-303) and `Smoke.ranSmoke` (smoke.ern:1046-1059): both Process.runEach over Os.run with the same Left(reason) -> Left(Io.Other(Io.show(reason))) mapping, in two modules (tests). Fix: export one `ran` from Smoke, §13 naming it.

### Ernest's

6. `Json.errorText` writes a member's name as an Ernest literal (`"d\u{7F}"`, Io.show) though the text it reports on is JSON; a reader who knows JSON expects `"d\u007f"` (principle 1). Json.encode writes U+007F..U+009F, bidi controls and separators bare, as RFC 8259 allows, so a program quoting a JSON value in an error escapes them itself (config.ern's shown does U+007F by hand, one place). Ask: one escaped spelling for JSON text shown to a person: errorText's name as JSON writes it with every control escaped, or a library function for it.
7. G.6 never states the case of errorText's hexadecimal digits (only the example `byte 0xC3` shows upper case, and tests depend on it), and says "at least two digits" of a byte, which always has two.
8. Nothing refused, no message unclear; an `as` pattern inside a constructor pattern compiled as §5.10 states. No toolchain defect.
