/** Turno de la conversacion del chat, tal como viaja entre el panel y `/api/chat`. */
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/** Errores que la API devuelve al panel (sin detalles del proveedor). */
export type ChatErrorCode = "quota" | "unavailable" | "invalid" | "forbidden";
