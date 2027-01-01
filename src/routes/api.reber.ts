import { createFileRoute } from "@tanstack/react-router";
import { chat, maxIterations, toServerSentEventsResponse } from "@tanstack/ai";
import { anthropicText } from "@tanstack/ai-anthropic";
import { openaiText } from "@tanstack/ai-openai";
import {
  AGENT_PROMPTS,
  isAgentId,
  isModelChoice,
  type AgentId,
  type ModelChoice,
} from "@/lib/airefer-options";
import { REBER_SYSTEM_PROMPT } from "@/lib/reber-system";
import { getGitHubCodeContext, GitHubContextError } from "@/lib/github-context";

class ModelConfigurationError extends Error {}

function createAdapter(model: ModelChoice) {
  if (model === "claude-sonnet-4-6") {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new ModelConfigurationError(
        "Claude Sonnet is unavailable: configure ANTHROPIC_API_KEY or choose automatic model selection.",
      );
    }
    return anthropicText("claude-sonnet-4-6" as any);
  }

  if (model === "gpt-5.2") {
    if (!process.env.OPENAI_API_KEY) {
      throw new ModelConfigurationError(
        "GPT-5.2 is unavailable: configure OPENAI_API_KEY or choose automatic model selection.",
      );
    }
    return openaiText("gpt-5.2" as any);
  }

  if (process.env.ANTHROPIC_API_KEY) {
    return anthropicText("claude-sonnet-4-6" as any);
  }
  if (process.env.OPENAI_API_KEY) {
    return openaiText("gpt-5.2" as any);
  }

  return anthropicText("claude-haiku-4-5" as any);
}

function latestUserMessage(messages: unknown): string {
  if (!Array.isArray(messages)) return "";

  const message = [...messages].reverse().find(
    (entry) =>
      entry &&
      typeof entry === "object" &&
      "role" in entry &&
      entry.role === "user",
  ) as { content?: unknown; parts?: unknown } | undefined;

  if (!message) return "";
  if (typeof message.content === "string") return message.content;
  if (typeof message.parts === "string") return message.parts;

  const parts = Array.isArray(message.parts) ? message.parts : message.content;
  if (!Array.isArray(parts)) return "";

  return parts
    .map((part) => {
      if (!part || typeof part !== "object") return "";
      if ("content" in part && typeof part.content === "string") return part.content;
      if ("text" in part && typeof part.text === "string") return part.text;
      return "";
    })
    .filter(Boolean)
    .join("\n");
}

export const Route = createFileRoute("/api/reber")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const requestSignal = request.signal;
        if (requestSignal.aborted) return new Response(null, { status: 499 });

        const abortController = new AbortController();
        requestSignal.addEventListener(
          "abort",
          () => abortController.abort(),
          { once: true },
        );

        try {
          const body = await request.json();
          if (!body || typeof body !== "object") {
            return new Response(
              JSON.stringify({ error: "A valid chat request is required." }),
              { status: 400, headers: { "Content-Type": "application/json" } }
            );
          }
          const { messages } = body;
          const agentValue = body.agent === undefined ? "coder" : body.agent;
          const modelValue = body.model === undefined ? "auto" : body.model;
          if (!isAgentId(agentValue) || !isModelChoice(modelValue)) {
            return new Response(
              JSON.stringify({ error: "Choose a valid agent and model." }),
              { status: 400, headers: { "Content-Type": "application/json" } }
            );
          }
          const agent: AgentId = agentValue;
          const model: ModelChoice = modelValue;
          const question = latestUserMessage(messages);
          if (!question) {
            return new Response(
              JSON.stringify({ error: "A user message is required." }),
              { status: 400, headers: { "Content-Type": "application/json" } }
            );
          }
          const adapter = createAdapter(model);
          const codeContext = await getGitHubCodeContext(question, requestSignal);

          const stream = chat({
            adapter,
            systemPrompts: [REBER_SYSTEM_PROMPT, AGENT_PROMPTS[agent], codeContext],
            agentLoopStrategy: maxIterations(10),
            messages,
            abortController,
          });

          return toServerSentEventsResponse(stream, { abortController });
        } catch (error: any) {
          console.error("Airefer error:", error);
          if (error.name === "AbortError" || abortController.signal.aborted) {
            return new Response(null, { status: 499 });
          }
          if (error instanceof GitHubContextError) {
            return new Response(
              JSON.stringify({
                error: "Airefer could not load repository context",
                message: error.message,
              }),
              { status: 503, headers: { "Content-Type": "application/json" } }
            );
          }
          if (error instanceof ModelConfigurationError) {
            return new Response(
              JSON.stringify({
                error: "The selected model is not configured",
                message: error.message,
              }),
              { status: 503, headers: { "Content-Type": "application/json" } }
            );
          }
          return new Response(
            JSON.stringify({
              error: "Airefer failed",
              message: error.message,
            }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },
  },
});
