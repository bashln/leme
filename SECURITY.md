# Security policy

## Reporting a vulnerability

Use GitHub's private vulnerability reporting on this repository: **Security →
Report a vulnerability**. Do not open a public issue.

Include what you did, what happened, and what you expected. If the report
involves a credential, never paste the value; say which credential and where it
was exposed.

We aim to acknowledge a report within five business days.

## Supported versions

Only the latest `main` and the most recent release receive fixes. There is no
long-term support branch yet.

## Scope

In scope:

- The desktop app, the mobile app and the headless host in this repository.
- Pairing, the QUIC transport, device credentials and the remote SSH path.
- Anything that lets a peer read, write or execute beyond what the user approved.

Out of scope:

- The provider CLIs themselves. Report those to Anthropic, OpenAI, Cursor or the
  respective vendor.
- Vulnerabilities that require an already-compromised machine or a modified
  binary.

## What we never do

- We do not store, proxy or intermediate provider credentials. See
  [docs/provider-policy.md](./docs/provider-policy.md).
- We do not ship a modified vendor binary.
