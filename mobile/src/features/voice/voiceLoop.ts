/**
 * The state machine behind a continuous conversation: listen, send what was
 * heard, wait for the reply, speak it, then listen again without the user
 * touching anything. Speaking while the reply is being read is an interruption,
 * not an overlap: playback stops and the new turn starts.
 *
 * Pure on purpose. The audio adapters (speech recognition and text to speech)
 * live elsewhere, so the turn logic is testable without a microphone.
 */

export type VoiceState =
  | "idle"
  | "listening"
  | "thinking"
  | "speaking"
  | "paused";

export type VoiceEvent =
  /** The recogniser has audio and is transcribing. */
  | { type: "speechStarted" }
  /** Final transcript for this utterance. Empty text means nothing was said. */
  | { type: "utterance"; text: string }
  /** The turn was sent to the host and we are waiting for the reply. */
  | { type: "sent" }
  /** The reply finished streaming. */
  | { type: "replyReady"; text: string }
  /** Playback of the reply finished. */
  | { type: "spoke" }
  /** The user started talking while the reply was being read. */
  | { type: "bargeIn" }
  /** The host turn failed or the user stopped the session. */
  | { type: "stopped" };

export type VoiceEffect =
  /** Stop the recogniser so it does not hear the reply. */
  | { type: "stopListening" }
  /** Start the recogniser for the next utterance. */
  | { type: "startListening" }
  /** Send the text as a chat turn. */
  | { type: "send"; text: string }
  /** Read the text aloud. */
  | { type: "speak"; text: string }
  /** Stop playback immediately. */
  | { type: "stopSpeaking" }
  /** Ask the host to stop the running turn. */
  | { type: "interruptTurn" };

export type VoiceTransition = {
  state: VoiceState;
  effects: VoiceEffect[];
};

/**
 * One step. Unknown events return the current state with no effects, so a late
 * callback from an adapter can never drive the loop twice.
 */
export function voiceTransition(
  state: VoiceState,
  event: VoiceEvent,
): VoiceTransition {
  switch (event.type) {
    case "speechStarted":
      if (state !== "listening") return { state, effects: [] };
      return { state: "listening", effects: [] };

    case "utterance": {
      const text = event.text.trim();
      if (state !== "listening") return { state, effects: [] };
      if (!text) return { state: "listening", effects: [] };
      return {
        state: "thinking",
        effects: [{ type: "stopListening" }, { type: "send", text }],
      };
    }

    case "sent":
      return { state: "thinking", effects: [] };

    case "replyReady": {
      const text = event.text.trim();
      if (state !== "thinking") return { state, effects: [] };
      if (!text) return { state: "listening", effects: [{ type: "startListening" }] };
      return { state: "speaking", effects: [{ type: "speak", text }] };
    }

    case "spoke":
      if (state !== "speaking") return { state, effects: [] };
      return { state: "listening", effects: [{ type: "startListening" }] };

    case "bargeIn":
      if (state !== "speaking") return { state, effects: [] };
      return {
        state: "listening",
        effects: [{ type: "stopSpeaking" }, { type: "interruptTurn" }],
      };

    case "stopped":
      return {
        state: "idle",
        effects: [{ type: "stopListening" }, { type: "stopSpeaking" }],
      };
  }
}

/** Start a conversation from idle. */
export function startConversation(): VoiceTransition {
  return { state: "listening", effects: [{ type: "startListening" }] };
}

/** Stop it, whatever it was doing. */
export function stopConversation(state: VoiceState): VoiceTransition {
  return voiceTransition(state, { type: "stopped" });
}
