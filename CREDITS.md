# Créditos

Tudo que veio de outro repositório mantém a licença original e aparece aqui.
Regra do repo: código, asset ou fonte importada entra com licença preservada e
uma linha nesta tabela.

## Base

| O que | Origem | Licença |
|---|---|---|
| Código-base do app | [Monocode](https://github.com/hardbeat920/monocode), snapshot `09d04436` | MIT |
| Histórico e autoria | preservados no Git; o primeiro commit é do upstream | — |

O `LICENSE` mantém o aviso de copyright original e acrescenta o do Leme. O
[NOTICE](./NOTICE) registra marcas de terceiros. O [UPSTREAM.md](./UPSTREAM.md)
registra o snapshot importado.

## Código embarcado em `vendor/`

| Crate | Origem | Licença |
|---|---|---|
| `gpui-pre`, `gpui-pre-apple`, `gpui-pre-linux`, `gpui-pre-macos`, `gpui-pre-windows` | Zed Industries, snapshot `93d7456` | Apache-2.0 (`vendor/*/LICENSE-APACHE`, texto em `docs/native/LICENSE-GPUI-APACHE`) |
| `portable-pty` 0.9.0 | wezterm (`pty/`), commit `f892172` | MIT (`vendor/portable-pty/LICENSE.md` e `UPSTREAM.md`) |

## Assets e bibliotecas

| O que | Origem | Licença |
|---|---|---|
| Renderização Mermaid | `mermaid-rs-renderer` 0.3.1 | MIT (`docs/native/LICENSE-MERMAID-MIT`) |
| Ícones da interface | [Hugeicons](https://hugeicons.com) free set (`@hugeicons/react`) | ver licença do pacote instalado |
| Arte de tipos de arquivo do transcript | gerada de `@hugeicons/core-free-icons` e `react-material-icon-theme` | licenças dos respectivos pacotes |
| Fontes e editor | dependências listadas em `package.json` | licenças dos respectivos pacotes |

## Como verificar

Dependências de JavaScript e Rust carregam licença própria em `node_modules` e no
registro de crates. `vendor/` tem `LICENSE` ao lado do código. Este arquivo cobre
o que foi copiado para dentro do repositório e não vem por gerenciador de pacotes.
