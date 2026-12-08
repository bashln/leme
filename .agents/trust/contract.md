# Trust contract

Inverted pyramid, cheapest first:

1. **Codebase** — API and structure that make the mistake impossible. Change the
   API before writing a prompt.
2. **Static** — `checks.tsv` below. Lint, types, tests, CI. They always run.
3. **Verify** — `bin/trust-check` compares output with `baseline.json`. A
   regression fails the gate.
4. **Prose** — this file and `AGENTS.md`. Only for judgement that does not become
   a check.
5. **Human** — enters on a failed gate, a destructive action or a secret. Never
   on an ordinary diff.

A repeated correction becomes a line in `checks.tsv`, not new prose. If the
mistake cannot become a check, this file gets an example of the failure mode.

## Usage

```sh
bin/trust-check                 # compare with the baseline
bin/trust-check --baseline      # capture a clean state; refuses failures
bin/trust-check . --baseline --accept-failing   # record debt explicitly
bin/trust-check --json          # output for the bot
```

`baseline.json` stores each check's status and output hash. Only a pass -> fail
transition closes the gate. A failure already in the baseline is recorded debt,
not a regression.

## Repository checks

The gate covers types (root and mobile), lint (mobile), `cargo fmt`,
`cargo clippy`, the web suite (`runtime`, the only check skipped by `--static`)
and `cargo test`.

Checks that print timing or progress (`clippy`, `runtime`, `rust-test`) keep their
full output in `${TMPDIR:-/tmp}/monocode-<check>.log` and print only the last
lines on failure. Success keeps a stable hash; failure arrives with a trail.

`runtime` runs vitest with `--maxWorkers=2`. With the default worker count, nine
`FilePaneNavigation` tests time out inside `vi.waitFor` on a loaded machine while
passing in isolation. The cap is an environment fix, not a retry: a real failure
still fails, and the suite stays deterministic enough for a baseline.

`mobile-tests` runs the phone app's own suite. Its vitest config points at
`mobile/` and pins one worker, because the tests render React Native surfaces in
happy-dom and contend badly when parallel.

`host-tests` clears `GIT_*` and `core.hooksPath`. The host tests create temporary
repositories and run `git commit` inside them; a developer's global hooks (this
machine runs a gate on every commit) would otherwise fire in the fixture and fail
the commit. The isolation is the test's business, not the machine's.
