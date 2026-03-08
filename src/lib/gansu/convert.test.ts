import { describe, expect, it } from "vitest";

import { convertToGansu } from "./convert";

describe("convertToGansu", () => {
  it("converts the acceptance sample exactly", () => {
    const input = "风起云涌，麦门永存，雨后春笋，运用自如，冰墩墩，滚滚红尘，不孕不育";
    const output = "风起泳涌，麦门永存，雨后春怂，泳用自如，冰东东，拱拱红尘，不泳不育。";

    expect(convertToGansu(input)).toBe(output);
  });

  it("does not add an extra terminator when already present", () => {
    expect(convertToGansu("不孕不育。")).toBe("不泳不育。");
    expect(convertToGansu("不孕不育！")).toBe("不泳不育！");
  });

  it("returns empty string for blank input", () => {
    expect(convertToGansu("")).toBe("");
    expect(convertToGansu("   ")).toBe("");
  });
});

