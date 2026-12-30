import React, { useState } from "react";
import { Sparkles, Heart, ArrowUp, PartyPopper } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_INFO } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

export const FinalSection: React.FC = () => {
  const [celebrationCount, setCelebrationCount] = useState(0);

  const handleCelebrate = () => {
    romanticAudio.playTwinkleChime();
    setCelebrationCount((prev) => prev + 1);

    // Multi-stage confetti burst in blue, soft blush pink, and silver
    const count = 220;
    const defaults = {
      origin: { y: 0.7 },
      colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff", "#2563eb", "#fda4af"],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 28,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="pt-24 pb-16 px-4 relative z-10 max-w-4xl mx-auto text-center">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-blue-600/20 to-pink-600/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Decorative badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-6">
        <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          Always &amp; Forever
        </span>
      </div>

      {/* Big Header Text */}
      <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif-romantic font-extrabold text-sky-100 mb-6 glow-blue-intense leading-tight">
        I can&apos;t wait to celebrate you. 💙🌸
      </h2>

      <p className="text-base sm:text-xl text-sky-100 font-light max-w-xl mx-auto mb-4 leading-relaxed font-serif-romantic">
        To sixteen years of your beautiful existence, and to every single second I get to spend loving you.
      </p>

      {/* Inside joke pill */}
      <p className="text-xs sm:text-sm text-pink-200/80 max-w-md mx-auto mb-10 italic">
        &ldquo;{BIRTHDAY_INFO.insideJoke}&rdquo;
      </p>

      {/* Giant "Happy Birthday" Celebration Button */}
      <div className="flex flex-col items-center justify-center gap-4 mb-16">
        <button
          onClick={handleCelebrate}
          className="group relative inline-flex items-center gap-3.5 px-8 py-4 sm:px-12 sm:py-5 rounded-full bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:via-pink-400 hover:to-blue-500 text-white font-bold text-lg sm:text-xl shadow-[0_0_45px_rgba(244,114,182,0.6)] hover:shadow-[0_0_65px_rgba(244,114,182,0.85)] transition-all duration-500 hover:scale-105 active:scale-95 cursor-pointer border-2 border-pink-200/50"
        >
          <PartyPopper className="w-6 h-6 text-pink-200 group-hover:rotate-12 transition-transform duration-300" />
          <span>Tap to Rain Blue &amp; Pink Hearts 💙🌸</span>
          <Sparkles className="w-6 h-6 text-pink-200 animate-spin" style={{ animationDuration: "5s" }} />

          {/* Shimmer Effect */}
          <span className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
            <span className="absolute -inset-full bg-gradient-to-r from-transparent via-white/25 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
          </span>
        </button>

        {celebrationCount > 0 && (
          <span className="text-xs text-pink-300 font-medium animate-pulse">
            Celebrated {celebrationCount} time{celebrationCount > 1 ? "s" : ""}! Keep raining love! ✨
          </span>
        )}
      </div>

      {/* Romantic Closing Card */}
      <div className="glass-blue max-w-xl mx-auto p-8 rounded-3xl border border-pink-300/30 shadow-2xl mb-16 text-center">
        <span className="font-script text-3xl sm:text-4xl text-pink-100 block mb-2">
          Happy 16th Birthday, Nthalala.
        </span>
        <p className="text-xs sm:text-sm text-sky-200/85 font-light leading-relaxed">
          May your year be as sweet as your smile and as soft as your laugh.
          I am so proud to be your boyfriend, your biggest fan, and your Kuda.
        </p>
        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-pink-300 font-medium">
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
          <span>Kuda (17) &amp; Nthabiseng (16) • December 31</span>
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
        </div>
      </div>

      {/* Back to top button */}
      <div className="mb-12">
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue hover:bg-sky-500/20 text-xs text-sky-200 transition-colors border border-sky-400/20 cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to Top of Your World</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="pt-8 border-t border-sky-400/20 text-xs text-sky-300/70 space-y-2">
        <p className="font-medium text-sky-200">
          Made with all my love for {BIRTHDAY_INFO.herName} by {BIRTHDAY_INFO.myName}
        </p>
        <p className="text-[11px] text-sky-400/50">
          Designed in dreamy twilight blue, blush pink &amp; silver stardust • Inspired by Daniel Caesar • December 31
        </p>
      </footer>
    </section>
  );
};
