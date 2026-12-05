# Contributing

Leme is a fork of [Monocode](https://github.com/hardbeat920/monocode). Small,
focused changes are the ones that get reviewed.

## Before you start

- Read [AGENTS.md](./AGENTS.md), [UPSTREAM.md](./UPSTREAM.md) and
  [docs/provider-policy.md](./docs/provider-policy.md). The provider policy is not
  negotiable: the app drives the vendor's official binary and never intermediates
  credentials.
- Every document, commit message and user-visible string is English. The only
  name that is never translated is the brand, `Leme`.
- Anything imported from another repository keeps its licence and gets a line in
  [CREDITS.md](./CREDITS.md).

## Workflow

1. Fork or branch. Never rewrite `main`'s history.
2. Make the smallest change that solves the problem.
3. Run the gate and paste its output:

   ```bash
   bin/trust-check
   ```

   A passing build is not a passing gate. `bin/trust-check` compares against
   `.agents/trust/baseline.json` and fails on a regression.
4. If you changed behaviour, add or update the test that proves it.
5. Open a pull request using the template.

## Commits

Present tense, imperative, one idea per commit. Prefix with the area when it
helps: `ci:`, `docs:`, `mobile:`, `gate:`, `fix:`.

## Reporting a bug

Use the issue templates. Include the provider CLI and its version, the platform,
and the smallest reproduction you can build. Remove credentials, tokens and
personal paths from logs before pasting them.

## Security

Do not open a public issue for a vulnerability. See [SECURITY.md](./SECURITY.md).
