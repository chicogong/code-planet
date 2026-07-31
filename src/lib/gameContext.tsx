"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback, useRef } from "react";
import { RunController } from "@/lib/runController";

type SpriteState = {
  x: number;
  y: number;
  direction: number; // 0 is right, 90 is down, 180 is left, -90/270 is up
  speech: string | null;
  imageUrl: string | null;
};

type GameContextType = {
  spriteState: SpriteState;
  setSpriteImage: (url: string) => void;
  generatedCode: string;
  setGeneratedCode: (code: string) => void;
  isRunning: boolean;
  runCode: () => void;
  stopCode: () => void;
};

const GameContext = createContext<GameContextType | null>(null);

// A simple delay helper
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export function GameProvider({ children }: { children: ReactNode }) {
  const [spriteState, setSpriteState] = useState<SpriteState>({ x: 0, y: 0, direction: 0, speech: null, imageUrl: null });
  const [generatedCode, setGeneratedCode] = useState<string>("");
  const [isRunning, setIsRunning] = useState(false);
  const runControllerRef = useRef(new RunController());

  const resetState = useCallback(() => {
    setSpriteState(prev => ({ ...prev, x: 0, y: 0, direction: 0, speech: null }));
  }, []);

  const setSpriteImage = useCallback((url: string) => {
    setSpriteState(prev => ({ ...prev, imageUrl: url }));
  }, []);

  const runCode = useCallback(async () => {
    const currentRunId = runControllerRef.current.begin();
    if (currentRunId === null) return;
    setIsRunning(true);
    resetState();

    const assertActive = () => {
      if (!runControllerRef.current.isActive(currentRunId)) throw new Error("STOPPED");
    };
    const waitForStep = async (ms: number) => {
      await delay(ms);
      assertActive();
    };

    // Define the API injected into the sandbox
    const api = {
      move: async (dx: number, dy: number) => {
        assertActive();
        setSpriteState(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
        await waitForStep(300); // Animation delay
      },
      moveSteps: async (steps: number) => {
        assertActive();
        setSpriteState(prev => {
          const rad = prev.direction * (Math.PI / 180);
          return { ...prev, x: prev.x + steps * Math.cos(rad), y: prev.y + steps * Math.sin(rad) };
        });
        await waitForStep(300);
      },
      turn: async (degrees: number) => {
        assertActive();
        setSpriteState(prev => ({ ...prev, direction: (prev.direction + degrees) % 360 }));
        await waitForStep(300);
      },
      bounceIfOnEdge: async () => {
        assertActive();
        setSpriteState(prev => {
          let newX = prev.x;
          let newY = prev.y;
          let newDir = prev.direction;
          let bounced = false;

          // Simple hardcoded boundary for now (e.g., +/- 150)
          const BOUND = 150;
          if (newX > BOUND) { newX = BOUND; newDir = 180 - newDir; bounced = true; }
          else if (newX < -BOUND) { newX = -BOUND; newDir = 180 - newDir; bounced = true; }

          if (newY > BOUND) { newY = BOUND; newDir = -newDir; bounced = true; }
          else if (newY < -BOUND) { newY = -BOUND; newDir = -newDir; bounced = true; }

          return bounced ? { ...prev, x: newX, y: newY, direction: newDir } : prev;
        });
        await waitForStep(100);
      },
      say: async (text: string) => {
        assertActive();
        setSpriteState(prev => ({ ...prev, speech: text }));
        await waitForStep(1500); // Keep speech bubble for a bit
        setSpriteState(prev => ({ ...prev, speech: null }));
      },
      playSound: async (soundId: string) => {
        assertActive();
        try {
          const WebAudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new WebAudioContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          if (soundId === "beep") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(440, ctx.currentTime);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.3);
            osc.stop(ctx.currentTime + 0.3);
            await waitForStep(300);
          } else if (soundId === "pop") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.1);
            osc.stop(ctx.currentTime + 0.1);
            await waitForStep(100);
          } else if (soundId === "coin") {
            osc.type = "square";
            osc.frequency.setValueAtTime(987.77, ctx.currentTime); // B5
            osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.1); // E6
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.4);
            osc.stop(ctx.currentTime + 0.4);
            await waitForStep(400);
          }
        } catch (e) {
          console.log("Audio play failed", e);
        }
      },
      reset: async () => {
        assertActive();
        resetState();
        await waitForStep(300);
      },
      wait: async (ms: number) => {
        assertActive();
        await waitForStep(ms);
      },
      changeSprite: async (index: number) => {
        assertActive();
        try {
          const { aimakeHub } = await import("@/lib/aimake-hub-client");
          aimakeHub?.init();
          const raw = await aimakeHub?.getItem("aimake_backpack");
          const backpack = Array.isArray(raw) ? raw : [];
          const validSprites = backpack.filter((a: { type: string; url?: string }) => a.type === 'sprite');
          // Support 1-based indexing for kids
          const item = validSprites[index - 1];
          if (item && item.url) {
             setSpriteState(prev => ({ ...prev, imageUrl: item.url }));
             await waitForStep(300);
          }
        } catch (e) {
           console.error("Failed to load sprite from backpack", e);
        }
      }
    };

    try {
      // Create an async function from the generated string
      // The generated string should be just a list of awaits, e.g.,
      // await api.move(20, 0);
      // await api.say("Hello");
      const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
      const fn = new AsyncFunction("api", generatedCode);
      
      await fn(api);
    } catch (e: unknown) {
      if (e instanceof Error && e.message !== "STOPPED") {
        console.error("Execution error:", e);
      }
    } finally {
      if (runControllerRef.current.finish(currentRunId)) setIsRunning(false);
    }
  }, [generatedCode, resetState]);

  const stopCode = useCallback(() => {
    runControllerRef.current.stop();
    setIsRunning(false);
    resetState();
  }, [resetState]);

  return (
    <GameContext.Provider value={{ spriteState, setSpriteImage, generatedCode, setGeneratedCode, isRunning, runCode, stopCode }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGameContext must be used within GameProvider");
  return context;
}
