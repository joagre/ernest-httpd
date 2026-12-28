# Language feedback

What writing Ernest felt against the principles, a line each, carried to Ernest as `CLAUDE.md`'s *The work* says.

The lines are numbered on from those of the rounds before, all answered.

119. **A server that asks for a socket's remote address first seldom learns why its handshake failed.** Found on 2026-12-28 against `ern 0.17.1` by the build of the listener's own file, and filed the same day by the Feedback form as Ernest's issue 171.

Lines 120 to 128 were found on 2026-12-28 against `ern 0.17.1` by the full review at `9c129af`, each shown again by a probe, and filed the same day by the Feedback form.

120. **`Tcp.listen` answers `Invalid` for a host and for a port, and does not say which.** Filed as Ernest's issue 172.

121. **`Os.read` tells a program's exit only once nothing holds its terminal, and no function tells the exit itself.** Filed as Ernest's issue 173.

122. **A program's end leaves what it started in a process group of its own, and Os has no function that ends it.** Filed as Ernest's issue 174.

123. **A helper that should end with its owner is written by hand, and the function that does it is the runtime's own.** Filed as Ernest's issue 175.

124. **After a write that timed out, a program learns that it is done only by writing nothing in a loop.** Filed as Ernest's issue 176.

125. **A `Test.Result` does not enter a `<-` block of an `Either`.** Filed as Ernest's issue 177.

126. **A `<-` block whose steps fail with different types converts each by hand.** Filed as Ernest's issue 178.

127. **E.18 does not say when a listener's file that could not be read is read again.** Filed as Ernest's issue 179.

128. **`Fs.stat` answers `Other` for a device and a named pipe alike, where `Fs.append` takes the one and refuses the other.** Filed as Ernest's issue 180.

129. **The help for a call in a `receive` guard sends the reader to a form that takes other messages.** Found on 2026-12-28 against `ern 0.17.1` by the build of the review's connection fixes, and filed the same day by the Feedback form as Ernest's issue 181.

Lines 130 and 131 were found on 2026-12-28 against `ern 0.17.1` by the build of the review's configuration fixes, and filed the same day by the Feedback form.

130. **A call of a process that may have ended has no form without a time.** Filed as Ernest's issue 182.

131. **No function resolves a path's `.` and `..` as text, so a check that one path stands under another is written by hand.** Filed as Ernest's issue 183.

Lines 132 and 133 were found on 2026-12-28 against `ern 0.17.1` by the full review, and filed by the Feedback form once release 0.8.0 was out.

132. **E.23 does not say that a program `Os` starts keeps the capabilities `ern` was started with.** Filed as Ernest's issue 184.

133. **No function answers the limit of open files, so a server cannot check at its start that it covers its connections.** Filed as Ernest's issue 185.
