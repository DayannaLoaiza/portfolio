import type { ReactNode } from "react";
import type { ChatMessage as ChatMessageData } from "@/types/chat";
import "./ChatMessage.css";

interface ChatMessageProps {
  message: ChatMessageData;
  /** Nombre accesible del turno ("Tú" / "Asistente"). */
  author: string;
  /** Origen del sitio: solo se enlazan sus paginas y los `mailto:`. */
  siteUrl: string;
  newTabLabel: string;
}

const LINK = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

/** Solo URLs del propio sitio (o relativas) y `mailto:`; lo demas queda como texto. */
function safeHref(url: string, siteUrl: string): string | null {
  if (url.startsWith("mailto:")) return url;
  try {
    const parsed = new URL(url, siteUrl);
    const site = new URL(siteUrl);
    return parsed.origin === site.origin && parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

/** Texto con enlaces Markdown → nodos de React (nunca HTML: React escapa el texto). */
function renderInline(text: string, props: ChatMessageProps): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, url] = match;
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const href = safeHref(url, props.siteUrl);
    if (!href) {
      nodes.push(label);
    } else if (href.startsWith("mailto:")) {
      nodes.push(<a key={start} className="chat-message__link" href={href}>{label}</a>);
    } else {
      nodes.push(
        <a key={start} className="chat-message__link" href={href} target="_blank" rel="noopener">
          {label}
          <span className="u-sr-only"> {props.newTabLabel}</span>
        </a>,
      );
    }
    last = start + whole.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  // El modelo a veces marca negritas aunque se le pida texto plano.
  return nodes.map((node) => (typeof node === "string" ? node.replace(/\*\*/g, "") : node));
}

/** Parrafos y listas `- ` a partir del texto plano de la respuesta. */
function renderBlocks(content: string, props: ChatMessageProps): ReactNode[] {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flushList = () => {
    if (list.length === 0) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="chat-message__list">
        {list.map((item, i) => <li key={i}>{renderInline(item, props)}</li>)}
      </ul>,
    );
    list = [];
  };

  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();
    const item = /^[-*•]\s+(.*)$/.exec(line);
    if (item) {
      list.push(item[1]);
      continue;
    }
    flushList();
    if (line) {
      blocks.push(
        <p key={`p-${blocks.length}`} className="chat-message__text">
          {renderInline(line, props)}
        </p>,
      );
    }
  }
  flushList();
  return blocks;
}

export function ChatMessage(props: ChatMessageProps) {
  const { message, author } = props;
  return (
    <div className={`chat-message chat-message--${message.role}`}>
      <div className="chat-message__bubble">
        <span className="u-sr-only">{author}: </span>
        {renderBlocks(message.content, props)}
      </div>
    </div>
  );
}
