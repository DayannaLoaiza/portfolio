/**
 * Limites del chat compartidos por el panel (cliente) y `/api/chat`
 * (servidor). Sin `process.env` ni imports de servidor: el panel lo importa.
 */
export const CHAT_LIMITS = {
  /** Caracteres de una pregunta (`maxLength` del textarea y validacion). */
  maxQuestionChars: 500,
  /** Caracteres de una respuesta reenviada como historial. */
  maxAnswerChars: 4_000,
  /** Mensajes del historial que se envian y que llegan al modelo. */
  historyMessages: 6,
  /** Tamaño maximo del cuerpo de la peticion. */
  maxBodyBytes: 32_000,
} as const;
