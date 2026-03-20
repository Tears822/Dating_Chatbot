"use client";

import { useRef, useCallback, useState } from "react";

interface Props {
  disabled?: boolean;
  placeholder?: string;
  onSend: (text: string) => void;
  /** Fired when user picks one or more images (preview / API can be wired later). */
  onImageFiles?: (files: FileList) => void;
  /** Voice capture — e.g. show “coming soon” from parent. */
  onVoiceClick?: () => void;
}

export function ChatInput({
  disabled,
  placeholder = "Message…",
  onSend,
  onImageFiles,
  onVoiceClick,
}: Props) {
  const [toolsOpen, setToolsOpen] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(() => {
    const el = inputRef.current;
    if (!el || disabled) return;
    const text = el.value.trim();
    if (!text) return;
    onSend(text);
    el.value = "";
    el.style.height = "auto";
  }, [disabled, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  const insertAtCursor = useCallback((text: string) => {
    const el = inputRef.current;
    if (!el || disabled) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    el.value = el.value.slice(0, start) + text + el.value.slice(end);
    el.focus();
    const pos = start + text.length;
    el.setSelectionRange(pos, pos);
  }, [disabled]);

  const ToolButtons = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <button
        type="button"
        disabled={disabled}
        className="chat-cosmic-btn chat-cosmic-btn--icon"
        title="Send a photo"
        aria-label="Attach image"
        onClick={() => {
          setToolsOpen(false);
          fileInputRef.current?.click();
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </button>
      <button
        type="button"
        disabled={disabled}
        className="chat-cosmic-btn chat-cosmic-btn--icon"
        title="Voice message (coming soon)"
        aria-label="Voice message"
        onClick={() => {
          setToolsOpen(false);
          onVoiceClick?.();
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
      </button>
      <button
        type="button"
        disabled={disabled}
        className="chat-cosmic-btn chat-cosmic-btn--icon"
        title="Insert emoji"
        aria-label="Insert heart emoji"
        onClick={() => {
          setToolsOpen(false);
          insertAtCursor(" 💜 ");
        }}
      >
        <span className="text-lg leading-none" aria-hidden>
          😊
        </span>
      </button>
      {mobile ? null : <span className="w-1" aria-hidden />}
    </>
  );

  return (
    <div className="safe-area-pb relative z-10 shrink-0 border-t border-white/10 bg-gradient-to-t from-[#0a0612]/75 via-[#0a0612]/55 to-transparent p-3 backdrop-blur-xl sm:p-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        aria-hidden
        tabIndex={-1}
        onChange={(e) => {
          const list = e.target.files;
          if (list?.length) onImageFiles?.(list);
          e.target.value = "";
        }}
      />
      <div className="chat-input-shell mx-auto flex max-w-3xl items-center gap-2 rounded-[999px] p-2 sm:gap-2.5 sm:p-2.5">
        {/* Mobile: one-line composer with hamburger tools */}
        <div className="relative sm:hidden">
          <button
            type="button"
            disabled={disabled}
            className="chat-cosmic-btn chat-cosmic-btn--icon"
            title="More tools"
            aria-label="Open tools"
            onClick={() => setToolsOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
          {toolsOpen && (
            <div className="absolute bottom-[calc(100%+8px)] left-0 z-20 flex gap-2 rounded-2xl border border-primary/30 bg-[#0a0612]/95 p-2 shadow-xl backdrop-blur-lg">
              <ToolButtons mobile />
            </div>
          )}
        </div>

        {/* Desktop: all tools in one line */}
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <ToolButtons />
        </div>

        <div className="chat-search-container flex min-w-0 flex-1 items-center">
          <textarea
            ref={inputRef}
            disabled={disabled}
            placeholder={placeholder}
            rows={1}
            className="chat-search-input min-h-[48px] max-h-32 flex-1 resize-none bg-transparent px-4 py-3 text-[15px] text-white placeholder:text-[#9eb0d1]/70 focus:outline-none sm:min-h-[52px] sm:py-3.5"
            onKeyDown={handleKeyDown}
            aria-label="Message"
          />
          <svg viewBox="0 0 24 24" className="chat-search-icon hidden sm:block" aria-hidden>
            <g>
              <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z" />
            </g>
          </svg>
        </div>
        <button
          type="button"
          disabled={disabled}
          onClick={handleSubmit}
          className="chat-cosmic-btn chat-cosmic-btn--send"
          aria-label="Send"
        >
          <strong>SEND</strong>
          <div className="chat-cosmic-stars" />
          <div className="chat-cosmic-glow">
            <div className="chat-cosmic-circle" />
            <div className="chat-cosmic-circle" />
          </div>
        </button>
      </div>
      <p className="mt-2 text-center text-[10px] text-text-muted/90 sm:text-[11px]">
        Photos are shared as previews for now · Voice chat is on the roadmap
      </p>
    </div>
  );
}
