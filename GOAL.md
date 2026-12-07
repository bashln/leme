# Goal

Leme is a maintained product, not a snapshot. The goal is a public repository
that a stranger can install from, trust, and contribute to, and that stays that
way after every change.

A defect found is a defect fixed, in the same session, with a check that keeps it
fixed. If a check is impossible, the reason goes in the defect log below.

## Invariants

Each one is enforced, not remembered.

| Invariant | Enforced by |
|---|---|
| Types, lint, clippy and both test suites pass | `bin/trust-check` in CI, required on `main` |
| The public surface exists and is coherent | `bin/readiness`, part of the gate |
| No upstream URL or OTA channel in shipped code | `readiness` grep over code paths |
| Attribution and licences preserved | `readiness` file list and `CREDITS.md` |
| One version across manifests, changelog matching | `readiness` |
| Only workflows we own | `readiness` |
| A release builds from a tag and installs | Release workflow, verified by running the artifact |
| The phone app builds | Android workflow, APK artifact |
| A green dependency update merges without a human | `dependabot-automerge.yml`, merges after the gate passes |

## Rules

- English everywhere except the brand and conversation with the owner.
- A new noun in the UI gets a line in `docs/vocabulary.md` first.
- Internal identifiers stay; only what the user or the store sees is renamed.
- Every imported repository keeps its licence and a line in `CREDITS.md`.
- The app drives the vendor binary. No credential handling, ever.

## Defect log

Open defects, highest impact first. A fixed defect leaves a test behind.

| # | Defect | Severity | State |
|---|---|---|---|
| 1 | Layout coach mark rendered above dialogs and the command palette | medium | fixed, `NewLayoutNotice.test.ts` |
| 2 | Host package shipped an upstream-named launcher and licence file | medium | fixed |
| 3 | Remote bootstrap looked for a host asset name the release never published | high | fixed and verified on the published v0.1.1 asset |
| 4 | Upstream release tags pointed at pre-fork code | high | fixed, only `vendor-*` kept |
| 5 | "Monos" feature name still upstream vocabulary | low | fixed: Crew and Sailor in every user-visible string |
| 6 | Automatic updates disabled until a signing key exists | low | open, needs a key in the vault |
| 7 | Host tests ran outside the gate | medium | fixed, `host-tests` check |
| 8 | Release published the unpacked host tree and no checksum | high | fixed |
| 9 | Secret scanner blocked a push on a generated server password | low | fixed, inline allow with the reason |

## Known limits

- The desktop GUI is verified on this machine under Xvfb with a window manager.
  A real GPU and a real window manager can differ; the release artifact is
  launched, not just built.
- Flaky jsdom tests need `--maxWorkers=2`; the reason is recorded in the gate
  contract rather than hidden behind retries.
