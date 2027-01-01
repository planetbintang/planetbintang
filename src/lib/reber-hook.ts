import {
  fetchServerSentEvents,
  useChat,
  createChatClientOptions,
} from "@tanstack/ai-react";
import type { InferChatMessages } from "@tanstack/ai-react";
import type { AgentId, ModelChoice } from "@/lib/airefer-options";

const reberChatOptions = createChatClientOptions({
  connection: fetchServerSentEvents("/api/reber"),
});

export type ChatMessages = InferChatMessages<typeof reberChatOptions>;

export const useReberAI = (agent: AgentId, model: ModelChoice) => {
  const chatOptions = createChatClientOptions({
    connection: fetchServerSentEvents("/api/reber"),
    body: { agent, model },
  });
  return useChat(chatOptions);
};
