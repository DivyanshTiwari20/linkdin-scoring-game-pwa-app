"use client";

import React from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { FullProfile } from "./FullProfileView";

import Avatar, { genConfig } from 'react-nice-avatar';

interface SwipeCardProps {
  profile: FullProfile;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onDoubleClick?: () => void;
}

export default function SwipeCard({ profile, onSwipeLeft, onSwipeRight, onDoubleClick }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const likeOpacity = useTransform(x, [30, 120], [0, 1]);
  const nopeOpacity = useTransform(x, [-120, -30], [1, 0]);

  const avatarConfig = genConfig(profile._id || profile.name || "fallback");

  const handleDragEnd = (_event: unknown, info: { offset: { x: number } }) => {
    const offsetX = info.offset.x;
    if (offsetX > 100) {
      onSwipeRight();
    } else if (offsetX < -100) {
      onSwipeLeft();
    } else {
      animate(x, 0, { type: "spring", stiffness: 300, damping: 22 });
    }
  };

  return (
    <motion.div
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      onDoubleClick={onDoubleClick}
      className="w-full max-w-[340px] aspect-[3/4] absolute cursor-grab active:cursor-grabbing select-none touch-none"
    >
      <div className="w-full h-full rounded-[28px] overflow-hidden bg-white/30 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_rgba(232,146,126,0.18),_0_2px_8px_rgba(0,0,0,0.04)] flex flex-col relative group">
        {/* Full-bleed Profile Photo/Avatar */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#FFF0EA] via-[#FEE8E0] to-[#FDDDD5] flex items-center justify-center">
          {/* Subtle background patterns */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#E8927E]/20 rounded-full blur-3xl" />
          
          <div className="z-10 pb-20">
            <Avatar className="w-48 h-48 rounded-full shadow-[0_12px_32px_rgba(232,146,126,0.4)] border-4 border-white/60" {...avatarConfig} />
          </div>

          {/* Bottom gradient for text readability */}
          <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/70 via-black/40 to-transparent transition-opacity group-hover:opacity-90 z-20" />

          {/* Glassmorphic ELO Badge — top right */}
          <div className="absolute top-4 right-4 bg-white/50 backdrop-blur-xl border border-white/60 text-[#E8927E] font-extrabold text-xs px-3.5 py-2 rounded-2xl flex items-center gap-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.06)] z-20">
            <span className="text-[9px] text-[#B0A8A3] font-bold uppercase tracking-wider">ELO</span>
            <span className="text-sm font-mono">{profile.eloRating}</span>
          </div>

          {/* Double Click Hint */}
          <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white/90 text-[9px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20">
            Double tap to expand
          </div>

          {/* Profile info at bottom of photo */}
          <div className="absolute bottom-0 inset-x-0 p-5 z-20">
            {/* Frosted name pill */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2 mb-2 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
              <h2 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
                {profile.name} {profile.age && <span className="font-medium text-white/80">, {profile.age}</span>}
              </h2>
            </div>
            
            <p className="text-white/90 text-sm font-medium line-clamp-1 leading-relaxed drop-shadow-md pl-1">
              {profile.headline}
            </p>
            
            {/* Extra Info Row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 pl-1">
              {profile.location && (
                <span className="text-white/80 text-xs font-semibold flex items-center gap-1 drop-shadow-sm">
                  📍 {profile.location}
                </span>
              )}
              {profile.gender && (
                <span className="text-white/80 text-xs font-semibold flex items-center gap-1 drop-shadow-sm capitalize">
                  {profile.gender === 'woman' ? '👩' : '👨'} {profile.gender}
                </span>
              )}
              {profile.currentCompany && (
                <span className="text-white/80 text-xs font-semibold flex items-center gap-1 drop-shadow-sm">
                  💼 {profile.currentCompany}
                </span>
              )}
              {profile.site && (
                <span className="text-white/80 text-xs font-semibold flex items-center gap-1 drop-shadow-sm">
                  🔗 {profile.site}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* --- DYNAMIC SWIPE OVERLAYS --- */}

        {/* LIKE Overlay — frosted coral */}
        <motion.div
          style={{ opacity: likeOpacity }}
          className="absolute inset-0 bg-[#E8927E]/70 backdrop-blur-xl flex flex-col items-center justify-center rounded-[28px] pointer-events-none z-10"
        >
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mb-3 shadow-[0_8px_32px_rgba(232,146,126,0.3)]">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="text-white font-black text-3xl tracking-wider uppercase drop-shadow-md">
            LIKE
          </span>
        </motion.div>

        {/* NOPE Overlay — frosted gray */}
        <motion.div
          style={{ opacity: nopeOpacity }}
          className="absolute inset-0 bg-[#7A7A7A]/70 backdrop-blur-xl flex flex-col items-center justify-center rounded-[28px] pointer-events-none z-10"
        >
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mb-3 shadow-[0_8px_32px_rgba(0,0,0,0.15)]">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <span className="text-white font-black text-3xl tracking-wider uppercase drop-shadow-md">
            NOPE
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

// LIBRARIES USED: framer-motion
