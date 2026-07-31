"use client";

import { useEffect, useState } from "react";
import { DownloadCloud, Shapes } from "lucide-react";
import { useGameContext } from "@/lib/gameContext";
import { cn } from "@/lib/utils";
import { aimakeHub } from "@/lib/aimake-hub-client";

const INITIAL_SPRITES = [
  { id: "s1", name: "魔法师", url: "https://api.dicebear.com/7.x/bottts/svg?seed=wizard" },
  { id: "s2", name: "小怪兽", url: "https://api.dicebear.com/7.x/bottts/svg?seed=monster" },
  { id: "s3", name: "飞船", url: "https://api.dicebear.com/7.x/bottts/svg?seed=ship" },
  { id: "s4", name: "骑士", url: "https://api.dicebear.com/7.x/bottts/svg?seed=knight" },
];

export function SpriteLibrary() {
  const { spriteState, setSpriteImage } = useGameContext();
  const [sprites, setSprites] = useState(INITIAL_SPRITES);
  const [isFetching, setIsFetching] = useState(false);
  const [message, setMessage] = useState("选择一个角色，程序会保持不变。");

  useEffect(() => { aimakeHub?.init(); }, []);

  async function handleFetchFromHub() {
    setIsFetching(true);
    setMessage("正在读取星际背包…");
    try {
      const rawData = await aimakeHub?.getItem("aimake_backpack");
      const backpack = Array.isArray(rawData) ? rawData : [];
      const incoming = backpack
        .filter((asset): asset is { id?: string; name?: string; type: string; url: string } => Boolean(asset && typeof asset === "object" && asset.type === "sprite" && typeof asset.url === "string"))
        .map((asset, index) => ({ id: asset.id || `hub-${index}-${asset.url}`, name: asset.name || "背包角色", url: asset.url }));

      if (incoming.length === 0) {
        setMessage("背包里还没有角色。先去创作星球制作一个。 ");
        return;
      }

      setSprites((current) => {
        const knownUrls = new Set(current.map((sprite) => sprite.url));
        return [...incoming.filter((sprite) => !knownUrls.has(sprite.url)), ...current];
      });
      setSpriteImage(incoming[0].url);
      setMessage(`已读取 ${incoming.length} 个背包角色。`);
    } catch (error) {
      console.error("Failed to load sprites from Aimake Hub", error);
      setMessage("暂时无法连接背包，请稍后再试。");
    } finally {
      setIsFetching(false);
    }
  }

  return (
    <div className="flex h-[220px] flex-col overflow-hidden rounded-2xl border-2 border-[var(--code-ink)] bg-white shadow-[0_5px_0_var(--code-ink)] lg:h-[230px]">
      <div className="flex min-h-12 shrink-0 items-center justify-between gap-3 border-b-2 border-[var(--code-ink)] bg-[#eef2f7] px-3">
        <h2 className="flex items-center gap-2 text-sm font-black"><Shapes size={17} className="text-[var(--code-blue)]" aria-hidden="true" /> 选择角色</h2>
        <button type="button" onClick={handleFetchFromHub} disabled={isFetching} className="flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--code-blue)] px-3 text-xs font-black text-white hover:bg-[#233c96] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166] disabled:cursor-wait disabled:opacity-60">
          <DownloadCloud size={14} aria-hidden="true" /> {isFetching ? "读取中…" : "读取背包"}
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {sprites.map((sprite) => {
            const selected = spriteState.imageUrl === sprite.url;
            return (
              <button key={sprite.id} type="button" aria-pressed={selected} onClick={() => { setSpriteImage(sprite.url); setMessage(`已选择${sprite.name}。`); }} className={cn("group relative aspect-square min-w-0 overflow-hidden rounded-xl border-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd166]", selected ? "border-[var(--code-coral)] bg-[#fff0eb] shadow-[0_3px_0_#e9a595]" : "border-[#c8d0d8] bg-[#f7f9fb] hover:border-[var(--code-blue)]")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sprite.url} alt="" width={64} height={64} loading="lazy" className="mx-auto h-12 w-12 object-contain transition-transform group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 truncate bg-[color:rgba(255,255,255,0.9)] px-1 py-1 text-[9px] font-black">{sprite.name}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="shrink-0 border-t border-[#dbe1e8] px-3 py-1.5 text-[10px] font-bold text-[#677487]" aria-live="polite">{message}</p>
    </div>
  );
}
