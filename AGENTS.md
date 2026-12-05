# AGENTS.md

Global rules apply here in addition to this file:
`~/.config/agents-global/AGENTS.md` (autonomy, secrets, output contract) and
`~/.config/agents-global/directorate.md` (approval and escalation). This file
carries only what the repo does not tell on its own.

Repository gate: `bin/trust-check` — contract in `.agents/trust/contract.md`,
checks in `.agents/trust/checks.tsv`. Paste the gate output before declaring
anything done.

Every document, commit message and user-visible string is English. The only name
that stays untranslated is the brand, `Leme`.

## Facts the code does not tell

- This repo is a fork of Monocode (MIT). Anything imported from another
  repository keeps its original licence and gets a line in `CREDITS.md`. Fork
  does not erase authorship: never rewrite history or drop copyright notices.
- Headless for real: builds pass, but the GUI does not open without `Xvfb` plus a
  window manager. With no WM the Tauri window is 10x10 and the screenshot is
  black.
- `bin/trust-check` needs the `GIT_*` environment unset for the test checks; the
  commit hook leaks `GIT_INDEX_FILE` into the worktree tests.
