"use client";

import React from "react";
import { FolderHeart, Image as ImageIcon } from "lucide-react";
import { useGameContext } from "@/lib/gameContext";
import { cn } from "@/lib/utils";

const SAMPLE_SPRITES = [
  { id: "s1", name: "魔法师", url: "https://api.dicebear.com/7.x/bottts/svg?seed=wizard" },
  { id: "s2", name: "小怪兽", url: "https://api.dicebear.com/7.x/bottts/svg?seed=monster" },
  { id: "s3", name: "飞船", url: "https://api.dicebear.com/7.x/bottts/svg?seed=ship" },
  { id: "s4", name: "骑士", url: "https://api.dicebear.com/7.x/bottts/svg?seed=knight" },
];

export function SpriteLibrary() {
  const { spriteState, updateSpriteState } = useGameContext();

  return (
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-700 flex flex-col overflow-hidden h-[240px]">
      <div className="h-10 bg-slate-800/80 border-b border-slate-700 flex items-center justify-between px-4 shrink-0">
        <h2 className="text-xs font-bold text-slate-300 tracking-wider uppercase flex items-center gap-2">
          <FolderHeart size={14} className="text-purple-400" />
          Sprite Assets
        </h2>
        <span className="text-[10px] text-slate-500 font-medium bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">来自创作星球</span>
      </div>
      
      <div className="flex-1 p-3 overflow-y-auto">
        <div className="grid grid-cols-4 gap-3">
          {SAMPLE_SPRITES.map((sprite) => {
            const isSelected = spriteState.imageUrl === sprite.url;
            return (
              <button
                key={sprite.id}
                onClick={() => updateSpriteState({ imageUrl: sprite.url })}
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
