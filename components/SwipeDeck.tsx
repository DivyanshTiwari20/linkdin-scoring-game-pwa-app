"use client";

import React, { useState, useEffect, useRef } from "react";
import SwipeCard from "./SwipeCard";
import FullProfileView, { FullProfile } from "./FullProfileView";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";

import Avatar, { genConfig } from 'react-nice-avatar';

export default function SwipeDeck() {
  const [profiles, setProfiles] = useState<FullProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<FullProfile | null>(null);
  const isFetching = useRef(false);

  const fetchProfiles = async (append = true) => {
    if (isFetching.current) return;
    isFetching.current = true;
    try {
      const res = await fetch("/api/queue");
      if (res.ok) {
        const data = (await res.json()) as { profiles: FullProfile[] };
        if (data.profiles && data.profiles.length > 0) {
          setProfiles((prev) => {
            if (!append) return data.profiles;
            const existingIds = new Set(prev.map((p) => p._id));
            const uniqueNew = data.profiles.filter((p) => !existingIds.has(p._id));
            return [...prev, ...uniqueNew];
          });
        }
      }
    } catch (err) {
      console.error("Failed to load queue:", err);
    } finally {
      setLoading(false);
      isFetching.current = false;
    }
  };

  useEffect(() => {
    fetchProfiles(false);
  }, []);

  const handleSwipe = async (direction: "left" | "right") => {
    if (profiles.length === 0) return;
    const swipedUser = profiles[0];
    const targetId = swipedUser._id;
    const remainingProfiles = profiles.slice(1);
    setProfiles(remainingProfiles);
    if (remainingProfiles.length <= 3) fetchProfiles(true);
    try {
      await fetch("/api/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetId, direction }),
      });
    } catch (err) {
      console.error("Failed to submit swipe:", err);
    }
  };

  const triggerSwipeLeft = () => handleSwipe("left");
  const triggerSwipeRight = () => handleSwipe("right");

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        {/* Frosted spinner container */}
        <div className="w-20 h-20 rounded-3xl bg-white/40 backdrop-blur-2xl border border-white/50 shadow-[0_8px_32px_rgba(232,146,126,0.12)] flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-[3px] border-[#F0E0D8] border-t-[#E8927E] animate-spin" />
        </div>
        <p className="text-[#B0A8A3] font-medium text-sm mt-5 animate-pulse">
          Finding professionals near you...
        </p>
      </div>
    );
  }

  if (profiles.length === 0) {
    return (
      <div className="w-full max-w-[340px] rounded-[28px] bg-white/40 backdrop-blur-2xl border border-white/50 p-8 flex flex-col items-center justify-center text-center shadow-[0_8px_32px_rgba(232,146,126,0.12)] relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#E8927E]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="w-20 h-20 rounded-3xl bg-white/50 backdrop-blur-xl border border-white/60 flex items-center justify-center mb-5 shadow-[0_4px_16px_rgba(232,146,126,0.1)]">
          <svg className="w-9 h-9 text-[#E8927E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>

        <h3 className="text-lg font-bold text-[#2D2D2D]">No more profiles!</h3>
        <p className="text-[#B0A8A3] text-xs mt-3 leading-relaxed">
          You&apos;ve seen everyone available. Check back later or invite friends to join!
        </p>

        <div className="flex flex-col gap-3 w-full mt-7">
          <button
            onClick={() => { setLoading(true); fetchProfiles(false); }}
            className="w-full bg-[#E8927E]/90 backdrop-blur-sm hover:bg-[#D4806C] text-white text-xs font-bold py-3.5 px-4 rounded-full shadow-[0_4px_16px_rgba(232,146,126,0.3)] active:scale-[0.98] transition-all"
          >
            Refresh Feed
          </button>
          <Link
            href="/dashboard"
            className="w-full text-center bg-white/50 backdrop-blur-xl border border-white/60 text-[#7A7A7A] text-xs font-semibold py-3.5 px-4 rounded-full hover:bg-white/70 transition-all"
          >
            View My Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const displayedProfiles = profiles.slice(0, 3);

  return (
    <>
      <div className="flex flex-col items-center justify-center w-full max-w-[340px]">
        <div className="relative w-full aspect-[3/4] flex items-center justify-center mb-8">
          {displayedProfiles
            .map((profile, index) => {
              const isTop = index === 0;
              let scaleClass = "scale-100";
              let translateClass = "translate-y-0";
              let zIndexClass = "z-30"; // Top card
              let opacityClass = "opacity-100";

              if (index === 1) {
                scaleClass = "scale-[0.96]";
                translateClass = "translate-y-3";
                zIndexClass = "z-20";
                opacityClass = "opacity-80";
              } else if (index === 2) {
                scaleClass = "scale-[0.92]";
                translateClass = "translate-y-6";
                zIndexClass = "z-10";
                opacityClass = "opacity-60";
              }

              if (!isTop) {
                return (
                  <div
                    key={profile._id}
                    className={`w-full max-w-[340px] aspect-[3/4] absolute transition-all duration-300 pointer-events-none ${scaleClass} ${translateClass} ${zIndexClass} ${opacityClass}`}
                  >
                    <div className="w-full h-full rounded-[28px] overflow-hidden bg-white/25 backdrop-blur-xl border border-white/30 shadow-[0_4px_20px_rgba(232,146,126,0.08)] flex flex-col relative">
                      <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#FFF0EA] via-[#FEE8E0] to-[#FDDDD5] flex items-center justify-center">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#E8927E]/20 rounded-full blur-3xl" />
                        <div className="z-10 pb-20">
                          <Avatar className="w-48 h-48 rounded-full shadow-[0_12px_32px_rgba(232,146,126,0.4)] border-4 border-white/60" {...genConfig(profile._id || profile.name || "fallback")} />
                        </div>
                        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-20" />
                        <div className="absolute bottom-0 inset-x-0 p-5 z-20">
                          <div className="text-xl font-bold text-white/90 drop-shadow-md">
                            {profile.name} {profile.age && <span className="font-medium text-white/80">, {profile.age}</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div key={profile._id} className={`absolute flex items-center justify-center w-full max-w-[340px] aspect-[3/4] ${zIndexClass}`}>
                  <SwipeCard
                    profile={profile}
                    onSwipeLeft={triggerSwipeLeft}
                    onSwipeRight={triggerSwipeRight}
                    onDoubleClick={() => setSelectedProfile(profile)}
                  />
                </div>
              );
            })
            .reverse()}
        </div>

        {/* Glassmorphic Action Buttons */}
        <div className="flex items-center gap-5 mt-2">
          {/* Nope — frosted white */}
          <button
            onClick={triggerSwipeLeft}
            className="w-16 h-16 rounded-full bg-white/50 backdrop-blur-2xl border border-white/60 text-[#B0A8A3] flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:bg-white/70 active:scale-90 transition-all cursor-pointer group"
            title="Nope"
          >
            <svg className="w-7 h-7 group-hover:text-[#7A7A7A] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Like — frosted coral */}
          <button
            onClick={triggerSwipeRight}
            className="w-16 h-16 rounded-full bg-[#E8927E]/80 backdrop-blur-2xl border border-[#E8927E]/30 text-white flex items-center justify-center shadow-[0_4px_24px_rgba(232,146,126,0.4)] hover:bg-[#E8927E]/95 active:scale-90 transition-all cursor-pointer group"
            title="Like"
          >
            <svg className="w-7 h-7 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Full Screen Profile View */}
      <AnimatePresence>
        {selectedProfile && (
          <FullProfileView
            profile={selectedProfile}
            onClose={() => setSelectedProfile(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// LIBRARIES USED: next-auth, framer-motion
