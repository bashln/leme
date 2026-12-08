import * as Speech from "expo-speech";

/** Reads the reply aloud and reports when it finished by itself. */
export function speak(
  text: string,
  options: { language?: string; onDone: () => void; onFailed: () => void },
) {
  Speech.stop();
  Speech.speak(text, {
    language: options.language,
    // Slightly under conversational speed, so a long reply stays followable.
    rate: 1.02,
    onDone: options.onDone,
    onStopped: options.onFailed,
    onError: options.onFailed,
  });
}

export function stopSpeaking() {
  Speech.stop();
}

export async function isSpeaking() {
  return Speech.isSpeakingAsync();
}
