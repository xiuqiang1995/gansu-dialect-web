import { applyReplaceRules } from "./engine";
import { coreReplaceRules } from "./rules";

const TERMINAL_PUNCTUATION = /[。！？!?…]$/;

export function convertToGansu(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";

  const converted = applyReplaceRules(trimmed, coreReplaceRules);
  return TERMINAL_PUNCTUATION.test(converted) ? converted : `${converted}。`;
}

