# Public readiness

The goal: a stranger can land on this repository, understand what it is, build
it, trust it, and contribute without asking anyone a question.

`bin/readiness` checks the mechanical half on every run. `bin/trust-check` runs
it as one of the gate checks. The half a script cannot check is listed at the
end and is owned by a person.

## What the repository must have

| Requirement | Why it matters | Checked by |
|---|---|---|
| README that says what it is, what it reads from disk and how to run it | first thing a visitor reads | `need README.md` |
| Licence with the upstream notice preserved | MIT requires keeping the notice | `need LICENSE` |
| Attribution for every imported repository | credit, and the licence condition | `need CREDITS.md`, `need NOTICE` |
| Contribution guide with the gate command | a contributor must not guess how to verify | `need CONTRIBUTING.md` |
| Security policy with a private channel | a vulnerability must never land in an issue | `need SECURITY.md` |
| Code of conduct | sets the tone before the first conflict | `need CODE_OF_CONDUCT.md` |
| Changelog with a section for the current version | the "what's new" screen reads it | version match in `CHANGELOG.md` |
| Issue and PR templates | reports arrive with the facts needed to act | `need .github/...` |
| One version across every manifest | release tooling reads all of them | `package.json`, `tauri.conf.json`, `Cargo.toml` |
| Only our workflows | upstream workflows need the original account and can publish in our name | `ci.yml`, `android.yml`, `pages.yml` |
| No upstream URL in shipped code | an update or a help link must never point at someone else's release | `git grep` over code paths |
| No committed credential | a public repository is forever | regex scan, tests excluded |
| A verification gate with a baseline | "it builds" is not "it works" | `bin/trust-check` |

## The version rule

The version line was reset to `0.1.0`. The upstream snapshot was `0.16.0`, and
continuing that line would imply sixteen minor releases of this product that
never happened. Upstream history stays in `docs/UPSTREAM-CHANGELOG.md`.

## What a script cannot check

- The README screenshot is current and shows the shipped build.
- The repository description, topics and social preview are set on GitHub.
- Branch protection on `main` requires the CI check.
- The first release exists and its artefacts install on a clean machine.
- A stranger's first issue gets a human answer.

## Bar for "done"

`bin/readiness` exits zero, `bin/trust-check` exits zero, the CI workflow passes
on `main`, the Android workflow produces an APK artefact, and the five human
items above are true.
