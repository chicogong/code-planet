"use client";

import { ArrowRight, Check, Circle, Flag, Lightbulb } from "lucide-react";
import { useGameContext } from "@/lib/gameContext";

export function MissionPanel({ onOpenStage }: { onOpenStage: () => void }) {
  const { generatedCode } = useGameContext();
  const hasSpeech = generatedCode.includes("api.say");
  const hasMovement = generatedCode.includes("api.move");
  const ready = hasSpeech && hasMovement;

  return (
    <div className="h-full rounded-2xl border-2 border-[var(--code-ink)] bg-[var(--code-yellow)] p-4 shadow-[0_6px_0_var(--code-ink)] lg:flex lg:flex-col">
      <p className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#5d4b0b]"><Flag size={15} aria-hidden="true" /> 第 1 个任务</p>
      <h1 className="mt-3 text-balance text-2xl font-black leading-tight tracking-tight">让火箭打招呼，再向右出发</h1>
      <p className="mt-3 text-sm leading-6 text-[#594d25]">示例积木已经放好。先运行看看，再改动文字或步数。</p>

      <div className="mt-5 space-y-2 rounded-xl border-2 border-[#a98d25] bg-[#fff4bd] p-3">
        <CheckItem done={hasSpeech} label="有一句出发口号" />
        <CheckItem done={hasMovement} label="有一个移动动作" />
      </div>

      <div className="mt-5 flex gap-2 rounded-xl bg-[var(--code-ink)] p-3 text-sm leading-5 text-white">
        <Lightbulb size={18} className="mt-0.5 shrink-0 text-[var(--code-yellow)]" aria-hidden="true" />
        <p>点击左侧分类找积木，拖到画布中，让凹口连接起来。</p>
      </div>

      <button type="button" onClick={onOpenStage} className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black transition-[transform,box-shadow] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white lg:mt-auto ${ready ? "bg-[var(--code-coral)] text-white shadow-[0_4px_0_#a83f29] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#a83f29]" : "bg-white text-[var(--code-ink)] shadow-[0_4px_0_#b49a39] hover:-translate-y-0.5"}`}>
        {ready ? "去舞台运行" : "查看舞台"}<ArrowRight size={17} aria-hidden="true" />
      </button>
    </div>
  );
}

function CheckItem({ done, label }: { done: boolean; label: string }) {
  return <div className="flex items-center gap-2 text-sm font-bold">{done ? <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--code-mint)] text-[var(--code-ink)]"><Check size={14} aria-hidden="true" /></span> : <Circle size={22} className="text-[#8a7425]" aria-hidden="true" />}<span>{label}</span></div>;
}
