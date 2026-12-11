import { useCallback, useEffect, useRef, useState } from "react";
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";

import { speak, stopSpeaking } from "./speech";
import {
  startConversation,
  stopConversation,
  voiceTransition,
  type VoiceEffect,
  type VoiceEvent,
  type VoiceState,
} from "./voiceLoop";

type Options = {
  /** Sends one turn to the host. */
  onSend: (text: string) => void;
  /** Asks the host to stop the running turn. */
  onInterrupt: () => void;
  /** Locale for recognition and playback, for example "pt-BR". */
  language?: string;
};

/**
 * Continuous conversation: listen, send, read the reply, listen again.
 *
 * The recogniser is stopped before the reply is spoken and restarted when
 * playback ends, so the app never transcribes its own voice. Speaking while the
 * reply plays is an interruption: playback stops and the host turn is cancelled.
 */
export function useVoiceConversation({ onSend, onInterrupt, language }: Options) {
  const [state, setState] = useState<VoiceState>("idle");
  const [heard, setHeard] = useState("");
  const stateRef = useRef<VoiceState>("idle");
  // Playback callbacks fire after this render, so they reach the loop through a
  // ref instead of capturing a stale dispatch.
  const stepRef = useRef<(event: VoiceEvent) => void>(() => {});

  const apply = useCallback(
    (effects: VoiceEffect[]) => {
      for (const effect of effects) {
        switch (effect.type) {
          case "startListening":
            ExpoSpeechRecognitionModule.start({
              lang: language,
              interimResults: true,
              continuous: true,
              requiresOnDeviceRecognition: false,
              addsPunctuation: true,
            });
            break;
          case "stopListening":
            ExpoSpeechRecognitionModule.stop();
            break;
          case "send":
            onSend(effect.text);
            break;
          case "interruptTurn":
            onInterrupt();
            break;
          case "speak":
            speak(effect.text, {
              language,
              onDone: () => stepRef.current({ type: "spoke" }),
              onFailed: () => stepRef.current({ type: "spoke" }),
            });
            break;
          case "stopSpeaking":
            stopSpeaking();
            break;
        }
      }
    },
    [language, onInterrupt, onSend],
  );

  const step = useCallback(
    (event: VoiceEvent) => {
      const next = voiceTransition(stateRef.current, event);
      stateRef.current = next.state;
      setState(next.state);
      apply(next.effects);
    },
    [apply],
  );

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useSpeechRecognitionEvent("result", (event) => {
    const text = event.results?.[0]?.transcript ?? "";
    setHeard(text);
    if (event.isFinal && text.trim()) step({ type: "utterance", text });
  });

  useSpeechRecognitionEvent("speechstart", () => {
    // Talking over the reply is the interruption signal.
    if (stateRef.current === "speaking") step({ type: "bargeIn" });
  });

  useSpeechRecognitionEvent("error", () => {
    if (stateRef.current === "listening") step({ type: "stopped" });
  });

  const start = useCallback(() => {
    const next = startConversation();
    stateRef.current = next.state;
    setState(next.state);
    apply(next.effects);
  }, [apply]);

  const stop = useCallback(() => {
    const next = stopConversation(stateRef.current);
    stateRef.current = next.state;
    setState(next.state);
    apply(next.effects);
  }, [apply]);

  /** Call when the assistant turn settles, with the text that was produced. */
  const replyReady = useCallback(
    (text: string) => step({ type: "replyReady", text }),
    [step],
  );

  useEffect(
    () => () => {
      ExpoSpeechRecognitionModule.abort();
      stopSpeaking();
    },
    [],
  );

  return { state, heard, start, stop, replyReady };
}
