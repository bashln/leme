# Changelog

Notable changes to Leme. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Leme starts from the Monocode 0.16.0 snapshot. The upstream history before the
fork lives in [docs/UPSTREAM-CHANGELOG.md](./docs/UPSTREAM-CHANGELOG.md). The
version line was reset to 0.1.0 because this is a new product, not a release of
the upstream.

## [Unreleased]

## [0.1.3] - 2026-12-08

### Fixed

- The alpha APK was a debug build, so it booted the Expo dev launcher and asked
  for a Metro server instead of starting the app. The release job now builds the
  release variant, which embeds the JavaScript, and signs it with a throwaway
  key. A tester can sideload it without a store account.

## [0.1.2] - 2026-12-08

### Added

- The release publishes the Android APK next to the Linux packages, so alpha
  testers install from the release page instead of a CI artifact.
- Green dependency updates merge automatically; a major bump stops and asks.
- CodeQL, secret scanning and push protection are enabled on the repository.

### Changed

- The agents are the Crew and one agent is a Sailor in every user-visible
  string.

## [0.1.1] - 2026-12-07

### Fixed

- The remote host bootstrap asked for `leme-host-<os>-<arch>.tar.gz` and its
  `.sha256`, an asset the release did not publish. The host package now ships
  `./leme-host` as its launcher and `LEME-LICENSE`, and the release uploads the
  checksum next to the tarball.
- The layout coach mark rendered above dialogs and the command palette, covering
  the settings search field.

### Changed

- Host tests run as part of the gate.
- CodeQL analyses JavaScript and TypeScript on push, pull request and weekly.

## [0.1.0] - 2026-12-05

### Added

- Fork of Monocode at snapshot `09d04436`, MIT, history preserved.
- Leme branding: product name, bundle ids, URL scheme, window title, mobile slug.
- Helm icon set generated for desktop, Android and iOS.
- `docs/vocabulary.md`: Captain, First mate, Sailor, Deckhand, Crew.
- Provider policy: drive the official binary, never intermediate credentials.
- Trust gate covering types, lint, clippy, the web suite and the Rust suite.
- Headless host package (`leme-host-<target>.tar.gz`).
- Android debug APK workflow and a CI workflow that runs the gate.
- Public project surface: security policy, contributing guide, code of conduct,
  issue and pull request templates.

### Removed

- GitHub star prompt and its Rust commands: it asked the user's `gh` account to
  star the upstream repository.
- Upstream update feed; the updater now points at this repository.
- Upstream CI and release workflows, which required the original account.
