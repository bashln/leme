# Upstream

Snapshot imported from `https://github.com/hardbeat920/monocode`.

| Field | Value |
|---|---|
| Imported SHA | `09d04436` |
| Snapshot date | 2026-11-12 |
| Licence | MIT (see `LICENSE`) |
| Import tag | `vendor-09d04436` |
| Our repository | `https://github.com/bashln/leme` |

## Fork rule

This repository is a cold fork: we diverge in product, not in history.

- `upstream` stays configured and is never used for rebase or merge.
- Until the independence cut, run one maintenance pass a month:
  `git log --oneline vendor-09d04436..upstream/main`, then cherry-pick provider,
  security and transport fixes.
- After the cut tag, upstream is read-only reference.

## Trademark

MIT covers the code, not the mark. Name, icon, visual identity and bundle ids are
ours. Nothing here presents itself as an official Monocode release.

## Credit

Anything imported from another repository keeps its licence and gets a line in
[CREDITS.md](./CREDITS.md). Do not rewrite history and do not remove copyright
notices.
