# Language feedback

What writing Ernest felt against the principles, a line each, carried to Ernest as `CLAUDE.md`'s *The work* says.

The lines are numbered on from the ninety-four of the rounds before, all answered.

Lines 95 and 96 were found on 2026-12-06 against `ern 0.13.0`, by the release review's readers at `7e5a145`, and each was run again by a probe and filed the same day by the Feedback form, issues 64 and 65.

95. **`ern unpack` checks no manifest's `ernest`: it unpacks a package written for a later release, which `ern build` alone refuses, and an earlier `ern` whose own library holds a module a package names refuses that package by its module and not by its release.** Filed as Ernest's issue 64.

    Taken whole, for Ernest's next release, its item 235: each job that reads the root package's manifest refuses an `ern` below its `ernest` before the entries, in `ern build`'s words under its own name; 0.11.0 and 0.12.0 keep their line, which the note's *Moving from 0.3.0* answers.
96. **E.23 names the calls that fault where the runtime's helper fails, `start`, `startTerminal`, `read`, `write`, `resize`, `signal` and `closeInput`, and not `readForever`, which faults so too.** Filed as Ernest's issue 65.

    Taken as asked: E.23's list names `readForever`, the behavior and its page already so.

Line 97 was found on 2026-12-08 against `ern 0.13.0`, while closing our issue 1, run again by a probe and filed the same day by the Feedback form, issue 72, after Ernest's session read it apart from issue 57.

97. **`ern run` started outside any package refuses a module that the named `.erc`'s own package holds, and says neither that it read the installation's package nor that `--package-dir` names the one the file stands in.** Filed as Ernest's issue 72.

    Taken as asked, for Ernest 0.14.0, its item 248: where `ern run`, `ern test` or `ern shell` given a file starts outside any package with no `--package-dir`, and a directory above the file holds `package.conf`, the refusal ends `; started outside any package, ern run read the installation's package, and --package-dir app reads the one app/build/app.erc stands in`, or says `read no package` where the installation holds none.
