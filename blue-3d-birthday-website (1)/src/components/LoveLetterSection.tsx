import React, { useState } from "react";
import { Mail, Sparkles, Heart, Check, X, BookHeart } from "lucide-react";
import confetti from "canvas-confetti";
import { LOVE_LETTER, BIRTHDAY_INFO } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

export const LoveLetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    romanticAudio.playPaperRustle();
    romanticAudio.playTwinkleChime();

    if (!isOpen) {
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff", "#3b82f6"],
      });
    }

    setIsOpen(!isOpen);
  };

  return (
    <section className="py-20 px-4 relative z-10 max-w-4xl mx-auto text-center">
      {/* Realistic Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Header Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-4">
        <Mail className="w-3.5 h-3.5 text-pink-300" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          A Private Note For Nthabiseng
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-3 glow-blue-text">
        My Love Letter to You 💌
      </h2>

      <p className="text-sm sm:text-base text-sky-200/85 max-w-lg mx-auto mb-10 font-light leading-relaxed">
        {isOpen
          ? "Read every word knowing you are the most cherished girl in the world."
          : "There's a sealed envelope waiting for you. Tap the wax seal to unseal your birthday letter."}
      </p>

      {/* Realistic Envelope / Letter Interactive Display */}
      <div className="relative max-w-2xl mx-auto">
        {!isOpen ? (
          /* Realistic Sealed Envelope Graphic */
          <div
            onClick={handleOpenLetter}
            className="glass-blue-interactive rounded-3xl p-8 sm:p-12 cursor-pointer border-2 border-sky-300/40 hover:border-pink-400/50 relative overflow-hidden group shadow-[0_20px_50px_rgba(2,21,56,0.75)] transition-all duration-500 hover:scale-[1.02]"
          >
            {/* Envelope Flap Lines & Realistic 3D Triangle Crease */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-600/35 via-pink-500/10 to-transparent pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[140px] sm:border-l-[200px] border-l-transparent border-r-[140px] sm:border-r-[200px] border-r-transparent border-t-[90px] sm:border-t-[120px] border-t-sky-400/15 pointer-events-none" />

            {/* Postage Stamp on top right corner */}
            <div className="absolute top-5 right-5 w-14 h-16 rounded-md border-2 border-dashed border-pink-300/40 bg-slate-900/80 p-1.5 flex flex-col items-center justify-between text-center rotate-3 shadow-md pointer-events-none">
              <span className="text-[8px] uppercase tracking-wider text-sky-300 font-bold">Postage</span>
              <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
              <span className="text-[7px] text-pink-300/80 font-mono">16 YEARS</span>
            </div>

            {/* Realistic 3D Wax Seal Button */}
            <div className="relative z-10 flex flex-col items-center justify-center mt-4">
              <div className="w-22 h-22 sm:w-26 sm:h-26 rounded-full wax-seal p-1 shadow-[0_10px_35px_rgba(219,39,119,0.5)] group-hover:shadow-[0_10px_45px_rgba(244,114,182,0.8)] transition-all duration-300 group-hover:scale-110 flex items-center justify-center cursor-pointer">
                <div className="w-full h-full rounded-full border-2 border-pink-200/50 flex flex-col items-center justify-center shadow-inner">
                  <Heart className="w-8 h-8 text-pink-100 fill-white drop-shadow-md animate-pulse" />
                  <span className="text-[10px] font-bold text-white tracking-widest uppercase font-serif-romantic drop-shadow">
                    K &amp; N
                  </span>
                </div>
              </div>

              <div className="mt-6 text-center">
                <span className="text-xl sm:text-2xl font-serif-romantic font-semibold text-sky-100 block">
                  To: Nthabiseng (Nthalala) 💙🌸
                </span>
                <span className="text-xs sm:text-sm text-sky-200/80 mt-1 block font-light">
                  From: Kuda • Sealed with all my love
                </span>
              </div>

              <div className="mt-7 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-500/20 border border-pink-400/40 text-xs sm:text-sm text-pink-100 font-medium group-hover:bg-pink-500/30 transition-colors shadow-md">
                <Sparkles className="w-4 h-4 text-pink-300" />
                <span>Tap Wax Seal to Unseal &amp; Open</span>
              </div>
            </div>
          </div>
        ) : (
          /* Realistic Opened Parchment Letter */
          <div className="relative realistic-paper rounded-3xl p-7 sm:p-12 text-left border border-sky-200/40 shadow-[0_25px_70px_rgba(1,14,40,0.9)] transition-all duration-700 animate-fadeIn">
            {/* Top Close / Fold Button */}
            <button
              onClick={handleOpenLetter}
              className="absolute top-5 right-5 p-2 rounded-full glass-blue hover:bg-pink-500/20 text-sky-200 transition-colors cursor-pointer"
              title="Fold Envelope"
            >
              <X className="w-5 h-5 text-pink-300" />
            </button>

            {/* Letter Header Stamp */}
            <div className="flex items-center justify-between border-b border-sky-400/20 pb-4 mb-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-pink-300 font-medium">
                <BookHeart className="w-4 h-4 text-pink-400" />
                <span>Special 16th Birthday Edition</span>
              </div>
              <span className="text-xs text-sky-300/80 font-mono">{BIRTHDAY_INFO.birthDate}</span>
            </div>

            {/* Salutation */}
            <h3 className="font-script text-3xl sm:text-4xl text-pink-200 mb-6 font-semibold">
              {LOVE_LETTER.salutation}
            </h3>

            {/* Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-sky-100 leading-relaxed font-light font-serif-romantic">
              {LOVE_LETTER.paragraphs.map((p, idx) => (
                <p key={idx} className="tracking-wide">
                  {p}
                </p>
              ))}
            </div>

            {/* Sign Off */}
            <div className="mt-8 pt-6 border-t border-sky-400/20 text-right">
              {LOVE_LETTER.signOff && (
                <span className="block text-sm text-pink-300/90 font-light italic">
                  {LOVE_LETTER.signOff}
                </span>
              )}
              <span className="font-script text-3xl sm:text-4xl text-sky-100 font-bold block mt-1">
                {LOVE_LETTER.signature}
              </span>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-sky-300/70 border-t border-sky-400/10">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-pink-400" />
                <span>Read with all my heart</span>
              </span>
              <button
                onClick={handleOpenLetter}
                className="text-pink-300 hover:text-white underline font-medium cursor-pointer"
              >
                Close &amp; Reseal Letter
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
