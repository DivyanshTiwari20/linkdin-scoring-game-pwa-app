"use client";

import React from "react";
import { motion } from "framer-motion";

export interface IExperience {
  title: string;
  company: string;
  duration: string;
  dates: string;
  employmentType: string;
}

export interface IEducation {
  collegeName: string;
  degree: string;
  field: string;
  years: string;
}

export interface FullProfile {
  _id: string;
  name: string;
  headline: string;
  profilePicture: string;
  eloRating: number;
  location?: string;
  currentRole?: string;
  currentCompany?: string;
  linkedinUrl?: string;
  age?: number;
  gender?: "man" | "woman";
  site?: string;
  experiences?: IExperience[];
  education?: IEducation[];
  skills?: string[];
  topSkills?: string[];
  certifications?: string[];
  languages?: string[];
  followers?: number;
  connections?: number;
  profileVibe?: string;
  founderProbability?: number;
  technicalDepthScore?: number;
  creativityScore?: number;
  corporateScore?: number;
  startupScore?: number;
  profileStrength?: string;
  roastLine?: string;
  firstImpression?: string;
}

interface FullProfileViewProps {
  profile: FullProfile;
  onClose: () => void;
}

import Avatar, { genConfig } from 'react-nice-avatar';

export default function FullProfileView({ profile, onClose }: FullProfileViewProps) {
  const avatarConfig = genConfig(profile._id || profile.name || "fallback");

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.95 }}
      transition={{ duration: 0.4, type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] overflow-y-auto bg-white/70 backdrop-blur-3xl flex flex-col items-center pb-20"
    >
      {/* Back Button */}
      <div className="w-full max-w-2xl sticky top-0 z-[110] p-4 flex justify-between items-center bg-gradient-to-b from-white/90 to-transparent pb-10">
        <button
          onClick={onClose}
          className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-xl border border-white text-[#2D2D2D] shadow-[0_4px_16px_rgba(232,146,126,0.2)] flex items-center justify-center hover:bg-white transition-all active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#B0A8A3] bg-white/60 px-3 py-1 rounded-full border border-white">
          SwipeIn Deep Dive
        </span>
      </div>

      <div className="w-full max-w-2xl px-5 flex flex-col gap-6 -mt-6">
        
        {/* Hero Section */}
        <div className="relative rounded-[32px] bg-white/50 border border-white/60 shadow-[0_8px_32px_rgba(232,146,126,0.15)] p-6 pt-16 flex flex-col items-center text-center mt-12 overflow-hidden">
          <div className="absolute top-[-60px] w-[200px] h-[200px] bg-[#E8927E]/15 rounded-full blur-[60px] pointer-events-none" />
          
          {/* Avatar */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px] border-white/60 shadow-xl flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-[#FFF0EA] to-[#FDDDD5]">
            <Avatar className="w-full h-full rounded-full" {...avatarConfig} />
          </div>

          <h1 className="text-3xl font-black tracking-tight text-[#2D2D2D] mt-4">
            {profile.name} {profile.age && <span className="text-2xl font-bold text-[#7A7A7A]">{profile.age}</span>}
          </h1>
          <p className="text-[#E8927E] font-semibold text-sm mt-1">{profile.headline}</p>
          
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-3">
            {profile.location && (
              <p className="text-[#B0A8A3] text-xs font-medium flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                {profile.location}
              </p>
            )}
            {profile.gender && (
              <p className="text-[#B0A8A3] text-xs font-medium flex items-center gap-1 capitalize">
                {profile.gender === 'woman' ? '👩' : '👨'} {profile.gender}
              </p>
            )}
            {profile.currentCompany && (
              <p className="text-[#B0A8A3] text-xs font-medium flex items-center gap-1">
                💼 {profile.currentCompany}
              </p>
            )}
            {profile.site && (
              <p className="text-[#B0A8A3] text-xs font-medium flex items-center gap-1">
                🔗 <a href={profile.site.startsWith('http') ? profile.site : `https://${profile.site}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8927E] underline">{profile.site}</a>
              </p>
            )}
          </div>

          {/* Social Stats */}
          <div className="flex items-center justify-center gap-6 mt-5 border-t border-white/40 pt-5 w-full">
            <div className="flex flex-col items-center">
              <span className="text-lg font-black text-[#2D2D2D]">{profile.followers?.toLocaleString() || "500+"}</span>
              <span className="text-[10px] uppercase font-bold text-[#B0A8A3]">Followers</span>
            </div>
            <div className="w-px h-8 bg-white/60" />
            <div className="flex flex-col items-center">
              <span className="text-lg font-black text-[#2D2D2D]">{profile.connections || "500+"}</span>
              <span className="text-[10px] uppercase font-bold text-[#B0A8A3]">Connections</span>
            </div>
            <div className="w-px h-8 bg-white/60" />
            <div className="flex flex-col items-center">
              <span className="text-lg font-black text-[#E8927E]">{profile.eloRating}</span>
              <span className="text-[10px] uppercase font-bold text-[#E8927E]">ELO Rating</span>
            </div>
          </div>
        </div>

        {/* AI Roast / Vibe Box */}
        {(profile.roastLine || profile.profileVibe) && (
          <div className="rounded-[24px] bg-[#2D2D2D] text-white p-6 shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#E8927E]/30 rounded-full blur-[40px] pointer-events-none" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8927E] mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A12.014 12.014 0 0010.326 2c-1.47.416-2.912 1.545-3.81 2.89A5.968 5.968 0 005.15 8.1a4.982 4.982 0 01-1.393-2.037.75.75 0 00-1.42.235 6.994 6.994 0 003.541 5.932A5.986 5.986 0 014 16.5a.75.75 0 00.327 1.43c2.31 0 4.417-1.127 5.758-2.955a8.963 8.963 0 001.354-2.85A14.928 14.928 0 0012 7c0-1.082.25-2.12.7-3.054a.75.75 0 00-1.4-.89zM10.198 12.443a5.955 5.955 0 011.802-3.193.75.75 0 00-.913-1.155A7.458 7.458 0 009.28 11.29a7.481 7.481 0 00.917 1.153z" clipRule="evenodd" /></svg>
              AI Analysis
            </h3>
            <p className="text-xl font-medium leading-snug">"{profile.roastLine || profile.profileVibe}"</p>
            {profile.firstImpression && (
              <p className="text-white/60 text-sm mt-3">💡 {profile.firstImpression}</p>
            )}
          </div>
        )}

        {/* AI Scores Grid */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Founder Energy", val: profile.founderProbability },
            { label: "Technical Depth", val: profile.technicalDepthScore },
            { label: "Corporate Grind", val: profile.corporateScore },
            { label: "Startup Hustle", val: profile.startupScore },
          ].map((score, i) => (
            score.val !== undefined && (
              <div key={i} className="bg-white/40 backdrop-blur-md rounded-[20px] p-4 border border-white/50 flex flex-col shadow-[0_4px_12px_rgba(232,146,126,0.05)]">
                <span className="text-[10px] uppercase font-bold text-[#B0A8A3]">{score.label}</span>
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-2xl font-black text-[#2D2D2D]">{score.val}</span>
                  <span className="text-sm font-bold text-[#E8927E] mb-1">%</span>
                </div>
                <div className="w-full bg-white/60 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div style={{ width: `${score.val}%` }} className="h-full bg-gradient-to-r from-[#F4A896] to-[#E8927E]" />
                </div>
              </div>
            )
          ))}
        </div>

        {/* Experience Timeline */}
        {profile.experiences && profile.experiences.length > 0 && (
          <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-[32px] p-6 shadow-[0_8px_24px_rgba(232,146,126,0.08)]">
            <h3 className="text-sm font-black text-[#2D2D2D] uppercase tracking-wider mb-5 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#E8927E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              Experience
            </h3>
            <div className="flex flex-col gap-6">
              {profile.experiences.map((exp, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center pt-1">
                    <div className="w-3 h-3 rounded-full bg-[#E8927E] shadow-[0_0_8px_rgba(232,146,126,0.5)]" />
                    {i !== profile.experiences!.length - 1 && <div className="w-px h-full bg-[#E8927E]/30 mt-1" />}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#2D2D2D]">{exp.title}</h4>
                    <p className="text-sm font-semibold text-[#E8927E]">{exp.company} <span className="text-[#B0A8A3] font-normal mx-1">•</span> <span className="text-[#B0A8A3] font-medium text-xs">{exp.employmentType}</span></p>
                    <p className="text-xs text-[#B0A8A3] font-medium mt-1">{exp.dates} <span className="mx-1">•</span> {exp.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {profile.education && profile.education.length > 0 && (
          <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-[32px] p-6 shadow-[0_8px_24px_rgba(232,146,126,0.08)]">
            <h3 className="text-sm font-black text-[#2D2D2D] uppercase tracking-wider mb-5 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#E8927E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/></svg>
              Education
            </h3>
            <div className="flex flex-col gap-5">
              {profile.education.map((edu, i) => (
                <div key={i} className="border-l-[3px] border-[#E8927E]/40 pl-4">
                  <h4 className="text-base font-bold text-[#2D2D2D]">{edu.collegeName}</h4>
                  <p className="text-sm font-medium text-[#7A7A7A] mt-0.5">{edu.degree}, {edu.field}</p>
                  <p className="text-xs text-[#B0A8A3] font-medium mt-1">{edu.years}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {profile.skills && profile.skills.length > 0 && (
          <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-[32px] p-6 shadow-[0_8px_24px_rgba(232,146,126,0.08)] mb-10">
            <h3 className="text-sm font-black text-[#2D2D2D] uppercase tracking-wider mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#E8927E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              Top Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill, i) => (
                <span key={i} className="bg-white/70 border border-white shadow-sm text-[#2D2D2D] text-xs font-bold px-3.5 py-1.5 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </motion.div>
  );
}

// LIBRARIES USED: framer-motion
