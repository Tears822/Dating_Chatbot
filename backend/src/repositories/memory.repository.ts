import { Prisma, type Message } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import type { MemoryContext, UserPreferences } from "../types/chat.js";

const DEFAULT_USER_ID = "anonymous-mvp";

function resolveUserId(userId?: string): string {
  return userId && userId.trim() ? userId : DEFAULT_USER_ID;
}

export async function getOrCreateUser(userId?: string): Promise<string> {
  const id = resolveUserId(userId);
  await prisma.user.upsert({
    where: { id },
    create: { id },
    update: {},
  });
  return id;
}

/** Returns full memory payload for merging and for building prompt options. */
export async function getMemoryPayload(userId: string): Promise<MemoryContext | null> {
  const memory = await prisma.userMemory.findUnique({
    where: { userId },
  });
  if (!memory?.payload) return null;
  return memory.payload as MemoryContext;
}

/** Builds a string context for the system prompt from stored memory. */
export async function getMemoryContext(userId: string): Promise<string | null> {
  const payload = await getMemoryPayload(userId);
  if (!payload) return null;
  const parts: string[] = [];
  if (payload.name) parts.push(`Name: ${payload.name}`);
  if (payload.facts?.length) parts.push(`Facts: ${payload.facts.join("; ")}`);
  if (payload.preferences && typeof payload.preferences === "object") {
    const prefs = payload.preferences as UserPreferences & Record<string, unknown>;
    if (prefs.gender) parts.push(`User chose companion gender: ${prefs.gender}`);
    if (prefs.personalityStyle) parts.push(`Personality style: ${prefs.personalityStyle}`);
  }
  if (payload.relationshipStage) parts.push(`Relationship stage: ${payload.relationshipStage}`);
  if (payload.interactionCount != null) parts.push(`Total conversations so far: ${payload.interactionCount}`);
  return parts.length ? parts.join("\n") : null;
}

export async function upsertMemory(userId: string, payload: MemoryContext): Promise<void> {
  const json = payload as unknown as Prisma.InputJsonValue;
  await prisma.userMemory.upsert({
    where: { userId },
    create: { userId, payload: json },
    update: { payload: json, updatedAt: new Date() },
  });
}

/** Merges partial update into existing memory (facts array merged, rest overwritten). */
export async function mergeMemory(
  userId: string,
  update: Partial<MemoryContext>
): Promise<void> {
  const existing = await getMemoryPayload(userId);
  const merged: MemoryContext = {
    ...existing,
    ...update,
    name: update.name ?? existing?.name,
    relationshipStage: update.relationshipStage ?? existing?.relationshipStage,
    interactionCount: update.interactionCount ?? existing?.interactionCount,
  };
  if (update.facts?.length) {
    const existingFacts = existing?.facts ?? [];
    const newFacts = update.facts.filter((f) => f.trim() && !existingFacts.some((e) => e.toLowerCase() === f.trim().toLowerCase()));
    merged.facts = [...existingFacts, ...newFacts].slice(-50);
  }
  if (update.preferences) {
    merged.preferences = { ...(existing?.preferences as Record<string, unknown> ?? {}), ...(update.preferences as Record<string, unknown>) } as MemoryContext["preferences"];
  }
  await upsertMemory(userId, merged);
}

export async function updateLastActivity(userId: string): Promise<void> {
  await prisma.user.update({
    where: { id: userId },
    data: { lastActivityAt: new Date() },
  });
}

export async function getLastActivity(userId: string): Promise<Date | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { lastActivityAt: true },
  });
  return user?.lastActivityAt ?? null;
}

export async function getRecentMessages(userId: string, limit: number): Promise<{ role: string; content: string }[]> {
  const messages = await prisma.message.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return messages.reverse().map((m: Message) => ({ role: m.role, content: m.content }));
}

export async function appendMessage(
  userId: string,
  role: "user" | "assistant",
  content: string
): Promise<void> {
  await prisma.message.create({
    data: { userId, role, content },
  });
}
