# Upstream

Snapshot importado de `https://github.com/hardbeat920/monocode`.

| Campo | Valor |
|---|---|
| SHA importado | `09d04436` |
| Data do snapshot | 2026-11-12 |
| Licença | MIT (ver `LICENSE`) |
| Tag de importação | `vendor-09d04436` |

## Regra do fork

Este repositório é um fork frio: divergimos em produto, não em história.

- `upstream` fica configurado e nunca é usado para rebase ou merge.
- Até o corte de independência, roda uma passada mensal de manutenção:
  `git log --oneline vendor-09d04436..upstream/main` e cherry-pick de correções de
  provider, segurança e transporte.
- Depois do tag de corte, upstream vira apenas referência de leitura.

## Marca

MIT cobre o código, não a marca. Nome, ícone, identidade visual e bundle ids são
próprios. Nada deste repositório se apresenta como versão oficial do MonoCode.
