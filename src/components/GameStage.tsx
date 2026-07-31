"use client";

import React from "react";
import { Play, Square } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameContext } from "@/lib/gameContext";
import { cn } from "@/lib/utils";

export function GameStage() {
  const { spriteState, isRunning, runCode, stopCode } = useGameContext();

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden relative z-10">
      {/* Stage Toolbar */}
      <div className="h-12 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between px-4 shrink-0 z-10">
        <h2 className="text-xs font-bold text-slate-300 tracking-wider uppercase flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
          Preview Stage
        </h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={runCode}
            disabled={isRunning}
            aria-label="运行积木程序"
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
              isRunning 
                ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
                : "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 hover:text-emerald-300 active:scale-95"
            )}
          >
            <Play size={14} fill="currentColor" className={isRunning ? "" : "ml-0.5"} />
          </button>
          <button 
            onClick={stopCode}
            disabled={!isRunning}
            aria-label="停止程序"
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
              !isRunning 
                ? "bg-slate-800 text-slate-600 cursor-not-allowed" 
                : "bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 hover:text-rose-300 active:scale-95"
            )}
          >
            <Square size={12} fill="currentColor" />
          </button>
        </div>
      </div>
      
      {/* The Actual Stage (Blueprint Grid) */}
      <div 
        className="flex-1 bg-slate-950 relative overflow-hidden flex items-center justify-center shadow-inner"
        style={{
          backgroundImage: 'linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          backgroundPosition: '-1px -1px'
        }}
      >
        {/* Render Sprite */}
        <motion.div 
          className="relative flex items-center justify-center"
          animate={{ x: spriteState.x, y: spriteState.y }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Speech Bubble */}
          <AnimatePresence>
            {spriteState.speech && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute -top-16 left-1/2 -translate-x-1/2 bg-indigo-500 px-4 py-2 rounded-2xl shadow-lg border border-indigo-400 text-white font-bold whitespace-nowrap z-10"
              >
                {spriteState.speech}
                {/* Arrow */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-indigo-500 border-b border-r border-indigo-400 rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sprite Character */}
          <motion.div 
            className="w-24 h-24 bg-white/5 rounded-3xl shadow-[0_0_30px_rgba(99,102,241,0.2)] border border-indigo-500/30 flex items-center justify-center text-5xl select-none relative z-0 overflow-hidden"
            animate={{ rotate: spriteState.direction }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {spriteState.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={spriteState.imageUrl} alt="Sprite" className="w-full h-full object-cover" />
            ) : (
              "🚀"
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
