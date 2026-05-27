"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import Avatar, { genConfig } from 'react-nice-avatar';

interface UserProfile {
  _id: string;
  name: string;
  headline: string;
  profilePicture: string;
  eloRating: number;
  swipeReceivedCount: number;
  rightSwipeReceivedCount: number;
  profileVibe?: string;
  founderProbability?: number;
  roastLine?: string;
}

interface ApiResponse {
  user: UserProfile;
  percentile: number;
}

export default function DashboardPage() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/me");
        if (res.ok) {
          const json = (await res.json()) as ApiResponse;
          setData(json);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Dashboard profile fetch error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FEE8E0] via-[#FFF0EA] to-[#FDDDD5] flex flex-col items-center justify-center p-6">
        <div className="w-20 h-20 rounded-3xl bg-white/40 backdrop-blur-2xl border border-white/50 shadow-[0_8px_32px_rgba(232,146,126,0.1)] flex items-center justify-center mb-4">
          <div className="w-10 h-10 rounded-full border-[3px] border-[#F0E0D8] border-t-[#E8927E] animate-spin" />
        </div>
        <p className="text-[#B0A8A3] text-sm font-medium animate-pulse">Loading your stats...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FEE8E0] via-[#FFF0EA] to-[#FDDDD5] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-white/40 backdrop-blur-2xl border border-white/50 flex items-center justify-center text-[#E8927E] mb-4 text-2xl shadow-[0_4px_16px_rgba(232,146,126,0.1)]">
          ✕
        </div>
        <h2 className="text-lg font-bold text-[#2D2D2D]">Failed to load profile</h2>
        <p className="text-[#B0A8A3] text-xs mt-2 max-w-xs">Something went wrong. Try signing in again.</p>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="mt-6 bg-white/50 backdrop-blur-xl border border-white/60 hover:bg-white/70 text-[#2D2D2D] text-xs font-bold py-2.5 px-6 rounded-full transition-all shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
        >
          Sign Out & Reconnect
        </button>
      </div>
    );
  }

  const { user, percentile } = data;
  const ratio =
    user.swipeReceivedCount > 0
      ? Math.round((user.rightSwipeReceivedCount / user.swipeReceivedCount) * 100)
      : 0;

  const handleResetSwipes = async () => {
    if (!confirm("Are you sure you want to reset your swipe history? You will see the same profiles again.")) return;
    try {
      setLoading(true);
      await fetch("/api/swipes/reset", { method: "POST" });
      window.location.href = "/swipe";
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const avatarConfig = genConfig(user._id || user.name || "fallback");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEE8E0] via-[#FFF0EA] to-[#FDDDD5] text-[#2D2D2D] flex flex-col relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-[-100px] left-[-80px] w-[280px] h-[280px] bg-[#F4A896]/15 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-60px] w-[240px] h-[240px] bg-[#E8927E]/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-[35%] right-[20%] w-[200px] h-[200px] bg-white/40 rounded-full blur-[60px] pointer-events-none" />

      {/* Frosted Header */}
      <header className="bg-white/40 backdrop-blur-2xl border-b border-white/50 sticky top-0 z-50 px-5 py-4 flex items-center justify-between shadow-[0_1px_0_rgba(255,255,255,0.3)]">
        <Link href="/swipe" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-[#E8927E]/80 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(232,146,126,0.25)]">
            <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-[#2D2D2D] select-none">
            Swipe<span className="text-[#E8927E]">In</span>
          </span>
        </Link>

        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="text-xs font-semibold text-[#B0A8A3] hover:text-[#2D2D2D] transition-colors bg-white/50 backdrop-blur-xl hover:bg-white/70 px-3.5 py-2 rounded-full border border-white/60 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
        >
          Sign Out
        </button>
      </header>

      <main className="flex-1 max-w-lg w-full mx-auto p-5 flex flex-col gap-5 relative z-10 pb-12">

        {/* Frosted Profile Card */}
        <div className="rounded-[24px] bg-white/45 backdrop-blur-2xl border border-white/50 p-6 flex flex-col items-center text-center shadow-[0_8px_32px_rgba(232,146,126,0.1)] relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#E8927E]/8 rounded-full blur-2xl pointer-events-none" />

          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-[3px] border-white/70 shadow-[0_4px_20px_rgba(232,146,126,0.15)] bg-gradient-to-br from-[#FFF0EA] to-[#FDDDD5] flex items-center justify-center p-1">
              <Avatar className="w-full h-full rounded-full" {...avatarConfig} />
            </div>
            <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#4ADE80] border-[3px] border-white shadow-sm" />
          </div>

          <h1 className="text-xl font-extrabold text-[#2D2D2D] tracking-tight">{user.name}</h1>
          <span className="inline-block mt-1.5 bg-white/60 backdrop-blur-sm border border-white/70 text-[#E8927E] text-[10px] font-bold px-2.5 py-0.5 rounded-lg uppercase tracking-wider shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
            Active Member
          </span>
          <p className="text-[#B0A8A3] text-xs font-medium mt-2 leading-relaxed max-w-[280px]">
            {user.headline}
          </p>

          {/* User Roast Line */}
          {user.roastLine && (
            <div className="mt-4 p-3 bg-black/5 rounded-xl text-xs font-semibold text-[#2D2D2D] border border-black/5 italic">
              "{user.roastLine}"
            </div>
          )}
        </div>

        {/* AI Vibe Section */}
        {user.profileVibe && (
          <div className="rounded-[20px] bg-gradient-to-br from-[#2D2D2D] to-[#1A1A1A] text-white p-5 shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-[#E8927E]/40 rounded-full blur-[40px]" />
            <h3 className="text-[10px] uppercase font-black text-[#E8927E] mb-1.5 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A12.014 12.014 0 0010.326 2c-1.47.416-2.912 1.545-3.81 2.89A5.968 5.968 0 005.15 8.1a4.982 4.982 0 01-1.393-2.037.75.75 0 00-1.42.235 6.994 6.994 0 003.541 5.932A5.986 5.986 0 014 16.5a.75.75 0 00.327 1.43c2.31 0 4.417-1.127 5.758-2.955a8.963 8.963 0 001.354-2.85A14.928 14.928 0 0012 7c0-1.082.25-2.12.7-3.054a.75.75 0 00-1.4-.89zM10.198 12.443a5.955 5.955 0 011.802-3.193.75.75 0 00-.913-1.155A7.458 7.458 0 009.28 11.29a7.481 7.481 0 00.917 1.153z" clipRule="evenodd" /></svg>
              AI Profile Vibe
            </h3>
            <p className="text-sm font-bold leading-relaxed">{user.profileVibe}</p>
          </div>
        )}

        {/* Frosted Stats Grid */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* ELO */}
          <div className="rounded-[20px] bg-white/40 backdrop-blur-2xl border border-white/50 p-5 flex flex-col shadow-[0_4px_20px_rgba(232,146,126,0.08)] hover:bg-white/55 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-sm border border-white/70 flex items-center justify-center mb-3 shadow-[0_2px_8px_rgba(232,146,126,0.08)]">
              <svg className="w-4 h-4 text-[#E8927E]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <span className="text-[#B0A8A3] text-[10px] font-bold uppercase tracking-wider">ELO Rating</span>
            <span className="text-2xl font-black text-[#2D2D2D] mt-1 font-mono">{user.eloRating}</span>
          </div>

          {/* Percentile */}
          <div className="rounded-[20px] bg-white/40 backdrop-blur-2xl border border-white/50 p-5 flex flex-col shadow-[0_4px_20px_rgba(232,146,126,0.08)] hover:bg-white/55 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-sm border border-white/70 flex items-center justify-center mb-3 shadow-[0_2px_8px_rgba(232,146,126,0.08)]">
              <svg className="w-4 h-4 text-[#E8927E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-[#B0A8A3] text-[10px] font-bold uppercase tracking-wider">Percentile</span>
            <span className="text-2xl font-black text-[#2D2D2D] mt-1 font-mono">Top {100 - percentile}%</span>
          </div>
          
          {/* Founder Probability */}
          {user.founderProbability !== undefined && (
            <div className="rounded-[20px] bg-white/40 backdrop-blur-2xl border border-white/50 p-5 flex flex-col shadow-[0_4px_20px_rgba(232,146,126,0.08)] hover:bg-white/55 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-sm border border-white/70 flex items-center justify-center mb-3 shadow-[0_2px_8px_rgba(232,146,126,0.08)]">
                <svg className="w-4 h-4 text-[#E8927E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-[#B0A8A3] text-[10px] font-bold uppercase tracking-wider">Founder Energy</span>
              <span className="text-2xl font-black text-[#2D2D2D] mt-1 font-mono">{user.founderProbability}%</span>
            </div>
          )}

          {/* Likes */}
          <div className="rounded-[20px] bg-white/40 backdrop-blur-2xl border border-white/50 p-5 flex flex-col shadow-[0_4px_20px_rgba(232,146,126,0.08)] hover:bg-white/55 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-white/60 backdrop-blur-sm border border-white/70 flex items-center justify-center mb-3 shadow-[0_2px_8px_rgba(232,146,126,0.08)]">
              <svg className="w-4 h-4 text-[#E8927E]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <span className="text-[#B0A8A3] text-[10px] font-bold uppercase tracking-wider">Likes Recd</span>
            <span className="text-2xl font-black text-[#2D2D2D] mt-1 font-mono">{user.rightSwipeReceivedCount}</span>
          </div>
        </div>

        {/* Frosted Ratio Card */}
        <div className="rounded-[24px] bg-white/45 backdrop-blur-2xl border border-white/50 p-6 flex flex-col gap-4 shadow-[0_8px_32px_rgba(232,146,126,0.1)]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#2D2D2D]">Like Ratio</h3>
              <p className="text-[#B0A8A3] text-[10px] mt-0.5 font-medium">
                Percentage of people who liked your profile
              </p>
            </div>
            <span className="text-xl font-extrabold text-[#E8927E] font-mono">{ratio}%</span>
          </div>

          <div className="w-full bg-white/50 backdrop-blur-sm border border-white/60 h-3 rounded-full overflow-hidden">
            <div
              style={{ width: `${ratio}%` }}
              className="bg-gradient-to-r from-[#F4A896] to-[#E8927E] h-full rounded-full transition-all duration-500"
            />
          </div>

          <div className="flex justify-between text-[9px] text-[#B0A8A3] font-bold uppercase tracking-wider">
            <span>Nope</span>
            <span>Liked</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-4">
          {/* CTA */}
          <Link
            href="/swipe"
            className="w-full bg-[#E8927E]/85 backdrop-blur-sm hover:bg-[#E8927E] text-white font-bold text-sm py-4 rounded-full shadow-[0_6px_24px_rgba(232,146,126,0.35)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            Back to Swiping
          </Link>

          {/* Reset Swipes */}
          <button
            onClick={handleResetSwipes}
            disabled={loading}
            className="w-full text-center text-[#B0A8A3] font-bold text-xs py-3 hover:text-[#E8927E] transition-colors disabled:opacity-50"
          >
            {loading ? "Resetting..." : "Reset Swipe History (Play Again)"}
          </button>
        </div>
      </main>
    </div>
  );
}

// LIBRARIES USED: next-auth
