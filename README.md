<h1 align="center">Leme</h1>

<p align="center"><strong>O cockpit dos seus agentes de código.</strong></p>

Leme roda os agentes que você já usa — Claude Code, Codex, Cursor, OpenCode,
Grok, Antigravity, Pi e outros — em um só lugar, no desktop Linux e no celular.

O celular é controle remoto: o agente continua rodando na sua máquina, você
acompanha a sessão e aprova o próximo passo de onde estiver.

## De onde isto vem

Fork de [Monocode](https://github.com/hardbeat920/monocode), MIT. O histórico e a
autoria do código original estão preservados no Git; o snapshot importado está em
[UPSTREAM.md](./UPSTREAM.md).

Leme não é afiliado, endossado ou patrocinado pelo Monocode nem pelos
fornecedores de agente. Marcas de terceiros aparecem na interface apenas para
identificar os produtos que o app dirige. Ver [NOTICE](./NOTICE).

## Estado

Fork em transição. Ainda não é um produto distribuível: marca em troca, update
automático desligado e sem releases. O gate de verificação está descrito em
[AGENTS.md](./AGENTS.md).

## Rodar a partir do código

Precisa de Node.js 20+, Rust estável e ao menos um agente instalado e
autenticado. Dependências de sistema e empacotamento: [docs/building.md](./docs/building.md).

```bash
npm ci
npm run tauri dev
```

O celular é um projeto Expo separado em [`mobile/`](./mobile/README.md).

## Documentos

- [Créditos](./CREDITS.md) — tudo importado de outro repo, com licença.
- [Política de providers](./docs/provider-policy.md) — o app dirige o binário
  oficial, nunca intermedia credencial.
- [Desenho da marca](./REBRAND.md) — o que é visível e o que fica interno.
- [Modo voz](./docs/voice-mode.md) — desenho adiado, guardado.

## Licença

MIT. Ver [LICENSE](./LICENSE).
