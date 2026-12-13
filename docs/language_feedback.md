# Language feedback

What writing Ernest felt against the principles, a line each, carried to Ernest as `CLAUDE.md`'s *The work* says.

The lines are numbered on from the ninety-seven of the rounds before, all answered.

Lines 98 to 102 were found on 2026-12-13 against `ern 0.14.0`, by the release review's readers at `6e91761`, and each was run again by a probe. Each was filed the same day by the Feedback form: 98, 99, 100 and 102 as issues 79 to 82, and 101 as issue 83, which Ernest declined, so the line has gone.

98. **`ern run`'s refusal outside any package writes the `--package-dir` it offers from the working directory, and where that path begins with `-`, the remedy run as written is refused as an option.** Filed as Ernest's issue 79.

    Decided for the patch 0.14.1, §11.7: a path that a help or a refusal writes into a command, or after an option, is written with `./` before it where it begins with `-`, and the clause says "reads the package".
99. **`ern unpack`'s refusal of a package not under `lib` names a download into `lib` where there is no `lib`, and that download then fails.** Filed as Ernest's issue 80.

    Decided for the patch 0.14.1, §11.9: where the manifest names a package and there is no `lib`, `ern unpack` makes `lib` first, and is refused with the host's reason where it cannot.
100. **`Test.reaches` watches only the processes it is given, and the page says nothing of a wait for a process that one of them will spawn.** Filed as Ernest's issue 81.

    Decided for the patch 0.14.1, with no new form: the test waits until the spawner is `Receiving` with nothing queued, then names what it spawned and waits on that, which `Test.reaches`'s page says and shows. Our wait holds as written.
102. **Two sentences of the installation read twice.** Filed as Ernest's issue 82.

    Decided for the patch 0.14.1: `Test.reaches`'s sentence says the host ran a process that was `Suspended` before and after the run, and 0.14.0's note is worded as E.18's sentence.

Lines 103 and 104 were found on 2026-12-13 against `ern 0.14.0`, by the review's fixes, when a test failed at times, and each was run again by a probe. Each was filed the same day, 103 by the Feedback form as issue 84 and 104 by the Defect form as issue 85.

103. **The end of `Test.reaches` leaves the host working in a watched process, so a status read at once can show an idle process `Running`, and neither page says so.** Filed as Ernest's issue 84.

    Decided for the patch 0.14.1, item 282: the runtime keeps one trace session for the node, and a wait monitors no process it watches, so its end leaves nothing in one. Our tests read no activity outside a wait.

104. **`Test.reaches` given 0 ms can read a process `Running` right after another wait, against its page's "The reads the wait makes itself never show a process Running".** Filed as Ernest's issue 85.

    Decided with 103, whose cause it shares; E.24 will also say that a process the host works in for another reason reads `Running`.

Line 105 was found on 2026-12-13 against `ern 0.14.0`, by the release review's round at `2bac6aa`, run again by a probe and filed the same day by the Feedback form, issue 86.

105. **`ern run` refuses a compiled form of another build with `compiled by another build of ern`, naming neither build nor what to do.** Filed as Ernest's issue 86.

    Decided for the patch 0.14.1, item 283: from 0.14.1 on the refusal names both builds and the mend, `compiled by ern 0.14.0, and this is ern 0.14.1; ern build compiles it again`. The words of 0.13.0 and 0.14.0 stay, those releases being out.
