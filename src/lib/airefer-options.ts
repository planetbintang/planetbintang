export const AGENT_PROMPTS = {
  coder:
    "Act as a coding agent. Prioritize minimal, concrete code changes, preserve project conventions, cite retrieved file paths, and suggest focused validation. Never claim edits were applied.",
  reviewer:
    "Act as a code reviewer. Prioritize actionable bugs and risks, explain their impact, cite retrieved file paths, and avoid style-only feedback.",
  explainer:
    "Act as a codebase guide. Explain architecture and execution flow clearly, define unfamiliar concepts, and ground claims in retrieved file paths.",
} as const;

export type AgentId = keyof typeof AGENT_PROMPTS;

export const AGENT_OPTIONS: Array<{ id: AgentId; label: string }> = [
  { id: "coder", label: "Agen coding" },
  { id: "reviewer", label: "Agen review kode" },
  { id: "explainer", label: "Agen penjelas kode" },
];

export const MODEL_OPTIONS = [
  { id: "auto", label: "Otomatis (sesuai konfigurasi server)" },
  { id: "claude-sonnet-4-6", label: "Claude Sonnet 4.6" },
  { id: "gpt-5.2", label: "GPT-5.2" },
] as const;

export type ModelChoice = (typeof MODEL_OPTIONS)[number]["id"];

export function isAgentId(value: unknown): value is AgentId {
  return (
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(AGENT_PROMPTS, value)
  );
}

export function isModelChoice(value: unknown): value is ModelChoice {
  return MODEL_OPTIONS.some((option) => option.id === value);
}
