import express from "express";
import cors from "cors";
import { chatRouter } from "./routes/chat.routes.js";
import { env } from "./config/env.js";

const app = express();

app.use(
  cors({
    origin: env.CORS_ORIGIN.split(",").map((o) => o.trim()),
    credentials: true,
  })
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "ai-companion-api" });
});

app.use("/api/chat", chatRouter);

export default app;
