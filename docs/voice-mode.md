# Voice mode: talking to the agent

Goal: speak into a headset, hear the answer, interrupt mid-sentence. It should
feel like a meeting.

## What already exists

| Piece | State |
|---|---|
| Audio capture | `expo-audio`, `mobile/src/features/sessions/DictationBar.tsx` |
| STT | `AppleTranscription` (iOS 26+), batch, after recording — `mobile/src/features/sessions/dictation.ts` |
| STT on Android | does not exist: `transcriber()` returns `null` off iOS |
| TTS | does not exist (`expo-speech` is not a dependency) |
| Interrupting a turn | exists in the host (`stopTurn`), used by mobile |
| Injecting instructions into the prompt | already the pattern in `src/features/monos/model/monoHabits.ts` |

Android is blocked on purpose today: `mobile/app.json` lists `RECORD_AUDIO` and
`FOREGROUND_SERVICE` in `blockedPermissions`, and `mobile/tests/nativePermissions.test.ts`
keeps them blocked.

## Design

Audio stays on the device. Only text crosses the wire, as it already does for a
session.

```
mic → endpointing → STT → text → host → provider CLI
                                          ↓ tokens
speaker ← TTS ← sentence splitter ←──────┘
```

Reason: not shipping audio between phone and host keeps voice mode out of the
credential path and reduces the protocol to text that already exists.

## Phases

**F0 — push to talk (spike, 1 to 2 days).** Hold to speak, release, transcribe,
send, speak the reply with `expo-speech`. One turn at a time, no VAD. Proves the
loop and measures real latency.

**F1 — hands free.** VAD using the dB meter already in `dictation.ts`, end of
speech on silence, replies spoken automatically.

**F2 — barge in.** Speaking during playback stops the audio, sends `stopTurn` to
the host, then sends the new utterance.

**F3 — Android.** Unblock `RECORD_AUDIO`, foreground service for continuous
listening, Bluetooth headset SCO routing, audio focus.

## Problems, ordered by risk

1. **Provider latency, not audio.** On-device STT resolves in ~300 ms; the wait
   is the CLI's first token (1 to 3 s) plus turn finalization. Target: p50 ≤ 1.2 s
   to first audio. If it does not hold, the product is a walkie-talkie, not a
   meeting.
2. **Reply register.** The agent writes code. Voice mode needs an injected
   directive: at most two sentences, no code, no file paths, ask before acting.
   Reuse the `monoHabits` mechanism.
3. **Voice approval is dangerous.** "Yes" must bind to a specific pending
   approval, single use, never to command expansion. Destructive operations ask
   twice, and still show the screen.
4. **Echo.** Without echo cancellation the TTS feeds the mic and the agent talks
   to itself. iOS: `AVAudioSession` `.playAndRecord` + `.voiceChat`. Android:
   `MODE_IN_COMMUNICATION` and SCO. This separates a demo from a product.
5. **Android and continuous microphone.** A foreground service has a declared
   type and becomes a Play review question. Honest alternative: push to talk
   with a headset button, no foreground service.
6. **pt-BR in STT.** Apple's `isAvailable(locale)` covers a limited set. If pt-BR
   is missing, the path is on-device Whisper (`whisper.rn`), with app size and CPU
   cost. Check this before anything else.

## F0 stop criterion

Record one question, hear the spoken answer, with latency measured from end of
speech to first sound. If pt-BR fails in STT or p50 exceeds 3 s, the design
changes before more UI is written.
