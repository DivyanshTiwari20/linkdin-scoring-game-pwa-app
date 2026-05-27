import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import SwipeDeck from "@/components/SwipeDeck";
import Link from "next/link";

export default async function SwipePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEE8E0] via-[#FFF0EA] to-[#FDDDD5] text-[#2D2D2D] flex flex-col relative overflow-hidden">
      {/* Ambient glass orbs */}
      <div className="absolute top-[-120px] right-[-80px] w-[300px] h-[300px] bg-[#F4A896]/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-60px] w-[250px] h-[250px] bg-[#E8927E]/15 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] bg-white/30 rounded-full blur-[100px] pointer-events-none" />

      {/* Frosted Glass Header */}
      <header className="bg-white/40 backdrop-blur-2xl border-b border-white/50 sticky top-0 z-50 px-5 py-4 flex items-center justify-between shadow-[0_1px_0_rgba(255,255,255,0.3)]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#E8927E]/80 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(232,146,126,0.25)]">
            <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight text-[#2D2D2D] select-none">
            Swipe<span className="text-[#E8927E]">In</span>
          </span>
        </div>

        <Link
          href="/dashboard"
          className="text-xs font-semibold text-[#7A7A7A] hover:text-[#2D2D2D] transition-colors bg-white/50 backdrop-blur-xl hover:bg-white/70 px-4 py-2.5 rounded-full border border-white/60 active:scale-95 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          Profile
        </Link>
      </header>

      {/* Main Swipe Feed */}
      <main className="flex-1 flex flex-col items-center justify-center p-5 relative z-10">
        <div className="text-center mb-5 max-w-xs">
          <h1 className="text-xl font-bold text-[#2D2D2D]">
            Find Someone <span className="text-[#E8927E]">like you</span>
          </h1>
          <p className="text-[#B0A8A3] text-xs mt-1.5 font-medium">
            Swipe right to upvote, left to pass
          </p>
        </div>

        <SwipeDeck />
      </main>
    </div>
  );
}

// LIBRARIES USED: next-auth
