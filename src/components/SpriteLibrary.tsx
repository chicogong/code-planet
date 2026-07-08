"use client";

import React, { useState, useEffect } from "react";
import { FolderHeart, Image as ImageIcon, DownloadCloud } from "lucide-react";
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

  useEffect(() => {
    aimakeHub?.init();
  }, []);

  const handleFetchFromHub = async () => {
    setIsFetching(true);
    try {
      const rawData = await aimakeHub?.getItem("aimake_backpack");
      const backpack = Array.isArray(rawData) ? rawData : [];
      
      if (backpack.length > 0) {
        setSprites(prev => {
          const newSpritesList = [...prev];
          let addedCount = 0;
          
          // Reverse loop to maintain the unshift order (newest first in backpack, so we add them in correct order)
          for (let i = backpack.length - 1; i >= 0; i--) {
            const asset = backpack[i];
            if (asset.type === 'sprite' && asset.url) {
              // Avoid duplicates
              if (!newSpritesList.find(s => s.url === asset.url || s.id === asset.id)) {
                newSpritesList.unshift({
                  id: asset.id || `hub-${Date.now()}-${i}`,
                  name: asset.name || "星际背包素材",
                  url: asset.url
                });
                addedCount++;
              }
            }
          }
          
          if (addedCount > 0) {
            alert(`🎉 成功从背包同步了 ${addedCount} 个新素材！`);
            // Automatically select the newest one
            setSpriteImage(newSpritesList[0].url);
          } else {
            alert("没有发现新的未同步素材哦！");
          }
          
          return newSpritesList;
        });
      } else {
        alert("你的星际大背包现在是空的哦！快去创作星球画几张卡牌吧！");
      }
    } catch (e) {
      console.error(e);
      alert("连接背包空间站失败！");
    } finally {
      setIsFetching(false);
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-700 flex flex-col overflow-hidden h-[240px]">
      <div className="h-10 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between px-4 shrink-0">
        <h2 className="text-xs font-bold text-slate-300 tracking-wider uppercase flex items-center gap-2">
          <FolderHeart size={14} className="text-purple-400" />
          Sprite Assets
        </h2>
        <button 
          onClick={handleFetchFromHub}
          disabled={isFetching}
          className="flex items-center gap-1.5 text-[10px] text-white font-bold bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 px-3 py-1 rounded-full border border-indigo-400/50 shadow-[0_0_10px_rgba(99,102,241,0.3)] transition-all active:scale-95 disabled:opacity-50"
        >
          {isFetching ? "接收中..." : <><DownloadCloud size={12} /> 接收星际快递</>}
        </button>
      </div>
      
      <div className="flex-1 p-3 overflow-y-auto">
        <div className="grid grid-cols-4 gap-3">
          {sprites.map((sprite) => {
            const isSelected = spriteState.imageUrl === sprite.url;
            return (
              <button
                key={sprite.id}
                onClick={() => setSpriteImage(sprite.url)}
                className={cn(
                  "group relative aspect-square rounded-xl border flex flex-col items-center justify-center overflow-hidden transition-all",
                  isSelected 
                    ? "border-indigo-500 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.2)]" 
                    : "border-slate-700 bg-slate-800/50 hover:border-slate-600 hover:bg-slate-800"
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sprite.url} alt={sprite.name} className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 text-slate-300 text-[9px] truncate px-1 py-1 text-center font-bold tracking-wider">
                  {sprite.name}
                </div>
              </button>
            );
          })}

          <button className="relative aspect-square rounded-xl border border-dashed border-slate-600 bg-slate-800/30 flex flex-col items-center justify-center hover:bg-slate-800/50 hover:border-slate-500 transition-all text-slate-400 hover:text-slate-300 group">
            <ImageIcon size={20} className="mb-1 group-hover:-translate-y-1 transition-transform" />
            <span className="text-[10px] font-bold">导入图片</span>
          </button>
        </div>
      </div>
    </div>
  );
}
