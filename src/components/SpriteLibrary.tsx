"use client";

import React, { useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useGameContext } from "@/lib/gameContext";

interface Sprite {
  id: string;
  name: string;
  url: string;
}

export function SpriteLibrary() {
  const { setSpriteImage } = useGameContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sprites, setSprites] = useState<Sprite[]>([
    {
      id: "default-robot",
      name: "Robot",
      url: "", // empty means fallback to emoji
    }
  ]);
  const [activeId, setActiveId] = useState<string>("default-robot");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const newSprite = {
      id: Date.now().toString(),
      name: file.name.split(".")[0].slice(0, 8), // short name
      url,
    };
    
    setSprites(prev => [...prev, newSprite]);
    setActiveId(newSprite.id);
    setSpriteImage(url);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const selectSprite = (sprite: Sprite) => {
    setActiveId(sprite.id);
    setSpriteImage(sprite.url);
  };

  const deleteSprite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (id === "default-robot") return;
    
    setSprites(prev => prev.filter(s => s.id !== id));
    if (activeId === id) {
      setActiveId("default-robot");
      setSpriteImage("");
    }
  };

  return (
    <div className="h-[250px] bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col">
      <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center justify-between">
        <span>角色库 (Sprites)</span>
        <span className="text-xs text-slate-400 font-normal">{sprites.length} 个角色</span>
      </h3>
      
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
          
          {/* Add Button */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="aspect-square border-2 border-dashed border-indigo-200 rounded-xl flex flex-col items-center justify-center bg-indigo-50/50 text-indigo-400 hover:bg-indigo-50 transition-colors cursor-pointer group"
          >
            <Plus size={24} className="mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-indigo-500">添加</span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange}
            />
          </div>

          {/* Sprites */}
          {sprites.map(sprite => {
            const isActive = sprite.id === activeId;
            return (
              <div 
                key={sprite.id}
                onClick={() => selectSprite(sprite)}
                className={`aspect-square rounded-xl border-2 cursor-pointer relative group overflow-hidden transition-all ${isActive ? 'border-indigo-500 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                  {sprite.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={sprite.url} alt={sprite.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl">🤖</span>
                  )}
                </div>
                
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute top-1 left-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border border-white"></div>
                )}
                
                {/* Name Bar */}
                <div className="absolute bottom-0 inset-x-0 bg-slate-900/60 backdrop-blur-sm text-white text-[10px] truncate px-1.5 py-0.5 text-center font-medium">
                  {sprite.name}
                </div>
                
                {/* Delete Button */}
                {sprite.id !== "default-robot" && (
                  <button 
                    onClick={(e) => deleteSprite(e, sprite.id)}
                    className="absolute top-1 right-1 w-5 h-5 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                  >
                    <Trash2 size={10} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
