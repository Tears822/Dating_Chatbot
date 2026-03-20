import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { streamReply, getProactiveMessageIfDue } from "../services/chat.service.js";

const preferencesSchema = z.object({
  gender: z.enum(["male", "female"]).optional(),
  personalityStyle: z.enum(["soft", "funny", "dominant", "caring", "playful"]).optional(),
  appearance: z.record(z.string()).optional(),
}).optional();

const bodySchema = z.object({
  message: z.string().min(1).max(16_000),
  userId: z.string().optional(),
  preferences: preferencesSchema,
});

export const chatRouter = Router();

chatRouter.post("/stream", async (req: Request, res: Response): Promise<void> => {
  const parse = bodySchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid body", details: parse.error.flatten() });
    return;
  }

  const { message, userId, preferences } = parse.data;

  try {
    const { stream, userId: resolvedUserId } = await streamReply(message, userId, preferences);

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");
    res.setHeader("X-User-Id", resolvedUserId);
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const reader = stream.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
        if (typeof (res as unknown as { flush?: () => void }).flush === "function") {
          (res as unknown as { flush: () => void }).flush();
        }
      }
    } finally {
      reader.releaseLock();
    }
    res.end();
  } catch (err) {
    console.error("Chat stream error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: "Stream failed" });
    } else {
      res.end();
    }
  }
});

const proactiveBodySchema = z.object({
  userId: z.string().optional(),
});

chatRouter.post("/proactive", async (req: Request, res: Response): Promise<void> => {
  const parse = proactiveBodySchema.safeParse(req.body);
  const userId = parse.success ? parse.data.userId : undefined;
  try {
    const result = await getProactiveMessageIfDue(userId ?? "anonymous-mvp");
    res.json(result);
  } catch (err) {
    console.error("Proactive check error:", err);
    res.status(500).json({ error: "Proactive check failed" });
  }
});
