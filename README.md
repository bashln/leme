<h1 align="center">Leme</h1>

<p align="center"><strong>The cockpit for your coding agents.</strong></p>

![Leme desktop app](./docs/screenshots/desktop-main.png)

<p align="center">
  <a href="./LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-blue"></a>
  <a href="https://github.com/bashln/leme/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/bashln/leme/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/bashln/leme/actions/workflows/android.yml"><img alt="Android" src="https://github.com/bashln/leme/actions/workflows/android.yml/badge.svg"></a>
</p>

Leme runs the agents you already use — Claude Code, Codex, Cursor, OpenCode,
Grok, Antigravity, Pi and others — in one place, on the Linux desktop and on
your phone.

The phone is a remote control: the agent keeps running on your machine, you
follow the session and approve the next step from wherever you are.

## Where this comes from

Fork of [Monocode](https://github.com/hardbeat920/monocode), MIT. The original
repository's history and authorship are preserved in Git; the imported snapshot
is recorded in [UPSTREAM.md](./UPSTREAM.md).

Leme is not affiliated with, endorsed by, or sponsored by Monocode or by the
agent vendors. Third-party marks appear in the interface only to identify the
products the app drives. See [NOTICE](./NOTICE).

## Status

Fork in transition. Not a distributable product yet: branding is still moving,
the updater is disabled and there are no releases. The verification gate is
described in [AGENTS.md](./AGENTS.md).

## Run from source

Needs Node.js 20+, a stable Rust toolchain, and at least one agent installed and
signed in. System dependencies and packaging: [docs/building.md](./docs/building.md).

```bash
npm ci
npm run tauri dev
```

The phone is a separate Expo project in [`mobile/`](./mobile/README.md).

## Documents

- [Credits](./CREDITS.md) — everything imported from another repo, with licence.
- [Provider policy](./docs/provider-policy.md) — the app drives the vendor binary
  and never intermediates credentials.
- [Vocabulary](./docs/vocabulary.md) — the nautical names for people and agents.
- [Brand surface](./REBRAND.md) — what is user visible and what stays internal.
- [Voice mode](./docs/voice-mode.md) — deferred design, kept for later.

## Licence

MIT. See [LICENSE](./LICENSE).
