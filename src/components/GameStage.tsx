"use client";

import React from "react";
import { Play, Square } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameContext } from "@/lib/gameContext";
import { cn } from "@/lib/utils";

export function GameStage() {
  const { spriteState, isRunning, runCode, stopCode } = useGameContext();

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden relative">
      {/* Stage Toolbar */}
      <div className="h-14 bg-white/80 backdrop-blur-sm border-b border-slate-200/60 flex items-center justify-between px-5 shrink-0 z-10">
        <h2 className="text-sm font-extrabold text-slate-800 tracking-wide">预览舞台 <span className="text-slate-400 font-medium ml-1">Stage</span></h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={runCode}
            disabled={isRunning}
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm",
              isRunning 
                ? "bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200" 
                : "bg-gradient-to-b from-emerald-400 to-emerald-500 text-white hover:from-emerald-500 hover:to-emerald-600 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
            )}
          >
            <Play size={16} fill="currentColor" className={isRunning ? "" : "ml-0.5"} />
          </button>
          <button 
            onClick={stopCode}
            disabled={!isRunning}
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm",
              !isRunning 
                ? "bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200" 
                : "bg-gradient-to-b from-rose-400 to-rose-500 text-white hover:from-rose-500 hover:to-rose-600 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
            )}
          >
            <Square size={14} fill="currentColor" />
          </button>
        </div>
      </div>
      
      {/* The Actual Stage */}
      <div 
        className="flex-1 bg-slate-50 relative overflow-hidden flex items-center justify-center shadow-inner"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(148, 163, 184, 0.25) 1px, transparent 0)',
          backgroundSize: '24px 24px'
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
                className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-2xl shadow-lg border border-slate-200 text-slate-700 font-bold whitespace-nowrap z-10"
              >
                {spriteState.speech}
                {/* Arrow */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-slate-200 rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sprite Character */}
          <motion.div 
            className="w-20 h-20 bg-white rounded-3xl shadow-sm border-2 border-indigo-200 flex items-center justify-center text-4xl select-none relative z-0 overflow-hidden"
            animate={{ rotate: spriteState.direction }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {spriteState.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={spriteState.imageUrl} alt="Sprite" className="w-full h-full object-cover" />
            ) : (
              "🤖"
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
