"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  streamChat,
  getStoredUserId,
  setStoredUserId,
  getStoredPreferences,
  setStoredPreferences,
  getStoredCharacter,
  setStoredCharacter,
  type StoredCharacter,
  checkProactive,
} from "@/lib/api";
import { getCharacterById } from "@/lib/characters";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { SettingsModal } from "./SettingsModal";
import type { ChatMessage as ChatMessageType } from "@/types/chat";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function Chat() {
  const searchParams = useSearchParams();
  const cId = searchParams.get("c");
  const charFromUrl = cId ? getCharacterById(cId) : null;

  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<ReturnType<typeof getStoredPreferences>>(null);
  const [character, setCharacter] = useState<StoredCharacter | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [composerHint, setComposerHint] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const streamingIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!composerHint) return;
    const id = window.setTimeout(() => setComposerHint(null), 4000);
    return () => clearTimeout(id);
  }, [composerHint]);

  const handleImageFiles = useCallback((files: FileList) => {
    const lines = Array.from(files).map((f) => `📷 ${f.name}`);
    setMessages((prev) => [
      ...prev,
      {
        id: generateId(),
        role: "user",
        content: lines.join("\n"),
        createdAt: new Date(),
      },
    ]);
  }, []);

  const handleVoiceClick = useCallback(() => {
    setComposerHint("Voice chat is coming soon — record, send, and hear replies are on the roadmap.");
  }, []);

  useEffect(() => {
    setUserId(getStoredUserId());
    setPreferences(getStoredPreferences());
    setCharacter(getStoredCharacter());
  }, []);

  useEffect(() => {
    if (cId && charFromUrl) {
      const c: StoredCharacter = {
        id: charFromUrl.id,
        name: charFromUrl.name,
        gender: charFromUrl.gender,
        image: charFromUrl.image,
      };
      setStoredCharacter(c);
      setCharacter(c);
    }
  }, [cId, charFromUrl]);

  useEffect(() => {
    if (!userId) return;
    checkProactive(userId).then((result) => {
      if (result.sent && result.message) {
        setMessages((prev) => [
          ...prev,
          {
            id: generateId(),
            role: "assistant",
            content: result.message,
            createdAt: new Date(),
          },
        ]);
      }
    }).catch(() => {});
  }, [userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = useCallback(
    async (text: string) => {
      const resolvedUserId = userId ?? undefined;
      const userMessage: ChatMessageType = {
        id: generateId(),
        role: "user",
        content: text,
        createdAt: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);

      const assistantId = generateId();
      const assistantMessage: ChatMessageType = {
        id: assistantId,
        role: "assistant",
        content: "",
        isStreaming: true,
        createdAt: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      streamingIdRef.current = assistantId;
      setIsStreaming(true);

      const effectivePrefs = {
          ...(preferences ?? {}),
          ...(character ? { gender: character.gender } : {}),
        };
        try {
        const { fullText: fullContent, userId: newUserId } = await streamChat({
          message: text,
          userId: resolvedUserId ?? undefined,
          preferences: effectivePrefs,
          onChunk(chunk) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: m.content + chunk } : m
              )
            );
          },
          onDone(final, userIdFromServer) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, content: final, isStreaming: false }
                  : m
              )
            );
            if (streamingIdRef.current === assistantId) {
              streamingIdRef.current = null;
            }
            if (userIdFromServer) {
              setStoredUserId(userIdFromServer);
              setUserId(userIdFromServer);
            }
            setIsStreaming(false);
          },
          onError() {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      content: m.content || "Sorry, something went wrong. Please try again.",
                      isStreaming: false,
                    }
                  : m
              )
            );
            setIsStreaming(false);
          },
        });

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: fullContent, isStreaming: false }
              : m
          )
        );
        if (newUserId && newUserId !== userId) {
          setStoredUserId(newUserId);
          setUserId(newUserId);
        }
      } catch {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: m.content || "Something went wrong. Please try again.",
                  isStreaming: false,
                }
              : m
          )
        );
        setIsStreaming(false);
      } finally {
        streamingIdRef.current = null;
      }
    },
    [userId, preferences, character]
  );

  const handleSavePreferences = useCallback((prefs: Parameters<typeof setStoredPreferences>[0]) => {
    setStoredPreferences(prefs);
    setPreferences(prefs);
    setSettingsOpen(false);
  }, []);

  return (
    <div className="relative flex h-full max-h-full min-h-0 flex-col bg-transparent">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <video
          className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-95"
          src="/character.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0612]/84 via-[#0a0612]/60 to-[#0a0612]/82" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_0%,rgba(124,58,237,0.14),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(236,72,153,0.08),transparent_50%)]" />
      </div>

      <header className="relative shrink-0 overflow-hidden border-b border-white/10 px-4 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.12] via-secondary/[0.04] to-transparent"
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-20 -top-16 h-40 w-40 rounded-full bg-primary/15 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -left-16 top-0 h-32 w-32 rounded-full bg-secondary/10 blur-3xl" aria-hidden />

        <Link
          href="/"
          className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-text-secondary shadow-sm backdrop-blur-sm transition-all hover:border-primary/35 hover:bg-white/10 hover:text-white sm:left-3"
          aria-label="Back to home"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-text-secondary shadow-sm backdrop-blur-sm transition-all hover:border-primary/35 hover:bg-white/10 hover:text-white sm:right-3"
          aria-label="Settings"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>

        <div className="relative z-[1] flex flex-col items-center gap-2 px-12 sm:px-14">
          {character ? (
            <>
              <div className="relative h-[52px] w-[52px] overflow-hidden rounded-full ring-2 ring-primary/50 ring-offset-2 ring-offset-[#0a0612]/90 shadow-[0_0_24px_rgba(124,58,237,0.35)] sm:h-14 sm:w-14">
                <Image src={character.image} alt={character.name} fill className="object-cover" sizes="56px" />
              </div>
              <h1 className="text-center text-xl font-bold sm:text-2xl">
                <span className="text-gradient">{character.name}</span>
              </h1>
              <span className="inline-flex items-center rounded-full border border-primary/30 bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm sm:text-xs">
                Learn French with love · Your AI partner
              </span>
              <Link
                href="/#characters"
                className="text-xs font-semibold text-primary transition-colors hover:text-secondary hover:underline"
              >
                Change companion
              </Link>
            </>
          ) : (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/25 to-secondary/20 shadow-inner">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-primary"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h1 className="text-center text-xl font-bold text-white sm:text-2xl">
                <span className="text-gradient">AI Companion</span>
              </h1>
              <p className="max-w-xs text-center text-xs text-text-secondary sm:text-sm">
                Pick someone from the home page—or chat right away. I&apos;ll still do my best for you.
              </p>
            </>
          )}
        </div>
      </header>

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        preferences={preferences}
        onSave={handleSavePreferences}
      />

      <div className="chat-scrollbar relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        <div className="relative flex min-h-full flex-col gap-4 p-4 sm:gap-5 sm:p-5">
          {messages.length === 0 && (
            <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm">
                <span className="text-3xl" aria-hidden>
                  💬
                </span>
              </div>
              <p className="max-w-sm text-base font-semibold text-white">
                {character ? `Say hello to ${character.name}` : "Start your conversation"}
              </p>
              <p className="mt-2 max-w-xs text-sm text-text-secondary">
                I remember what you share and grow with you—French practice, naturally.
              </p>
              {!character ? (
                <Link
                  href="/#characters"
                  className="btn-jelly btn-jelly-sm mt-8 inline-flex items-center justify-center no-underline text-white"
                >
                  Choose a companion
                </Link>
              ) : (
                <p className="mt-4 text-xs text-text-muted">Type below when you&apos;re ready ✨</p>
              )}
            </div>
          )}
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {composerHint && (
        <div
          className="shrink-0 border-t border-primary/25 bg-gradient-to-r from-primary/15 via-secondary/10 to-primary/15 px-4 py-2.5 text-center text-xs text-text-secondary backdrop-blur-sm"
          role="status"
        >
          {composerHint}
        </div>
      )}

      <ChatInput
        disabled={isStreaming}
        placeholder="Type a message…"
        onSend={handleSend}
        onImageFiles={handleImageFiles}
        onVoiceClick={handleVoiceClick}
      />
    </div>
  );
}
