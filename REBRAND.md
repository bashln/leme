# Rebrand: inventário de superfície

Objetivo: ser produto próprio sem renomear o que ninguém vê. Nome interno
(`monocode-core`, `monocode-gpui`, `monocode-link`) fica como está até o corte, ou
para sempre. Renomear interno é churn que volta como conflito em cherry-pick do
upstream.

## Camada 1 — visível ao usuário e à loja (obrigatório)

| Onde | Chaves / arquivos |
|---|---|
| `src-tauri/tauri.conf.json` | `productName`, `identifier`, `title` da janela |
| `mobile/app.json` | `name`, `slug`, `owner`, `scheme`, `bundleIdentifier`, `CFBundleDisplayName`, textos de permissão |
| `src/` | 107 arquivos com a string `MonoCode` — prompts, about, título de janela, diálogos |
| Ícones | `src-tauri/icons/*`, `mobile/assets/images/*icon*`, `monocode-mark*.png` |
| Marca externa | `README.md`, `NOTICE`, links `usemono.dev` (5 arquivos), menções `hardbeat920` (29) |
| Loja / update | `.github/workflows/release.yml`, feed de update em `src/app/model/updater*` |

## Camada 2 — interno (adiar)

- Crates `monocode-core`, `monocode-gpui`, `mobile-link`; npm `monocode-desktop`.
- Scheme de asset `monoartifact:`, porta QUIC `38416`, caminho do banco.
- Pastas `docs/native/*`. Continuam valendo como documentação interna.

## Ordem de execução

1. Camada 1, tudo mecânico, build verde (`npm run check`).
2. Cortar acoplamento: feed de update, telemetria, links de comunidade.
3. Podar `docs/`, `output/visualizations`, `vendor/` se não usados.
4. Features próprias.
