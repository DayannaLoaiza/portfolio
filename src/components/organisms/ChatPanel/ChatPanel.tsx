"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ChatMessage } from "@/components/molecules/ChatMessage/ChatMessage";
import { useChatStream } from "@/hooks/useChatStream";
import { CHAT_LIMITS } from "@/lib/chat/limits";
import type { Dictionary } from "@/types/i18n";
import "./ChatPanel.css";

export interface ChatPanelProps {
  open: boolean;
  onClose: () => void;
  locale: string;
  t: Dictionary["chat"];
  /** Destino del enlace de contacto en los errores (`mailto:`). */
  contactHref: string;
  siteUrl: string;
}

/**
 * Panel del chat en un `<dialog>` modal nativo: atrapa el foco, cierra con Esc
 * y deja el resto de la pagina inerte. Se mantiene montado al cerrarse para
 * conservar la conversacion.
 */
export function ChatPanel({ open, onClose, locale, t, contactHref, siteUrl }: ChatPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const inputId = useId();
  const [input, setInput] = useState("");
  const { messages, status, error, announcement, send, stop } = useChatStream(locale);
  const busy = status !== "idle";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Sigue la respuesta mientras llega.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, status, error]);

  const submit = (text: string) => {
    if (!text.trim() || busy) return;
    void send(text);
    setInput("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    submit(input);
  };

  // Enter envia; Shift+Enter hace salto de linea.
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit(input);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="chat-panel"
      aria-labelledby={titleId}
      onClose={onClose}
      // Un clic en el fondo (fuera del contenido) cierra el panel.
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="chat-panel__inner">
        <header className="chat-panel__header">
          <span className="chat-panel__dot" aria-hidden="true" />
          <h2 id={titleId} className="chat-panel__title">{t.title}</h2>
          <button type="button" className="chat-panel__close" onClick={onClose} aria-label={t.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div ref={logRef} className="chat-panel__log">
          {messages.length === 0 && (
            <div className="chat-panel__welcome">
              <p className="chat-panel__intro">{t.intro}</p>
              <p className="chat-panel__suggestions-label" id={`${titleId}-suggestions`}>
                {t.suggestionsLabel}
              </p>
              <ul className="chat-panel__suggestions" aria-labelledby={`${titleId}-suggestions`}>
                {t.suggestions.map((suggestion) => (
                  <li key={suggestion}>
                    <button type="button" className="chat-panel__chip" onClick={() => submit(suggestion)}>
                      {suggestion}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {messages.map((message, i) => (
            <ChatMessage
              key={i}
              message={message}
              author={message.role === "user" ? t.you : t.assistant}
              siteUrl={siteUrl}
              newTabLabel={t.newTab}
            />
          ))}

          {status === "waiting" && (
            <p className="chat-panel__status" role="status">
              <span className="chat-panel__typing" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              {t.waiting}
            </p>
          )}

          {error && (
            <p className="chat-panel__error" role="alert">
              {error === "quota" ? t.errorQuota : t.errorUnavailable}{" "}
              <a className="chat-panel__error-link" href={contactHref}>{t.contactLink}</a>
            </p>
          )}
        </div>

        {/* La respuesta completa se anuncia una vez, no cada fragmento del streaming. */}
        <p className="u-sr-only" aria-live="polite">{announcement}</p>

        <form className="chat-panel__form" onSubmit={onSubmit}>
          <label className="u-sr-only" htmlFor={inputId}>{t.inputLabel}</label>
          <textarea
            ref={inputRef}
            id={inputId}
            className="chat-panel__input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={t.placeholder}
            maxLength={CHAT_LIMITS.maxQuestionChars}
            rows={2}
          />
          <div className="chat-panel__actions">
            <span className="chat-panel__count" aria-hidden="true">
              {input.length}/{CHAT_LIMITS.maxQuestionChars}
            </span>
            {busy ? (
              <button type="button" className="chat-panel__button chat-panel__button--stop" onClick={stop}>
                {t.stop}
              </button>
            ) : (
              <button type="submit" className="chat-panel__button" disabled={!input.trim()}>
                {t.send}
              </button>
            )}
          </div>
        </form>

        <p className="chat-panel__disclaimer">{t.disclaimer}</p>
      </div>
    </dialog>
  );
}
