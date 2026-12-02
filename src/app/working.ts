import type { ChatMessage, Part } from "./types";

export function isWorkStep(part: Part): boolean {
  return part.data.type === "reasoning" || part.data.type === "tool-call";
}

// spec-gap: the stream has no commentary/final marker. The final answer follows the last work step.
export function workPartCount(cm: ChatMessage): number {
  if (cm.message.role !== "assistant") return 0;
  if (cm.message.status === "streaming") return cm.parts.length;
  return cm.parts.findLastIndex((part) => isWorkStep(part) || part.data.type === "interaction-request") + 1;
}

export function activityLabel(parts: Part[]): string {
  const tools = parts.filter((part) => part.data.type === "tool-call").length;
  const calls = tools === 1 ? "1 tool call" : `${tools} tool calls`;
  if (tools === parts.length) return calls;
  return tools === 0 ? "Thinking" : `Thinking · ${calls}`;
}

export const workStartedAt = (parts: Part[]): number => Math.min(...parts.map((part) => part.createdAt));

function workDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  return [hours && `${hours}h`, minutes && `${minutes}m`, rest && `${rest}s`].filter(Boolean).join(" ");
}

export function workingLabel(start: number): string {
  const seconds = Math.max(0, Math.floor((Date.now() - start) / 1000));
  return `Working for ${seconds === 0 ? "0s" : workDuration(seconds)}`;
}

export function workedLabel(parts: Part[]): string {
  const end = Math.max(...parts.map((part) => part.updatedAt));
  const seconds = Math.max(0, Math.floor((end - workStartedAt(parts)) / 1000));
  return `Worked for ${seconds === 0 ? "<1s" : workDuration(seconds)}`;
}
