"use client";

import { BlocklyWorkspace } from "@/components/BlocklyWorkspace";
import { GameStage } from "@/components/GameStage";
import { SpriteLibrary } from "@/components/SpriteLibrary";
import { GameProvider } from "@/lib/gameContext";
import { Home, Share2, CheckCircle2, Terminal } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import Link from "next/link";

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
      <main className="h-screen w-screen flex flex-col bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-indigo-500/30">
        {/* Dynamic Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" />
        </div>

        {/* Premium Dark Navbar */}
        <header className="h-16 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 z-20 relative shadow-sm">
          <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)] border border-indigo-400/20">
              <Terminal className="text-white" size={20} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-extrabold text-xl text-white tracking-tight flex items-center gap-2">
                Code Planet
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] text-indigo-300 uppercase tracking-widest font-bold">Engine</span>
              </h1>
            </div>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700 text-xs font-bold text-slate-300 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.6)]"></span>
              本地沙盒
            </div>
            
            <button 
              onClick={handleShare}
              className="group flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 hover:text-indigo-200 text-sm font-bold rounded-full transition-all active:scale-95"
            >
              {copied ? <CheckCircle2 size={16} /> : <Share2 size={16} className="group-hover:scale-110 transition-transform" />}
              <span className="hidden sm:inline">{copied ? "已复制链接" : "分享给好友"}</span>
            </button>

            <a 
              href="https://aimake.cc" 
              className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold rounded-full transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95"
            >
              <Home size={16} />
              <span className="hidden sm:inline">返回母星</span>
            </a>
          </div>
        </header>

        {/* Main Workspace: Split Pane */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden p-4 gap-4 z-10">
          {/* Left: Blockly Editor (Light Mode isolated in Dark UI) */}
          <div className="flex-1 bg-white rounded-2xl shadow-xl border border-slate-800 overflow-hidden relative min-h-[400px] lg:min-h-0 ring-1 ring-white/10">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 z-10" />
            <BlocklyWorkspaceNoSSR />
          </div>

          {/* Right: Game Stage & Assets */}
          <div className="w-full lg:w-[420px] xl:w-[500px] shrink-0 flex flex-col gap-4 h-[600px] lg:h-auto">
            {/* Top Half: Stage */}
            <div className="flex-1 min-h-[320px] relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <GameStage />
            </div>
            
            {/* Bottom Half: Asset / Sprite Library */}
            <div className="shrink-0">
              <SpriteLibrary />
            </div>
          </div>
        </div>
      </main>
    </GameProvider>
  );
}
