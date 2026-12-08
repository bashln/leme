import { describe, expect, it } from "vitest";
import {
  startConversation,
  stopConversation,
  voiceTransition,
  type VoiceState,
} from "./voiceLoop";

const run = (state: VoiceState, types: Parameters<typeof voiceTransition>[1][]) =>
  types.reduce<VoiceState>(
    (current, event) => voiceTransition(current, event).state,
    state,
  );

describe("voice conversation", () => {
  it("listens again after speaking, without the user doing anything", () => {
    let state = startConversation().state;
    expect(state).toBe("listening");

    state = voiceTransition(state, { type: "utterance", text: "read the diff" }).state;
    expect(state).toBe("thinking");

    state = voiceTransition(state, { type: "replyReady", text: "it adds a test" }).state;
    expect(state).toBe("speaking");

    state = voiceTransition(state, { type: "spoke" }).state;
    expect(state).toBe("listening");
  });

  it("sends the transcript and stops listening before it speaks", () => {
    const sent = voiceTransition("listening", {
      type: "utterance",
      text: "  run the tests  ",
    });
    expect(sent.state).toBe("thinking");
    expect(sent.effects).toEqual([
      { type: "stopListening" },
      { type: "send", text: "run the tests" },
    ]);
  });

  it("ignores an empty utterance and keeps listening", () => {
    const result = voiceTransition("listening", { type: "utterance", text: "   " });
    expect(result.state).toBe("listening");
    expect(result.effects).toEqual([]);
  });

  it("treats speech during the reply as an interruption", () => {
    const result = voiceTransition("speaking", { type: "bargeIn" });
    expect(result.state).toBe("listening");
    expect(result.effects).toEqual([
      { type: "stopSpeaking" },
      { type: "interruptTurn" },
    ]);
  });

  it("goes straight back to listening when the reply is empty", () => {
    const result = voiceTransition("thinking", { type: "replyReady", text: " " });
    expect(result.state).toBe("listening");
    expect(result.effects).toEqual([{ type: "startListening" }]);
  });

  it("ignores events that do not belong to the current state", () => {
    expect(run("thinking", [{ type: "bargeIn" }])).toBe("thinking");
    expect(run("idle", [{ type: "spoke" }])).toBe("idle");
    expect(run("listening", [{ type: "replyReady", text: "hi" }])).toBe("listening");
  });

  it("stops everything when the conversation ends", () => {
    const result = stopConversation("speaking");
    expect(result.state).toBe("idle");
    expect(result.effects).toEqual([
      { type: "stopListening" },
      { type: "stopSpeaking" },
    ]);
  });
});
