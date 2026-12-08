"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import type { ChatPanelProps } from "@/components/organisms/ChatPanel/ChatPanel";
import "./ChatWidget.css";

// El panel (y su logica) se descarga la primera vez que se abre: no pesa en la carga inicial.
const ChatPanel = dynamic(
  () => import("@/components/organisms/ChatPanel/ChatPanel").then((m) => m.ChatPanel),
  { ssr: false },
);

type ChatWidgetProps = Omit<ChatPanelProps, "open" | "onClose">;

/** Boton flotante del chat con IA; abre el panel en un dialogo modal. */
export function ChatWidget(props: ChatWidgetProps) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="chat-widget"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
      >
        <svg className="chat-widget__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2zM6 15l.6 1.4L8 17l-1.4.6L6 19l-.6-1.4L4 17l1.4-.6L6 15z"
            fill="currentColor"
          />
        </svg>
        <span className="chat-widget__label">{props.t.open}</span>
      </button>
      {mounted && <ChatPanel {...props} open={open} onClose={close} />}
    </>
  );
}
