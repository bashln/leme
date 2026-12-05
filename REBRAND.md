# Rebrand: estado e superfície

Produto: **Leme**. Fork de Monocode, MIT.

Regra: renomeia o que o usuário e a loja veem. Identificador interno fica, porque
renomear crate ou chave de armazenamento é churn que volta como conflito em
cherry-pick e migração de dado.

## Feito (Camada 1)

| Onde | Antes | Agora |
|---|---|---|
| `src-tauri/tauri.conf.json` | `MonoCode` / `com.monocode.desktop` | `Leme` / `dev.leme.desktop` |
| `mobile/app.json` | `MonoCode` / `hardbeat920.monocode-mobile` / scheme `monocode` | `Leme` / `dev.leme.mobile` / scheme `leme` |
| `src/`, `mobile/src/`, `index.html` | 127 arquivos | `Leme` em toda string visível |
| `src-tauri/src/control_cli.rs`, `macos.rs` | texto da CLI e do bundle de dev | `Leme` |
| Updater | release do `hardbeat920` | `github.com/bashln/leme` (repo ainda não existe) |
| Star prompt do GitHub | pedia estrela no repo do upstream, via `gh` na conta do usuário | removido (componente, teste e comandos Rust) |
| README, NOTICE | página do upstream | página do Leme, com atribuição |

## Intocado de propósito

- Crates `monocode-core`, `monocode-gpui`, `mobile-link`; npm `monocode-desktop`.
- Env vars `MONOCODE_CONTROL_*` (contrato com o prompt injetado).
- Chaves de armazenamento `monocode.*`, caminho do banco, scheme `monoartifact:`,
  porta QUIC 38416. Mudar perde preferência e sessão de usuário.
- Ícones e arte: ainda são do upstream. Trocar quando houver logo.
- Feature "Monos" (agentes que atravessam projetos): nome de produto, decisão separada.

## Pendente

- Repositório criado em `github.com/bashln/leme`; o updater já aponta para ele,
  mas não existe release publicado.
- Ícone, splash e loja.
- Site provisório em GitHub Pages (ver TODO.md).
- `.github/workflows/release.yml` ainda publica com nome e conta do upstream.
