import React from "react";
import { Sparkles, Calendar, Heart, Star, Clock } from "lucide-react";
import { BIRTHDAY_INFO } from "../data/birthdayData";

export const AgeSection: React.FC = () => {
  const milestones = [
    { label: "Years of Pure Grace", value: "16", icon: Heart, accent: "text-pink-300" },
    { label: "Months of Sunshine", value: "192", icon: Calendar, accent: "text-sky-300" },
    { label: "Days You Blessed the Earth", value: "5,844", icon: Star, accent: "text-pink-300" },
    { label: "Hours of Making Life Sweeter", value: "140,256", icon: Clock, accent: "text-sky-300" },
  ];

  return (
    <section id="age-section" className="py-20 px-4 relative z-10 max-w-5xl mx-auto text-center">
      {/* Realistic Glow Backdrop with Blue & Soft Pink blend */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-[28rem] sm:h-[28rem] bg-gradient-to-br from-blue-500/20 to-pink-500/15 rounded-full blur-[110px] pointer-events-none" />

      {/* Chapter Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-4">
        <Sparkles className="w-3.5 h-3.5 text-pink-300" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          Chapter 16 • The Year of {BIRTHDAY_INFO.herNickname}
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-4 glow-blue-text">
        Officially Sweet Sixteen 🌸
      </h2>

      <p className="text-sm sm:text-base text-sky-200/85 max-w-xl mx-auto mb-10 font-light leading-relaxed">
        Sixteen years of grace, kindness, that unforgettable laugh, and lighting up every room you step into.
        Here is to your sweetest chapter yet!
      </p>

      {/* Giant 3D Shiny Bubble "16" with Realistic Depth */}
      <div className="relative my-8 flex items-center justify-center">
        {/* Dual-tone glowing orbit rings */}
        <div
          className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border-2 border-dashed border-sky-400/35 animate-spin"
          style={{ animationDuration: "25s" }}
        />
        <div
          className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-pink-400/25 animate-spin"
          style={{ animationDuration: "35s", animationDirection: "reverse" }}
        />
        <div className="absolute w-44 h-44 sm:w-60 sm:h-60 rounded-full border border-sky-200/20 animate-pulse" />

        <div className="relative z-10 select-none animate-float-gentle">
          <span className="text-8xl sm:text-[14rem] font-extrabold tracking-tight bubble-3d-number block font-serif-romantic leading-none">
            16
          </span>
          <span className="absolute -bottom-2 sm:-bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full glass-blue border border-pink-300/40 text-xs sm:text-sm text-sky-100 font-medium whitespace-nowrap shadow-xl flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
            <span>Born to Shine • {BIRTHDAY_INFO.birthDate}</span>
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
          </span>
        </div>
      </div>

      {/* Milestone Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
        {milestones.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="glass-blue-interactive p-5 rounded-2xl flex flex-col items-center justify-center text-center group"
            >
              <div className="w-11 h-11 rounded-full bg-slate-900/80 border border-sky-400/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md">
                <Icon className={`w-5 h-5 ${item.accent}`} />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-sky-100 font-serif-romantic tracking-tight">
                {item.value}
              </span>
              <span className="text-[11px] sm:text-xs text-sky-200/80 font-medium mt-1">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Quote Banner with Rose Gold Accent */}
      <div className="mt-12 glass-blue p-6 sm:p-7 rounded-3xl border border-pink-300/25 max-w-2xl mx-auto shadow-xl">
        <p className="font-script text-xl sm:text-2xl text-sky-100 leading-relaxed">
          &ldquo;You don&apos;t just get older, Nthalala. You grow more breathtaking, more gentle, and more irreplaceable every single second.&rdquo;
        </p>
        <span className="block text-xs uppercase tracking-widest text-pink-300/80 mt-2 font-medium">
          — With all my love, Kuda 💙🌸
        </span>
      </div>
    </section>
  );
};
