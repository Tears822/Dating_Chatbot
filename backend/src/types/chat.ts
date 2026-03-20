export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequestBody {
  message: string;
  userId?: string;
  conversationId?: string;
  /** User preferences (gender, personality). Stored in memory and used in prompts. */
  preferences?: UserPreferences;
}

export interface UserPreferences {
  gender?: "male" | "female";
  personalityStyle?: "soft" | "funny" | "dominant" | "caring" | "playful";
  /** For future voice/image: e.g. skin tone, hair. */
  appearance?: Record<string, string>;
}

export interface MemoryContext {
  name?: string;
  facts?: string[];
  preferences?: UserPreferences & Record<string, unknown>;
  relationshipStage?: "new" | "getting_close" | "close";
  interactionCount?: number;
  [key: string]: unknown;
}

export interface ExtractedFacts {
  name?: string;
  facts?: string[];
}
