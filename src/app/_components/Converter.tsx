"use client";

import { useCallback, useMemo, useState } from "react";

import { convertToGansu } from "@/lib/gansu";

const ACCEPTANCE_INPUT =
  "风起云涌，麦门永存，雨后春笋，运用自如，冰墩墩，滚滚红尘，不孕不育";
const ACCEPTANCE_OUTPUT =
  "风起泳涌，麦门永存，雨后春怂，泳用自如，冰东东，拱拱红尘，不泳不育。";

type CopyState = "idle" | "copied" | "failed";

export function Converter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const canConvert = useMemo(() => input.trim().length > 0, [input]);
  const canCopy = useMemo(() => output.trim().length > 0, [output]);

  const handleConvert = useCallback(() => {
    setCopyState("idle");
    setOutput(convertToGansu(input));
  }, [input]);

  const handleFillAcceptance = useCallback(() => {
    setCopyState("idle");
    setInput(ACCEPTANCE_INPUT);
    setOutput("");
  }, []);

  const handleClear = useCallback(() => {
    setCopyState("idle");
    setInput("");
    setOutput("");
  }, []);

  const handleCopy = useCallback(async () => {
    if (!canCopy) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1200);
    } catch {
      setCopyState("failed");
      window.setTimeout(() => setCopyState("idle"), 1600);
    }
  }, [canCopy, output]);

  return (
    <section className="rounded-2xl border border-stone-200 bg-white/70 p-4 shadow-sm backdrop-blur sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300"
          onClick={handleConvert}
          disabled={!canConvert}
        >
          整一哈（转换）
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm transition hover:bg-stone-50"
          onClick={handleFillAcceptance}
        >
          填入验收示例
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 shadow-sm transition hover:bg-stone-50"
          onClick={handleClear}
        >
          清空
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:bg-stone-50 disabled:text-stone-400"
            onClick={handleCopy}
            disabled={!canCopy}
          >
            {copyState === "copied" ? "已复制" : copyState === "failed" ? "复制失败" : "复制输出"}
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="input" className="text-sm font-semibold text-stone-900">
              输入（普通中文）
            </label>
            <span className="text-xs text-stone-500">建议带逗号，更有“口条”</span>
          </div>
          <textarea
            id="input"
            className="min-h-36 w-full resize-y rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm leading-6 text-stone-900 shadow-sm outline-none ring-0 transition focus:border-stone-400"
            placeholder={ACCEPTANCE_INPUT}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="output" className="text-sm font-semibold text-stone-900">
              输出（甘肃味）
            </label>
            <span className="text-xs text-stone-500" aria-live="polite">
              {output === ACCEPTANCE_OUTPUT ? "命中验收样例" : "规则版 · 不接 AI"}
            </span>
          </div>
          <textarea
            id="output"
            readOnly
            className="min-h-36 w-full resize-y rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm leading-6 text-stone-900 shadow-sm outline-none ring-0"
            placeholder="点一下“整一哈（转换）”，结果就出来咧。"
            value={output}
          />
        </div>
      </div>

      <details className="mt-4 rounded-xl border border-stone-200 bg-white px-4 py-3">
        <summary className="cursor-pointer select-none text-sm font-semibold text-stone-900">
          验收样例（精确到标点）
        </summary>
        <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-lg bg-stone-50 p-3">
            <div className="text-xs font-semibold text-stone-600">输入</div>
            <div className="mt-1 break-words text-stone-900">{ACCEPTANCE_INPUT}</div>
          </div>
          <div className="rounded-lg bg-stone-50 p-3">
            <div className="text-xs font-semibold text-stone-600">输出</div>
            <div className="mt-1 break-words text-stone-900">{ACCEPTANCE_OUTPUT}</div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-5 text-stone-500">
          提醒：这是“梗版规则替换”，不追求方言学准确；要的就是一个西北土味的乐子。
        </p>
      </details>
    </section>
  );
}

