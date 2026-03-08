import { expect, test } from "@playwright/test";

test("acceptance sample converts exactly", async ({ page }) => {
  const input = "风起云涌，麦门永存，雨后春笋，运用自如，冰墩墩，滚滚红尘，不孕不育";
  const expected =
    "风起泳涌，麦门永存，雨后春怂，泳用自如，冰东东，拱拱红尘，不泳不育。";

  await page.goto("/");
  await page.getByLabel("输入（普通中文）").fill(input);
  await page.getByRole("button", { name: "整一哈（转换）" }).click();

  await expect(page.getByLabel("输出（甘肃味）")).toHaveValue(expected);
});

