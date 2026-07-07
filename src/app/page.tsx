"use client";

import { BlocklyWorkspace } from "@/components/BlocklyWorkspace";
import { GameStage } from "@/components/GameStage";
import { SpriteLibrary } from "@/components/SpriteLibrary";
import { GameProvider } from "@/lib/gameContext";
import { Binary, Home, Share2, CheckCircle2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

// Blockly requires the window object and doesn't play well with SSR
const BlocklyWorkspaceNoSSR = dynamic(
  () => Promise.resolve(BlocklyWorkspace),
  { ssr: false }
);

export default function CodePlanetHome() {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <GameProvider>
      <main className="h-screen w-screen flex flex-col bg-slate-50 overflow-hidden font-sans">
      {/* Top Navbar */}
      <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-6 shrink-0 z-20 shadow-sm relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200">
            <Binary className="text-white" size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="font-extrabold text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">Code Planet</h1>
            <p className="text-[11px] text-slate-500 font-medium tracking-wider uppercase">Visual Scripting Engine</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200 text-xs font-medium text-slate-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            本地沙盒运行中
          </div>
          
          <button 
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 border border-indigo-200 hover:bg-indigo-100 text-sm font-semibold rounded-full transition-all"
          >
            {copied ? <CheckCircle2 size={16} /> : <Share2 size={16} />}
            <span className="hidden sm:inline">{copied ? "已复制链接" : "分享给好友"}</span>
          </button>

          <a 
            href="https://aimake.cc" 
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-full transition-all shadow-sm hover:shadow active:scale-95"
          >
            <Home size={16} />
            <span className="hidden sm:inline">返回母星</span>
          </a>
        </div>
      </header>

      {/* Main Workspace: Split Pane */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden p-3 gap-3 bg-slate-50/50">
        {/* Left: Blockly Editor */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden relative min-h-[400px] lg:min-h-0">
          <BlocklyWorkspaceNoSSR />
        </div>

        {/* Right: Game Stage & Assets */}
        <div className="w-full lg:w-[400px] xl:w-[480px] shrink-0 flex flex-col gap-3 h-[600px] lg:h-auto">
          {/* Top Half: Stage */}
          <div className="flex-1 min-h-[300px]">
            <GameStage />
          </div>
          
          {/* Bottom Half: Asset / Sprite Library */}
          <SpriteLibrary />
        </div>
      </div>
    </main>
    </GameProvider>
  );
}
