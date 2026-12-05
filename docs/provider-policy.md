# Provider policy

Hard rule of the product: **we never talk to the vendor's API**. We talk to the
official, unmodified binary that the user installed and authenticated.

Source: <https://docs.anthropic.com/en/docs/claude-code/legal-and-compliance>
(read 2026-12-03). Codex and ACP providers follow the same shape.

## Forbidden

- Implementing the vendor's OAuth or showing its sign-in screen inside the app.
- Collecting, storing or intermediating session tokens or subscription credentials.
- Routing subscription credentials (Free/Pro/Max/Ultra) through our infrastructure.
- Modifying the binary, or removing or disabling any of its authentication methods.
- Bundling the binary in the installer without agreed Commercial Terms.
- Using a vendor name or logo in the product's mark.

## Allowed

- The user signed in to the official binary, with their own subscription or key.
- Downloading the binary from the official channel on first use, without
  redistributing it.
- Hosting the binary where the user authenticates themselves, under Commercial
  Terms.
- Saying in plain text that the product runs binary X.

## Technical consequence

A provider adapter translates stdio/ACP and manages process, version and
permissions. Zero credential code on our side. Any PR that touches tokens, OAuth
or credential proxying is wrong by construction.
