import React, { useState, useEffect } from "react";
import { Sparkles, Heart, ChevronDown, Gift } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_INFO } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

interface HeroSectionProps {
  onOpenSurprise: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSurprise }) => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "To my sweet Nthalala 💙🌸",
    "To the most beautiful girl in the world...",
    "16 years of pure sweetness, laughter & magic ✨",
    "My peace, my favorite smile, and my whole heart 💫",
    "Every ordinary day turns into poetry with you 🌟",
  ];

  // Typewriter effect
  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    const typingSpeed = isDeleting ? 38 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentPhrase.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        setDisplayedText(currentPhrase.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentPhraseIndex, phrases]);

  const handleHeroButtonClick = () => {
    romanticAudio.playTwinkleChime();

    // Blue, soft pink, and silver sparkle confetti explosion
    confetti({
      particleCount: 140,
      spread: 95,
      origin: { y: 0.6 },
      colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff", "#3b82f6", "#fda4af"],
    });

    onOpenSurprise();
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16 overflow-hidden">
      {/* Realistic Floating Balloons in Blue & Soft Blush Pink */}
      <div className="absolute top-16 left-[8%] animate-float-slow pointer-events-none opacity-85 hidden md:block">
        <div className="relative">
          <div className="w-16 h-20 bg-gradient-to-b from-sky-200 via-blue-400 to-blue-600 rounded-full shadow-[0_0_30px_rgba(147,197,253,0.6)] transform -rotate-12" />
          <div className="w-0.5 h-16 bg-sky-300/40 mx-auto -mt-1" />
        </div>
      </div>

      <div className="absolute top-28 right-[10%] animate-float-gentle pointer-events-none opacity-85 hidden md:block">
        <div className="relative">
          <div className="w-14 h-18 bg-gradient-to-b from-pink-200 via-pink-400 to-rose-500 rounded-full shadow-[0_0_30px_rgba(244,114,182,0.6)] transform rotate-12" />
          <div className="w-0.5 h-14 bg-pink-300/40 mx-auto -mt-1" />
        </div>
      </div>

      {/* Realistic Radial Glow in Blue & Blush Pink */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] bg-gradient-to-tr from-blue-600/20 via-sky-400/15 to-pink-400/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="max-w-3xl mx-auto z-10 flex flex-col items-center">
        {/* Date & Chapter Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-blue border border-pink-300/30 text-sky-100 text-xs sm:text-sm mb-6 animate-pulse-glow shadow-[0_0_25px_rgba(244,114,182,0.3)]">
          <Sparkles className="w-4 h-4 text-pink-300 animate-spin" style={{ animationDuration: "6s" }} />
          <span className="font-semibold tracking-wider uppercase text-[11px] sm:text-xs text-sky-100">
            December 31 • Chapter 16 of {BIRTHDAY_INFO.herName}
          </span>
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
        </div>

        {/* Big Animated Heading with Blue & Blush Pink Gradient */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-romantic font-extrabold text-sky-100 tracking-tight leading-tight mb-4 glow-blue-intense">
          Happy 16th Birthday,{" "}
          <span className="block mt-1.5 bg-gradient-to-r from-sky-200 via-pink-300 to-blue-300 bg-clip-text text-transparent font-script text-5xl sm:text-7xl md:text-8xl py-1">
            {BIRTHDAY_INFO.herName}!
          </span>
        </h1>

        {/* Subtitle with Typewriter Effect */}
        <div className="h-14 sm:h-12 flex items-center justify-center mb-7">
          <p className="text-lg sm:text-2xl font-light text-sky-100 tracking-wide font-serif-romantic flex items-center">
            <span>{displayedText}</span>
            <span className="inline-block w-0.5 h-5 bg-pink-300 ml-1 animate-pulse" />
          </p>
        </div>

        {/* Romantic Subtext */}
        <p className="text-sm sm:text-base text-sky-200/85 max-w-lg mb-10 leading-relaxed font-light">
          A digital world crafted in twilight blues, soft blush pink, and silver stardust, made with all the love in my heart for your sweet sixteen.
        </p>

        {/* Glowing "Tap to Open Your Surprise" Button */}
        <button
          onClick={handleHeroButtonClick}
          className="group relative inline-flex items-center gap-3 px-8 py-4 sm:px-10 sm:py-4.5 rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-pink-600 hover:from-blue-500 hover:via-sky-400 hover:to-pink-500 text-white font-semibold text-base sm:text-lg shadow-[0_0_35px_rgba(244,114,182,0.5)] hover:shadow-[0_0_55px_rgba(244,114,182,0.7)] transition-all duration-500 hover:scale-105 active:scale-95 cursor-pointer border border-sky-200/50"
        >
          <Gift className="w-5 h-5 text-sky-100 group-hover:rotate-12 transition-transform duration-300" />
          <span className="tracking-wide">Tap to Open Your Surprise ✨</span>
          <Sparkles className="w-5 h-5 text-pink-200 animate-spin" style={{ animationDuration: "4s" }} />

          {/* Shimmer Effect */}
          <span className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
            <span className="absolute -inset-full bg-gradient-to-r from-transparent via-white/25 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
          </span>
        </button>

        {/* Small Scroll Indicator */}
        <div className="mt-16 flex flex-col items-center text-sky-300/70 animate-bounce">
          <span className="text-[11px] uppercase tracking-widest mb-1 font-medium">
            Scroll to explore your dream world
          </span>
          <ChevronDown className="w-4 h-4 text-pink-300" />
        </div>
      </div>
    </section>
  );
};
