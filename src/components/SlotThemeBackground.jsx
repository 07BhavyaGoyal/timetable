import React from "react";
import { useTheme } from "../utils/theme";

export default function SlotThemeBackground({ type, compact = false }) {
  const { theme } = useTheme();
  const isDoom = theme === "doom";
  const isIronman = theme === "ironman";

  if (!isDoom && !isIronman) return null;

  const t = (type || "").toLowerCase();
  const isLecture = t.includes("lecture");
  const isLab = t.includes("practical") || t.includes("lab");
  const isTutorial = t.includes("tutorial");
  const isElective = t.includes("elective");

  if (isIronman) {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 rounded-[inherit] select-none">
        {/* Holographic Stark HUD Ambient Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-amber-500/5 to-cyan-500/15 opacity-80" />
        
        {/* Stark Holographic Diagonal Scanlines */}
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:8px_8px]" />

        {/* Stark Tech Corner Reticles */}
        <svg className="absolute top-0.5 left-0.5 w-2.5 h-2.5 text-cyan-400/50" viewBox="0 0 10 10" fill="none">
          <path d="M0.5 3.5V0.5H3.5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute top-0.5 right-0.5 w-2.5 h-2.5 text-cyan-400/50" viewBox="0 0 10 10" fill="none">
          <path d="M9.5 3.5V0.5H6.5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 text-red-500/60" viewBox="0 0 10 10" fill="none">
          <path d="M9.5 6.5V9.5H6.5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-0.5 left-0.5 w-2.5 h-2.5 text-red-500/60" viewBox="0 0 10 10" fill="none">
          <path d="M0.5 6.5V9.5H3.5" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* Stark Arc Reactor Background Watermark SVG */}
        <svg
          className={`absolute -right-2 -bottom-2 ${compact ? 'w-12 h-12' : 'w-16 h-16 md:w-20 md:h-20'} transform rotate-12 opacity-80 text-cyan-400/20`}
          viewBox="0 0 100 100"
          fill="none"
        >
          {/* Outer Arc Ring */}
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 3" />
          <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          
          {/* Arc Reactor Core Triangles & Rays */}
          <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
          <path d="M50 5v12M50 83v12M5 50h12M83 50h12" stroke="currentColor" strokeWidth="2.5" />
          <path d="M18 18l8 8M74 74l8 8M18 82l8-8M74 26l8-8" stroke="currentColor" strokeWidth="1.5" />
          
          {/* Palladium Core */}
          <circle cx="50" cy="50" r="10" stroke="#f87171" strokeWidth="1.5" fill="#06b6d4" fillOpacity="0.25" />
          <circle cx="50" cy="50" r="4" fill="#22d3ee" className="animate-pulse" />
        </svg>

        {/* Dynamic Watermark HUD Text */}
        {!compact && (
          <div className="absolute top-1 right-2 flex items-center gap-1 opacity-40">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-mono text-[6.5px] tracking-wider text-cyan-300 uppercase font-extrabold">
              {isLecture ? "STARK // ARMOR" : isLab ? "ARC // CORE" : isTutorial ? "GOLD // MARK" : isElective ? "JARVIS // MATRIX" : "STARK // HUD"}
            </span>
          </div>
        )}
      </div>
    );
  }

  if (isDoom) {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 rounded-[inherit] select-none">
        {/* Latverian Emerald Magic & Iron Ambient Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-zinc-900/10 to-amber-500/10 opacity-85" />
        
        {/* Forged Iron Seam Pattern Border */}
        <div className="absolute inset-0.5 border border-dashed border-emerald-500/20 rounded-[inherit]" />

        {/* Four Corner Forged Steel Rivets */}
        <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-emerald-400/50 shadow-[0_0_5px_rgba(16,185,129,0.7)]" />
        <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-emerald-400/50 shadow-[0_0_5px_rgba(16,185,129,0.7)]" />
        <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-amber-400/50 shadow-[0_0_5px_rgba(251,191,36,0.7)]" />
        <div className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-emerald-400/50 shadow-[0_0_5px_rgba(16,185,129,0.7)]" />

        {/* Latverian Imperial Crest & Doctor Doom Mask Background Watermark SVG */}
        <svg
          className={`absolute -right-2 -bottom-2 ${compact ? 'w-12 h-12' : 'w-16 h-16 md:w-20 md:h-20'} transform -rotate-6 opacity-80 text-emerald-400/20`}
          viewBox="0 0 100 100"
          fill="none"
        >
          {/* Eldritch Magic Ring */}
          <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 4" />
          <polygon points="50,8 87,72 13,72" stroke="currentColor" strokeWidth="1" fillOpacity="0.04" />
          <polygon points="50,92 13,28 87,28" stroke="currentColor" strokeWidth="1" fillOpacity="0.04" />

          {/* Doctor Doom Iron Mask Outline */}
          <path
            d="M30 28 C30 18, 70 18, 70 28 C70 46, 64 72, 50 82 C36 72, 30 46, 30 28 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="currentColor"
            fillOpacity="0.08"
          />
          {/* Eye Slits with Glowing Emerald Energy */}
          <rect x="37" y="38" width="9" height="3.5" rx="1" fill="#10b981" fillOpacity="0.6" />
          <rect x="54" y="38" width="9" height="3.5" rx="1" fill="#10b981" fillOpacity="0.6" />
          
          {/* Iron Mask Mouth Grill & Rivets */}
          <path d="M40 60 h20 M43 56 v8 M50 56 v8 M57 56 v8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="50" cy="18" r="3" fill="#fbbf24" fillOpacity="0.6" />
        </svg>

        {/* Imperial Latveria Watermark Text */}
        {!compact && (
          <div className="absolute top-1 right-2 flex items-center gap-1 opacity-50">
            <span className="font-share-tech text-[6.5px] tracking-widest text-emerald-300 uppercase font-extrabold">
              {isLecture ? "LATVERIA // MAGIC" : isLab ? "DOOM // SCIENCE" : isTutorial ? "REGIMENT // DECREE" : isElective ? "IMPERIAL // CHOICE" : "LATVERIA // SLOT"}
            </span>
          </div>
        )}
      </div>
    );
  }

  return null;
}
