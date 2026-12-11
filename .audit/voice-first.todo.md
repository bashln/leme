# Voice first — plan and decision trail

Goal: speaking is the default way to drive the crew. Typing stays, but as the
exception you choose, not the mode you are stuck in.

## Shape

- `voiceLoop.ts` owns the turn transitions and their effects. Pure, tested.
  Done.
- `useVoiceConversation` binds the loop to the microphone (speech recognition)
  and the speaker (TTS). Done, not yet mounted by a screen.
- The session screen owns one `VoiceMode` control and passes three callbacks:
  `onSend(text)`, `onInterrupt()` and the settled assistant text.
- The spoken reply is a register, not a transcript. The agent answers in at most
  three sentences with no code and no file paths; the full detail stays in the
  chat for reading.

## Throughput checkpoint

- **Blocking first steps.** The seam in the session screen: which value is "the
  settled assistant text" and where `onSend` lives. Nothing fans out until that
  is named.
- **Independent workstreams.** The spoken-register directive (prompt text) is
  independent of the UI seam. The latency probe is independent of both.
- **Shared mutable state.** The session screen and the composer are hot files the
  other agent also edits. Work happens on a branch, rebased before push.
- **Smallest safe decomposition.** One owner for the UI seam, because the loop
  hook and the screen meet in one place and splitting them creates a half-wired
  state nobody can test.

## Phases

1. **Seam** — `VoiceMode` in the session screen: start, stop, live transcript,
   state indicator; `onSend` reuses the composer path; speaking picks the last
   assistant message.
2. **Register** — directive so replies are spoken-shaped. Measured by reading one
   real reply.
3. **Barge-in** — speaking during playback stops it and sends a steer. Verify the
   host accepts a steer mid-turn from mobile.
4. **Latency** — timestamps: end of speech, send, first token, first audio. Target
   p50 under 1.5 s to first sound for a short question.
5. **Device** — literal APK from CI, installed over adb, tested on the A32 with a
   real host.

## Open decisions

- TTS voice: platform default (expo-speech) versus a shipped local voice. Start
  with the platform voice.
- pt-BR recognition: platform recogniser today; on-device Whisper if the platform
  misses words or needs the network.
- Should voice mode auto-start on opening a session? Default off until the
  latency number exists.
