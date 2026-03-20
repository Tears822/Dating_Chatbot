import * as memoryRepo from "../repositories/memory.repository.js";
import { streamChatCompletion, extractUserFacts, generateProactiveMessage } from "./openai.service.js";
import type { ChatMessage, MemoryContext, UserPreferences } from "../types/chat.js";

const MAX_HISTORY = 20;
const INACTIVE_HOURS_FOR_PROACTIVE = 24;

function relationshipStageFromCount(count: number): "new" | "getting_close" | "close" {
  if (count < 3) return "new";
  if (count < 15) return "getting_close";
  return "close";
}

export async function streamReply(
  message: string,
  userId?: string,
  preferences?: UserPreferences
): Promise<{ stream: ReadableStream<Uint8Array>; userId: string }> {
  const resolvedUserId = await memoryRepo.getOrCreateUser(userId);
  await memoryRepo.appendMessage(resolvedUserId, "user", message);

  if (preferences && Object.keys(preferences).length > 0) {
    await memoryRepo.mergeMemory(resolvedUserId, { preferences: preferences as MemoryContext["preferences"] });
  }

  const [memoryPayload, memoryContext, history] = await Promise.all([
    memoryRepo.getMemoryPayload(resolvedUserId),
    memoryRepo.getMemoryContext(resolvedUserId),
    memoryRepo.getRecentMessages(resolvedUserId, MAX_HISTORY),
  ]);

  const messages: ChatMessage[] = history
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));

  const prefs = memoryPayload?.preferences as UserPreferences | undefined;
  const stream = await streamChatCompletion(messages, {
    memoryContext: memoryContext ?? undefined,
    gender: prefs?.gender ?? preferences?.gender,
    personalityStyle: prefs?.personalityStyle ?? preferences?.personalityStyle,
    relationshipStage: memoryPayload?.relationshipStage,
    interactionCount: memoryPayload?.interactionCount,
  });

  const chunks: string[] = [];
  const decoder = new TextDecoder();
  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      const text = decoder.decode(chunk);
      chunks.push(text);
      controller.enqueue(chunk);
    },
    async flush() {
      const assistantContent = chunks.join("");
      if (assistantContent.trim()) {
        await memoryRepo.appendMessage(resolvedUserId, "assistant", assistantContent);
      }
      await memoryRepo.updateLastActivity(resolvedUserId);

      const count = (memoryPayload?.interactionCount ?? 0) + 1;
      const stage = relationshipStageFromCount(count);

      let extracted: { name?: string; facts?: string[] } = {};
      try {
        extracted = await extractUserFacts(message, assistantContent);
      } catch (err) {
        console.warn("Memory extraction failed:", err);
      }

      await memoryRepo.mergeMemory(resolvedUserId, {
        name: extracted.name,
        facts: extracted.facts?.length ? extracted.facts : undefined,
        interactionCount: count,
        relationshipStage: stage,
      });
    },
  });

  return { stream: stream.pipeThrough(transform), userId: resolvedUserId };
}

export async function getProactiveMessageIfDue(userId: string): Promise<{ message: string; sent: boolean }> {
  const resolvedUserId = await memoryRepo.getOrCreateUser(userId);
  const lastActivity = await memoryRepo.getLastActivity(resolvedUserId);

  const now = new Date();
  const cutoff = new Date(now.getTime() - INACTIVE_HOURS_FOR_PROACTIVE * 60 * 60 * 1000);
  const isInactive = lastActivity != null && lastActivity < cutoff;

  if (!isInactive) {
    return { message: "", sent: false };
  }

  const [memoryContext, memoryPayload] = await Promise.all([
    memoryRepo.getMemoryContext(resolvedUserId),
    memoryRepo.getMemoryPayload(resolvedUserId),
  ]);

  const prefs = memoryPayload?.preferences as UserPreferences | undefined;
  const message = await generateProactiveMessage({
      memoryContext: memoryContext ?? undefined,
      gender: prefs?.gender,
      personalityStyle: prefs?.personalityStyle,
      relationshipStage: memoryPayload?.relationshipStage,
      interactionCount: memoryPayload?.interactionCount,
    });

  await memoryRepo.appendMessage(resolvedUserId, "assistant", message);
  await memoryRepo.updateLastActivity(resolvedUserId);

  return { message, sent: true };
}
