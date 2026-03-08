export type ReplaceRule = {
  id: string;
  description: string;
  pattern: RegExp;
  replacement: string;
};

export const coreReplaceRules: ReplaceRule[] = [
  {
    id: "char-yun-to-yong",
    description: "云 → 泳（网络梗：一切都能“泳”）",
    pattern: /云/g,
    replacement: "泳",
  },
  {
    id: "char-yun4-to-yong",
    description: "运 → 泳",
    pattern: /运/g,
    replacement: "泳",
  },
  {
    id: "char-yun4-preg-to-yong",
    description: "孕 → 泳",
    pattern: /孕/g,
    replacement: "泳",
  },
  {
    id: "char-sun-to-song",
    description: "笋 → 怂",
    pattern: /笋/g,
    replacement: "怂",
  },
  {
    id: "char-dun-to-dong",
    description: "墩 → 东",
    pattern: /墩/g,
    replacement: "东",
  },
  {
    id: "char-gun-to-gong",
    description: "滚 → 拱",
    pattern: /滚/g,
    replacement: "拱",
  },
];

