"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { Blocks, CheckCircle2, Home, Play, Share2, Shapes, Sparkles } from "lucide-react";
import { GameProvider } from "@/lib/gameContext";
import { GameStage } from "@/components/GameStage";
import { MissionPanel } from "@/components/MissionPanel";
import { SpriteLibrary } from "@/components/SpriteLibrary";

const BlocklyWorkspaceNoSSR = dynamic(
  () => import("@/components/BlocklyWorkspace").then((module) => module.BlocklyWorkspace),
  { ssr: false, loading: () => <div className="flex h-full items-center justify-center font-bold text-[#526071]">正在准备积木台…</div> },
);

type MobilePanel = "blocks" | "stage" | "sprites";

const MOBILE_TABS: Array<{ id: MobilePanel; label: string; icon: typeof Blocks }> = [
  { id: "blocks", label: "编程序", icon: Blocks },
  { id: "stage", label: "看效果", icon: Play },
  { id: "sprites", label: "换角色", icon: Shapes },
];

function CodeWorkshop() {
  const [copied, setCopied] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>("blocks");

  async function handleShare() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="min-h-screen bg-[var(--code-paper)] text-[var(--code-ink)] selection:bg-[#ffd166]">
      <header className="sticky top-0 z-40 border-b-2 border-[var(--code-ink)] bg-[color:rgba(255,252,242,0.96)]">
        <div className="mx-auto flex min-h-16 max-w-[1600px] items-center justify-between gap-3 px-3 py-2 sm:px-5">
          <Link href="/" className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--code-blue)] text-white shadow-[0_3px_0_#18275c]">
              <Blocks size={22} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-lg font-black leading-none tracking-tight sm:text-xl">编程星球</span>
              <span className="mt-1 block font-mono text-[9px] font-black uppercase tracking-[0.22em] text-[#526071]">火箭工坊</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full border border-[#b9c3ce] bg-white px-3 py-1.5 text-xs font-bold text-[#526071] md:flex">
              <span className="h-2 w-2 rounded-full bg-[var(--code-mint)]" aria-hidden="true" /> 本机创作
            </span>
            <button type="button" onClick={handleShare} aria-live="polite" className="flex h-10 items-center gap-2 rounded-xl border-2 border-[var(--code-ink)] bg-white px-3 text-sm font-black shadow-[0_3px_0_var(--code-ink)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_5px_0_var(--code-ink)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166]">
              {copied ? <CheckCircle2 size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />}
              <span className="hidden sm:inline">{copied ? "链接已复制" : "分享程序"}</span>
            </button>
            <a href="https://aimake.cc" aria-label="返回 Aimake" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--code-ink)] text-white hover:bg-[#304154] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166] sm:w-auto sm:px-4">
              <Home size={17} aria-hidden="true" /><span className="ml-2 hidden sm:inline text-sm font-black">返回 Aimake</span>
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-3 py-4 sm:px-5 sm:py-5">
        <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
          <div className="flex flex-1 rounded-xl border-2 border-[var(--code-ink)] bg-white p-1 shadow-[0_3px_0_var(--code-ink)]" role="tablist" aria-label="编程区域">
            {MOBILE_TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = mobilePanel === tab.id;
              return (
                <button key={tab.id} type="button" role="tab" aria-selected={selected} onClick={() => setMobilePanel(tab.id)} className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--code-blue)] ${selected ? "bg-[var(--code-blue)] text-white" : "text-[#526071] hover:bg-[#eef2f7]"}`}>
                  <Icon size={16} aria-hidden="true" /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 lg:h-[calc(100vh-6.5rem)] lg:min-h-[650px] lg:grid-cols-[230px_minmax(420px,1fr)_minmax(340px,0.68fr)]">
          <aside className="order-1"><MissionPanel onOpenStage={() => setMobilePanel("stage")} /></aside>

          <section className={`${mobilePanel === "blocks" ? "block" : "hidden"} order-2 min-h-[560px] overflow-hidden rounded-2xl border-2 border-[var(--code-ink)] bg-white shadow-[0_6px_0_var(--code-ink)] lg:block lg:min-h-0`} aria-labelledby="workspace-heading">
            <div className="flex h-12 items-center justify-between border-b-2 border-[var(--code-ink)] bg-[#eef2f7] px-4">
              <h2 id="workspace-heading" className="flex items-center gap-2 text-sm font-black"><Blocks size={17} className="text-[var(--code-blue)]" aria-hidden="true" /> 搭建程序</h2>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#677487]">拖动积木连接</span>
            </div>
            <div className="h-[calc(100%-3rem)]"><BlocklyWorkspaceNoSSR /></div>
          </section>

          <div className="order-3 flex min-w-0 flex-col gap-4 lg:min-h-0">
            <section className={`${mobilePanel === "stage" ? "block" : "hidden"} min-h-[430px] flex-1 lg:block lg:min-h-0`} aria-label="程序舞台"><GameStage /></section>
            <section className={`${mobilePanel === "sprites" ? "block" : "hidden"} shrink-0 lg:block`} aria-label="角色选择"><SpriteLibrary /></section>
          </div>
        </div>
      </div>

      <div className="pointer-events-none fixed bottom-4 right-4 hidden items-center gap-2 rounded-full bg-[#ffd166] px-4 py-2 text-xs font-black text-[var(--code-ink)] shadow-lg xl:flex">
        <Sparkles size={15} aria-hidden="true" /> 改一个数字，再运行一次
      </div>
    </main>
  );
}

export default function CodePlanetHome() {
  return <GameProvider><CodeWorkshop /></GameProvider>;
}
