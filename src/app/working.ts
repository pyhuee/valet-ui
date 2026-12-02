import type { ChatMessage, Part } from "./types";

function isStep(part: Part): boolean {
  return part.data.type === "reasoning" || part.data.type === "tool-call";
}

// spec-gap: the stream has no commentary/final marker. Once it ends, text after the last work step is the answer.
export function workingParts(cm: ChatMessage): Part[] {
  if (cm.message.role !== "assistant") return cm.parts.filter(isStep);
  const lastStep = cm.parts.findLastIndex((part) => isStep(part) || part.data.type === "interaction-request");
  return cm.parts.filter(
    (part, index) =>
      isStep(part) || (part.data.type === "text" && (cm.message.status === "streaming" || index < lastStep)),
  );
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
