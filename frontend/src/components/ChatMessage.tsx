"use client";

import type { ChatMessage as ChatMessageType } from "@/types/chat";

interface Props {
  message: ChatMessageType;
}

export function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
      data-role={message.role}
    >
      <div
        className={`max-w-[min(92%,520px)] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
          isUser
            ? "chat-bubble-glass-user rounded-br-md text-white"
            : "chat-bubble-glass-assistant rounded-bl-md text-text-primary"
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        {message.isStreaming && (
          <span
            className="ml-1 inline-block h-4 w-0.5 animate-pulse rounded-sm bg-current align-middle opacity-80"
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
