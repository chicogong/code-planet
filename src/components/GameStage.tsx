"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Play, RotateCcw, Square } from "lucide-react";
import { useGameContext } from "@/lib/gameContext";
import { cn } from "@/lib/utils";

export function GameStage() {
  const { spriteState, generatedCode, isRunning, runCode, stopCode } = useGameContext();
  const canRun = generatedCode.trim().length > 0;

  return (
    <div className="relative z-10 flex h-full min-h-[430px] w-full flex-col overflow-hidden rounded-2xl border-2 border-[var(--code-ink)] bg-[var(--code-blue)] shadow-[0_6px_0_var(--code-ink)]">
      <div className="flex min-h-14 shrink-0 items-center justify-between gap-3 border-b-2 border-[var(--code-ink)] bg-white px-3 sm:px-4">
        <div>
          <h2 className="text-sm font-black">火箭舞台</h2>
          <p className="text-[10px] font-bold text-[#677487]">运行后观察每一块积木的效果</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={runCode} disabled={isRunning || !canRun} className={cn("flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166]", isRunning || !canRun ? "cursor-not-allowed bg-[#dbe1e8] text-[#7a8796]" : "bg-[var(--code-coral)] text-white shadow-[0_3px_0_#9e3927] hover:-translate-y-0.5")}>
            <Play size={16} fill="currentColor" aria-hidden="true" />{isRunning ? "运行中" : "运行"}
          </button>
          <button type="button" onClick={stopCode} disabled={!isRunning} aria-label="停止并复位程序" className={cn("flex h-10 w-10 items-center justify-center rounded-xl border-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166]", isRunning ? "border-[var(--code-ink)] bg-white text-[var(--code-ink)] hover:bg-[#eef2f7]" : "cursor-not-allowed border-[#c8d0d8] bg-[#eef2f7] text-[#9aa5b1]")}>
            {isRunning ? <Square size={14} fill="currentColor" aria-hidden="true" /> : <RotateCcw size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="stage-grid relative flex flex-1 items-center justify-center overflow-hidden">
        <div className="absolute left-4 top-4 rounded-lg border border-white/30 bg-white/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-white/80">目标：向右移动</div>
        <div className="absolute bottom-8 right-8 text-5xl opacity-90" aria-hidden="true">⭐</div>
        <motion.div className="relative flex items-center justify-center" animate={{ x: spriteState.x, y: spriteState.y }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
          <AnimatePresence>
            {spriteState.speech ? (
              <motion.div initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="absolute -top-16 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-xl border-2 border-[var(--code-ink)] bg-white px-4 py-2 text-sm font-black text-[var(--code-ink)] shadow-[0_3px_0_var(--code-ink)]">
                {spriteState.speech}
                <span className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--code-ink)] bg-white" aria-hidden="true" />
              </motion.div>
            ) : null}
          </AnimatePresence>
          <motion.div className="relative z-0 flex h-24 w-24 select-none items-center justify-center overflow-hidden rounded-[2rem] border-2 border-white/70 bg-white/15 text-5xl shadow-[0_5px_0_var(--code-ink)]" animate={{ rotate: spriteState.direction }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            {spriteState.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={spriteState.imageUrl} alt="当前编程角色" width={96} height={96} className="h-full w-full object-cover" />
            ) : "🚀"}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
