# Changelog

Notable changes to Leme. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Leme starts from the Monocode 0.16.0 snapshot. The upstream history before the
fork lives in [docs/UPSTREAM-CHANGELOG.md](./docs/UPSTREAM-CHANGELOG.md).

## [Unreleased]

### Added

- Fork of Monocode at snapshot `09d04436`, MIT, history preserved.
- Leme branding: product name, bundle ids, URL scheme, window title, mobile slug.
- Helm icon set generated for desktop, Android and iOS.
- `docs/vocabulary.md`: Captain, First mate, Sailor, Deckhand, Crew.
- Provider policy: drive the official binary, never intermediate credentials.
- Trust gate covering types, lint, clippy, the web suite and the Rust suite.
- Headless host package (`leme-host-<target>.tar.gz`).
- Android debug APK workflow.

### Removed

- GitHub star prompt and its Rust commands: it asked the user's `gh` account to
  star the upstream repository.
- Upstream update feed; the updater now points at this repository.
- Upstream CI and release workflows, which required the original account.
