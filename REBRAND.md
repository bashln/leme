# Brand surface and state

Product: **Leme**. Fork of Monocode, MIT.

Rule: rename what the user and the store see. Internal identifiers stay, because
renaming a crate or a storage key is churn that returns as a cherry-pick conflict
and a data migration.

## Done

| Where | Before | Now |
|---|---|---|
| `src-tauri/tauri.conf.json` | `MonoCode` / `com.monocode.desktop` | `Leme` / `dev.leme.desktop` |
| `mobile/app.json` | `MonoCode` / `hardbeat920.monocode-mobile` / scheme `monocode` | `Leme` / `dev.leme.mobile` / scheme `leme` |
| `src/`, `mobile/src/`, `index.html` | 141 files | `Leme` in every visible string |
| `src-tauri/src/control_cli.rs`, `macos.rs` | CLI text, dev bundle name | `Leme` |
| Updater | upstream releases feed | `github.com/bashln/leme` |
| GitHub star prompt | asked the user's `gh` account to star the upstream repo | removed (component, test, Rust commands) |
| README, NOTICE, LICENSE | upstream page | Leme page, upstream copyright kept |
| Icons | upstream mark | helm emblem, generated for desktop, Android and iOS |

## Kept on purpose

- Crates `monocode-core`, `monocode-gpui`, `mobile-link`; npm `monocode-desktop`.
- `MONOCODE_CONTROL_*` env vars (contract with the injected prompt).
- Storage keys `monocode.*`, database path, `monoartifact:` scheme, QUIC port
  38416. Changing them loses user preference and session state.
- Feature "Monos" in code: renamed to **Crew** as a product decision, see
  `docs/vocabulary.md`.

## Pending

- Website on GitHub Pages (see `TODO.md`).
- `.github/workflows/release.yml` still publishes with the upstream name and
  account.
