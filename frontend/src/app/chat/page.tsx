
import { Suspense } from "react";
import { Chat } from "@/components/Chat";

function ChatFallback() {
  return (
    <div className="flex min-h-[min(320px,50vh)] flex-1 flex-col items-center justify-center gap-3 px-6 py-12">
      <div className="h-12 w-12 animate-pulse rounded-2xl bg-gradient-to-br from-primary/50 to-secondary/40 shadow-lg shadow-primary/20" />
      <p className="text-sm font-medium text-text-secondary">Loading your companion…</p>
    </div>
  );
}

export default function ChatPage() {
  return (
    <main className="min-h-[100dvh] bg-landing">
      <div className="mx-auto flex h-[100dvh] max-h-[100dvh] w-full max-w-4xl flex-col px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-5 sm:pb-4 sm:pt-4">
        <div className="chat-page-frame flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.75rem] border border-primary/20 bg-[#0a0612]/75 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_25px_80px_-20px_rgba(124,58,237,0.35),0_12px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:rounded-[2rem]">
          <Suspense fallback={<ChatFallback />}>
            <Chat />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
