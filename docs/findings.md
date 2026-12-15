# Findings

The release review of 0.5.1 at `a3327e0`: K, the cold reader, over the diff since `v0.5.0` of what a user reads, on Ernest 0.14.2, 0.14.1 and 0.14.0. C did not read, since the patch adds no process, no protocol and no table of state.

## The lines

None is open: the log's *The release review of 0.5.1* says how each was closed.

## K, the cold reader

### Defects

1. README, *Building*, "A checkout needs git too": without git, `make install` from a checkout installs without `examples/` and `assets/` and exits 0, so the installed README links to a page that is not there. A tree with no `.git` installs every document. Fix: refuse before anything is changed.
2. `CHANGES.md` 0.5.1, "`make release` outside a checkout": kept in an unpacked archive, and not in a tree made by `git archive`, which has `tools/` and no `.git`. There the tests run first, and the end is `docs: git ls-files failed`. Design §13 is exact, and the note is wider. Fix: the note says "in a directory without `tools/`".
3. The Makefile's head, "its refusals first, then make test and make doc": an application's `make release` runs no `ern doc`. Fix: name the pages in the library's line.
4. README, "`make release` needs `sha256sum`": where it is missing, the target finds out at its last step and leaves an empty checksum beside the archive. Fix: look for it among the first refusals.
5. `CHANGES.md` 0.5.1 leaves out a new public name, `Static.Response`. Fix: one line.

### Clarity

6. The note's first item, read twice: its reason belongs to a replaced `ern` and not to the move to 0.5.1. Fix: say the two cases apart.
7. The note's second item: an operator's `ern` can stay for a shell, and not for the installation's smoke test. Fix: say so.
8. The note's last item, read twice: it reads as if 0.14.0 no longer passed, and "the program" is the shell's. Fix: say the releases plainly.
9. The note's marks "§13" and "§12" are not introduced, as 0.5.0's were by "each where the design holds it". Fix: put the clause back.
10. README, *Running*, read twice: "`make install` from the program's archive is what builds it again" is there to overrule the quoted message's advice and does not say so, and leaves out a checkout and an unpacked archive. Fix: say both.
11. README, "A checkout needs git too" does not say for what: `make` and `make doc` run without it. Fix: name the targets.

### Ernest's

12. The refusal's `ern build compiles it again` does nothing in an installation, where no source stands: `ern build .` prints nothing and exits 0.
13. `ern doc` writes an exported alias as its expansion, so the page of `Static.Response` shows no signature that uses it.

Kept: the build, the tests and the archive on 0.14.2; `make install` from the archive under each of the three releases; all six pairs of one release's installation under another; a shell of 0.14.0 and of 0.14.1 attached to the server on 0.14.2; and 52 responses, the same from 0.5.0 and from this commit but for `Date`.
