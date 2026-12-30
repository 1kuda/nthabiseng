import React, { useState } from "react";
import {
  Sparkles,
  Heart,
  RotateCw,
  Trophy,
  Smile,
  Star,
  Gem,
  Moon,
  Feather,
  Flame,
  Music,
  Compass,
  Sun,
  Laugh,
  Coffee,
  ShieldCheck,
  Rocket,
  Crown,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Reason, SIXTEEN_REASONS, resetReasons } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

interface ReasonsSectionProps {
  reasons?: Reason[];
  onRestoreReasons?: (reasons: Reason[]) => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Sparkles,
  Heart,
  Smile,
  Star,
  Gem,
  Moon,
  Feather,
  Flame,
  Music,
  Compass,
  Sun,
  Laugh,
  Coffee,
  ShieldCheck,
  Rocket,
  Crown,
};

export const ReasonsSection: React.FC<ReasonsSectionProps> = ({
  reasons = SIXTEEN_REASONS,
  onRestoreReasons,
}) => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  // Restore Kuda's original 16 reasons exactly as first written
  const handleRestoreOriginals = () => {
    const original = resetReasons();
    if (onRestoreReasons) {
      onRestoreReasons(original);
    }
    setFlippedCards({});
    romanticAudio.playTwinkleChime();
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.5 },
      colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff"],
    });
  };

  const toggleCard = (year: number) => {
    romanticAudio.playTwinkleChime();
    const next = { ...flippedCards, [year]: !flippedCards[year] };
    setFlippedCards(next);

    const flippedCount = Object.values(next).filter(Boolean).length;
    if (flippedCount === 16 && !flippedCards[year]) {
      confetti({
        particleCount: 160,
        spread: 110,
        origin: { y: 0.5 },
        colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff", "#2563eb", "#fda4af"],
      });
    }
  };

  const handleFlipAll = () => {
    const allFlipped: Record<number, boolean> = {};
    reasons.forEach((r) => (allFlipped[r.year] = true));
    setFlippedCards(allFlipped);
    romanticAudio.playTwinkleChime();
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.5 },
      colors: ["#f472b6", "#93c5fd", "#ffffff", "#fbcfe8"],
    });
  };

  const handleReset = () => {
    setFlippedCards({});
  };

  const unlockedCount = Object.values(flippedCards).filter(Boolean).length;

  return (
    <section className="py-20 px-4 relative z-10 max-w-6xl mx-auto text-center">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Header Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-4">
        <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          16 Years • 16 Reasons
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-3 glow-blue-text">
        16 Reasons Why You&apos;re Special 💙🌸
      </h2>

      <p className="text-sm sm:text-base text-sky-200/85 max-w-xl mx-auto mb-8 font-light leading-relaxed">
        One reason for every year you have blessed this world. Tap any card to flip it in 3D and reveal what my heart loves about you.
      </p>

      {/* Progress & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 max-w-2xl mx-auto glass-blue px-6 py-3 rounded-2xl mb-12 border border-sky-400/20 shadow-lg">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-pink-300" />
          <span className="text-xs sm:text-sm font-medium text-sky-100">
            Reasons Unlocked:{" "}
            <span className="text-pink-300 font-bold">
              {unlockedCount} / {reasons.length}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleFlipAll}
            className="text-xs px-3 py-1.5 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 text-pink-200 transition-colors border border-pink-400/30 cursor-pointer"
          >
            Reveal All
          </button>
          <button
            onClick={handleReset}
            className="text-xs px-3 py-1.5 rounded-xl glass-blue hover:bg-sky-500/10 text-sky-300/80 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <RotateCw className="w-3 h-3" />
            <span>Reset</span>
          </button>
          <button
            onClick={handleRestoreOriginals}
            className="text-xs px-3 py-1.5 rounded-xl bg-pink-600/30 hover:bg-pink-600/50 border border-pink-400/40 text-pink-200 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            title="Bring back the original 16 reasons"
          >
            <Sparkles className="w-3 h-3" />
            <span>Original 16</span>
          </button>
        </div>
      </div>

      {/* 16 3D Flip Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {reasons.map((item) => {
          const isFlipped = !!flippedCards[item.year];
          const Icon = iconMap[item.icon] || Heart;

          return (
            <div
              key={item.year}
              onClick={() => toggleCard(item.year)}
              className="perspective-1000 h-64 sm:h-72 cursor-pointer group"
            >
              <div
                className={`relative w-full h-full duration-700 preserve-3d transition-transform rounded-2xl ${
                  isFlipped ? "rotate-y-180" : ""
                }`}
              >
                {/* CARD FRONT */}
                <div className="absolute inset-0 w-full h-full backface-hidden glass-blue-interactive rounded-2xl p-6 flex flex-col items-center justify-between border border-sky-300/30 text-center select-none group-hover:border-pink-300/60 shadow-[0_10px_30px_rgba(2,18,50,0.6)]">
                  {/* Top Badge */}
                  <div className="w-full flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-blue-600/40 border border-sky-400/30 text-sky-200 font-bold tracking-wider">
                      Year #{item.year}
                    </span>
                    <Sparkles className="w-4 h-4 text-pink-300/70 group-hover:text-pink-300 transition-colors" />
                  </div>

                  {/* Center Icon with Blue-Pink Radial Glow */}
                  <div className="flex flex-col items-center my-auto">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-700/60 via-indigo-600/40 to-pink-500/40 border border-pink-300/40 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(244,114,182,0.3)] group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-pink-200" />
                    </div>
                    <h3 className="text-lg font-serif-romantic font-bold text-sky-100 px-2 leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  {/* Bottom Hint */}
                  <div className="w-full pt-2 border-t border-sky-400/15 flex items-center justify-center gap-1.5 text-[11px] text-sky-300/80">
                    <span>Tap to flip in 3D</span>
                    <RotateCw className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" />
                  </div>
                </div>

                {/* CARD BACK with Deep Blue & Rose Sheen */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl p-6 flex flex-col items-center justify-between text-center select-none bg-gradient-to-br from-blue-950/95 via-slate-900/95 to-pink-950/90 border-2 border-pink-300/60 shadow-[0_14px_45px_rgba(219,39,119,0.35)]">
                  {/* Tag */}
                  <div className="w-full flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-pink-200 font-semibold px-2 py-0.5 rounded-md bg-pink-500/20 border border-pink-400/30">
                      {item.sparkleTag}
                    </span>
                    <Heart className="w-4 h-4 text-pink-400 fill-pink-400/80" />
                  </div>

                  {/* Description */}
                  <div className="my-auto px-1">
                    <h4 className="text-base font-serif-romantic font-bold text-pink-200 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-sky-100 font-light leading-relaxed font-serif-romantic">
                      &ldquo;{item.description}&rdquo;
                    </p>
                  </div>

                  {/* Bottom Signature Tag */}
                  <div className="w-full pt-2 border-t border-sky-400/20 flex items-center justify-center gap-1 text-[11px] text-pink-300/80 font-script text-base">
                    <span>With all my love • Kuda</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
