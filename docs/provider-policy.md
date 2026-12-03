# Política de providers

Regra dura do produto: **nunca falamos com a API do fornecedor**. Falamos com o
binário oficial, não modificado, que o usuário instalou e autenticou.

Fonte: <https://docs.anthropic.com/en/docs/claude-code/legal-and-compliance>
(consultado 2026-12-03). Codex e providers ACP seguem a mesma forma.

## Proibido

- Implementar OAuth do fornecedor ou exibir a tela de login dele dentro do app.
- Coletar, guardar ou intermediar token de sessão ou credencial de assinatura.
- Rotear credencial de assinatura (Free/Pro/Max/Ultra) pela nossa infraestrutura.
- Modificar o binário, ou remover/desabilitar método de autenticação dele.
- Empacotar o binário no instalador sem Commercial Terms acordados.
- Usar nome ou logo do fornecedor na marca do produto.

## Permitido

- Usuário logado no binário oficial, com a própria assinatura ou a própria API key.
- Baixar o binário do canal oficial no primeiro uso, sem redistribuir.
- Hospedar o binário onde o próprio usuário se autentica, com Commercial Terms.
- Dizer em texto simples que o produto roda o binário X.

## Implicação técnica

Adapter de provider traduz stdio/ACP e gerencia processo, versão e permissões.
Zero código de credencial no nosso lado. Qualquer PR que toque em token, OAuth ou
proxy de credencial está errado por construção.
