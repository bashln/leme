# Modo voz: conversa direta com o agente

Alvo: falar no fone, ouvir resposta, interromper no meio. Sensação de reunião.

## O que já existe

| Peça | Estado |
|---|---|
| Captura de áudio | `expo-audio`, `mobile/src/features/sessions/DictationBar.tsx` |
| STT | `AppleTranscription` (iOS 26+), em lote, após a gravação — `mobile/src/features/sessions/dictation.ts` |
| STT Android | não existe: `transcriber()` retorna `null` fora do iOS |
| TTS | não existe (`expo-speech` não é dependência) |
| Interromper turno | existe no host (`stopTurn`), usado pelo mobile |
| Injeção de instrução no prompt | já é padrão em `src/features/monos/model/monoHabits.ts` |

Android está bloqueado de propósito hoje: `mobile/app.json` lista
`RECORD_AUDIO` e `FOREGROUND_SERVICE` em `blockedPermissions`, e o teste
`mobile/tests/nativePermissions.test.ts` garante que continuem bloqueados.

## Desenho

Áudio fica no aparelho. Pela rede só passa texto, como já acontece na sessão.

```
mic → endpointing → STT → texto → host → CLI do provider
                                          ↓ tokens
alto-falante ← TTS ← fatiador de frase ←──┘
```

Motivo: não trafegar áudio entre telefone e host mantém o modo voz fora do
caminho de credencial e reduz o protocolo a texto que já existe.

## Fases

**F0 — push-to-talk (spike, 1 a 2 dias).** Segura para falar, solta,
transcreve, envia, resposta falada com `expo-speech`. Uma volta por vez, sem VAD.
Prova o laço e mede latência real.

**F1 — mãos livres.** VAD usando o medidor de dB que já existe em `dictation.ts`,
fim de fala por silêncio, resposta falada automática.

**F2 — barge-in.** Fala durante o TTS para a reprodução, manda `stopTurn` ao
host, envia a nova fala.

**F3 — Android.** Desbloquear `RECORD_AUDIO`, serviço em primeiro plano para
escuta contínua, roteamento SCO do headset Bluetooth, foco de áudio.

## Problemas, por ordem de risco

1. **Latência do provider, não do áudio.** STT on-device resolve em ~300 ms; a
   espera é o primeiro token do CLI (1 a 3 s) mais o fechamento do turno. Meta:
   p50 ≤ 1,2 s até o primeiro áudio. Se não fechar, o produto não é reunião, é
   walkie-talkie.
2. **Registro de resposta.** Agente escreve código. Modo voz precisa de diretiva
   injetada: no máximo duas frases, sem código, sem caminho de arquivo, perguntar
   antes de agir. Reaproveita o mecanismo de `monoHabits`.
3. **Aprovação por voz é perigosa.** "sim" tem que casar com uma aprovação
   pendente específica, de uso único, nunca com expansão de comando. Operação
   destrutiva pede confirmação em duas etapas, e mesmo assim mostrar na tela.
4. **Eco.** Sem cancelamento de eco, o TTS entra no mic e o agente conversa
   consigo. iOS: `AVAudioSession` `.playAndRecord` + `.voiceChat`. Android:
   `MODE_IN_COMMUNICATION` e SCO. Isso separa demo de produto.
5. **Android e microfone contínuo.** Serviço em primeiro plano tem tipo declarado
   e vira pergunta na revisão da Play. Alternativa honesta: push-to-talk com
   botão do fone, sem serviço em primeiro plano.
6. **pt-BR no STT.** `isAvailable(locale)` da Apple tem lista limitada. Se pt-BR
   não estiver coberto, o caminho é Whisper on-device (`whisper.rn`), com custo de
   tamanho de app e CPU. Verificar antes de qualquer outra coisa.

## Critério de parada do F0

Gravar uma pergunta em pt-BR, ouvir a resposta falada, com latência medida do fim
da fala até o primeiro som. Se pt-BR falhar no STT ou o p50 passar de 3 s, o
desenho muda antes de escrever mais tela.
