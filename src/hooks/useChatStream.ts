"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CHAT_LIMITS } from "@/lib/chat/limits";
import type { ChatErrorCode, ChatMessage } from "@/types/chat";

export type ChatStatus = "idle" | "waiting" | "streaming";

/** Errores que el panel muestra (los de validacion se tratan como no disponible). */
export type ChatPanelError = Extract<ChatErrorCode, "quota" | "unavailable">;

const ENDPOINT = "/api/chat";

/** Historial que viaja al servidor: los ultimos turnos, con las respuestas acotadas. */
function toRequestHistory(messages: ChatMessage[]): ChatMessage[] {
  return messages
    .filter((m) => m.content.trim().length > 0)
    .slice(-CHAT_LIMITS.historyMessages)
    .map((m) =>
      m.role === "assistant" ? { ...m, content: m.content.slice(0, CHAT_LIMITS.maxAnswerChars) } : m,
    );
}

/**
 * Conversacion con `/api/chat`: envia la pregunta con el historial reciente y
 * va mostrando la respuesta mientras llega. Vive en memoria (nada en el
 * almacenamiento del navegador).
 */
export function useChatStream(locale: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [error, setError] = useState<ChatPanelError | null>(null);
  /** Respuesta completa mas reciente, para anunciarla una sola vez a lectores de pantalla. */
  const [announcement, setAnnouncement] = useState("");
  const controllerRef = useRef<AbortController | null>(null);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim().slice(0, CHAT_LIMITS.maxQuestionChars);
      if (!question || status !== "idle") return;

      const history: ChatMessage[] = [...messages, { role: "user", content: question }];
      setMessages(history);
      setError(null);
      setStatus("waiting");

      const controller = new AbortController();
      controllerRef.current = controller;
      let answer = "";

      try {
        const response = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ locale, messages: toRequestHistory(history) }),
          signal: controller.signal,
        });
        if (!response.ok || !response.body) {
          const data: { error?: ChatErrorCode } | null = await response.json().catch(() => null);
          setError(data?.error === "quota" ? "quota" : "unavailable");
          return;
        }

        // Sigue en "waiting" (Pensando…) mientras el modelo razona: el texto
        // llega despues de los encabezados.
        const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          if (!value) continue;
          if (!answer) setStatus("streaming");
          answer += value;
          setMessages([...history, { role: "assistant", content: answer }]);
        }
        if (!answer) setError("unavailable");
      } catch {
        // Detener a mano no es un error; un corte de red o del servidor si.
        if (!controller.signal.aborted) setError("unavailable");
      } finally {
        if (answer) setAnnouncement(answer);
        controllerRef.current = null;
        setStatus("idle");
      }
    },
    [locale, messages, status],
  );

  const stop = useCallback(() => controllerRef.current?.abort(), []);

  // Si el componente se desmonta, se corta la respuesta en curso.
  useEffect(() => () => controllerRef.current?.abort(), []);

  return { messages, status, error, announcement, send, stop };
}
