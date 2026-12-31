# Language feedback

What writing Ernest felt against the principles, a line each, carried to Ernest as `CLAUDE.md`'s *The work* says.

The lines are numbered on from those answered.

135. **The report does not say that an owned process may run on after its owner has died, where it waits on something else the owner owns.** Found on 2026-12-31 against `ern 1.0.0` by the build that took `Process.spawnOwned`, and filed the same day by the Feedback form as Ernest's issue 207. Taken for 1.0.1, as a sentence of Appendix E.21; the behavior stays.

136. **The style guide does not say what happens to a `let` read once, in a hole, where its value fits a line and the string no longer does once the value stands in it.** Found on 2026-12-31 against `ern 1.0.0` by the sweep to its style guide, and filed the same day by the Feedback form as Ernest's issue 208. Taken for 1.0.1: every such `let` stays.

137. **`Ansi`'s page styles a text and does not say how to get the text back without its styling.** Found on 2026-12-31 against `ern 1.0.0` by the smoke test's own line, and filed the same day by the Feedback form as Ernest's issue 209, as a function `Ansi` lacks. It lacks none, since one call of `Regex.replace` does it. What is left is the page's silence. Taken for 1.0.1, as an example on the page.

138. **The deployment guide's unit for systemd does not say `KillMode=mixed`, and without it a program that ends its own programs in order faults at a stop.** Found on 2026-12-31 against `ern 1.0.0` by the cold reader of 1.0.0's release review, and filed the same day by the Feedback form as Ernest's issue 210. Taken for 1.0.1, in the unit of the guide's section 1.5; the README's unit has the line already.
