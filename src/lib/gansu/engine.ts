import type { ReplaceRule } from "./rules";

export function applyReplaceRules(input: string, rules: ReplaceRule[]): string {
  return rules.reduce((text, rule) => text.replace(rule.pattern, rule.replacement), input);
}

