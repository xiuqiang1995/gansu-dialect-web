import { Converter } from "@/app/_components/Converter";

export default function Home() {
  return (
    <div className="min-h-dvh bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.18),transparent_55%),radial-gradient(circle_at_bottom,rgba(220,38,38,0.10),transparent_60%)]">
      <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 py-10 sm:py-14">
        <header className="mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-semibold text-stone-800 shadow-sm backdrop-blur">
              规则引擎版
              <span className="font-normal text-stone-500">不接 AI</span>
            </span>
            <span className="inline-flex items-center rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs text-stone-600 shadow-sm backdrop-blur">
              西北土味 + 网络梗感（但不搞大字报）
            </span>
            <span className="inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
              麦门永存
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-stone-950 sm:text-4xl">
            甘肃话转换器
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
            输入一句普通中文，点一下按钮——给你整成“西北味梗版”。示例句输出精确到标点，放心验收。
          </p>
        </header>

        <Converter />

        <footer className="mt-8 text-xs leading-6 text-stone-500">
          <p>
            提示：规则替换走的是“梗”，不是方言学；要认真学甘肃话，得找真人唠嗑。
          </p>
        </footer>
      </div>
    </div>
  );
}
