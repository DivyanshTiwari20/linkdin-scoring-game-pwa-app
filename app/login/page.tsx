"use client";

import React, { useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated" && session) {
      router.replace("/swipe");
    }
  }, [status, session, router]);

  const handleLinkedInSignIn = () => {
    signIn("linkedin", { callbackUrl: "/swipe" });
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FEE8E0] via-[#FFF0EA] to-[#FDDDD5] flex flex-col items-center justify-center p-6">
        <div className="w-16 h-16 rounded-3xl bg-white/40 backdrop-blur-2xl border border-white/50 flex items-center justify-center shadow-[0_8px_32px_rgba(232,146,126,0.1)]">
          <div className="w-8 h-8 rounded-full border-[3px] border-[#F0E0D8] border-t-[#E8927E] animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEE8E0] via-[#FFF0EA] to-[#FDDDD5] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient glass orbs */}
      <div className="absolute top-[10%] left-[8%] w-[240px] h-[240px] bg-[#F4A896]/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[8%] w-[220px] h-[220px] bg-[#E8927E]/15 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-[55%] left-[55%] w-[180px] h-[180px] bg-white/50 rounded-full blur-[60px] pointer-events-none" />

      {/* Glassmorphic Login Card */}
      <div className="w-full max-w-[360px] rounded-[32px] bg-white/40 backdrop-blur-2xl border border-white/50 p-8 flex flex-col items-center text-center shadow-[0_12px_48px_rgba(232,146,126,0.15),_0_4px_12px_rgba(0,0,0,0.03)] relative z-10 overflow-hidden">

        {/* Inner glass shimmer */}
        <div className="absolute -top-8 -right-8 w-20 h-20 bg-white/30 rounded-full blur-xl pointer-events-none" />
        <div className="absolute bottom-[-30px] left-[-20px] w-16 h-16 bg-[#E8927E]/10 rounded-full blur-xl pointer-events-none" />

        {/* Heart Logo — frosted */}
        <div className="w-[72px] h-[72px] bg-[#E8927E]/80 backdrop-blur-sm rounded-[22px] flex items-center justify-center shadow-[0_8px_28px_rgba(232,146,126,0.35)] mb-6 border border-[#E8927E]/20">
          <svg className="w-9 h-9 text-white fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* App Title */}
        <h1 className="text-3xl font-black tracking-tight text-[#2D2D2D] select-none">
          Swipe<span className="text-[#E8927E]">In</span>
        </h1>

        {/* Tagline */}
        <p className="text-[#E8927E] text-sm font-semibold tracking-wide mt-3 uppercase">
          LinkedIn Scoring Game
        </p>
        <p className="text-[#B0A8A3] text-xs font-medium leading-relaxed px-2 mt-2">
          Get rated by your professional peers and see where you stand in the tech ecosystem.
        </p>

        {/* Continue Button — frosted coral */}
        <button
          onClick={handleLinkedInSignIn}
          className="w-full mt-8 bg-[#E8927E]/85 backdrop-blur-sm hover:bg-[#E8927E] active:bg-[#D4806C] text-white font-bold text-sm py-4 px-6 rounded-full shadow-[0_6px_28px_rgba(232,146,126,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer group border border-[#E8927E]/20"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
          Continue with LinkedIn
        </button>

        {/* Frosted divider */}
        <div className="flex items-center gap-3 w-full mt-6">
          <div className="flex-1 h-px bg-white/60" />
          <span className="text-[10px] text-[#B0A8A3] font-bold uppercase tracking-wider bg-white/30 backdrop-blur-sm px-2.5 py-0.5 rounded-md border border-white/40">Secure</span>
          <div className="flex-1 h-px bg-white/60" />
        </div>

        <p className="text-[10px] text-[#B0A8A3] font-medium mt-3">
          OAuth 2.0 · Your data stays private
        </p>
      </div>
    </div>
  );
}

// LIBRARIES USED: next-auth
