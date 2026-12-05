# AGENTS.md

Regras globais valem aqui: `~/.config/agents-global/AGENTS.md` (autonomia, segredos,
contrato de saída) e `~/.config/agents-global/directorate.md` (aprovação e
escalonamento). Este arquivo só carrega o que o repo **não** conta sozinho.

Gate do repo: `bin/trust-check` — contrato em `.agents/trust/contract.md`, checks em
`.agents/trust/checks.tsv`. Antes de declarar pronto, cole a saída do gate.

## Fatos que o código não conta

- Este repo é fork do Monocode (MIT). Código, asset ou fonte que venha de outro
  repositório mantém a licença original e ganha uma linha em `CREDITS.md`. Fork
  não apaga autoria: não reescreva o histórico nem remova aviso de copyright.
- Headless de verdade: build passa, GUI não abre sem `Xvfb` + um gerenciador de
  janelas. Sem WM o Tauri cria janela 10x10 e o screenshot sai preto.

<!-- Dependência invisível, exceção de ambiente, decisão que o código não explica.
     Uma linha por fato, com o motivo. O resto sai: stack, mapa de diretório e
     convenção óbvia o modelo descobre lendo o repo. -->
