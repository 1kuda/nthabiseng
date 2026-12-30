import React, { useState } from "react";
import { Sparkles, Heart, Send, CheckCircle2, RotateCcw, Flame, Wind } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_INFO } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

export const WishCakeSection: React.FC = () => {
  // 16 candles state
  const [candlesLit, setCandlesLit] = useState<boolean[]>(new Array(16).fill(true));
  const [hasBlownOut, setHasBlownOut] = useState(false);
  const [recentlyBlownIndices, setRecentlyBlownIndices] = useState<number[]>([]);

  // Wish input state
  const [wishText, setWishText] = useState("");
  const [savedWishes, setSavedWishes] = useState<string[]>([]);
  const [isWishing, setIsWishing] = useState(false);

  // Extinguish individual candle with realistic smoke puff
  const handleCandleTap = (index: number) => {
    if (!candlesLit[index]) return;

    romanticAudio.playCandlePuff();
    const next = [...candlesLit];
    next[index] = false;
    setCandlesLit(next);

    setRecentlyBlownIndices((prev) => [...prev, index]);
    setTimeout(() => {
      setRecentlyBlownIndices((prev) => prev.filter((i) => i !== index));
    }, 1400);

    if (next.every((lit) => !lit)) {
      triggerCelebration();
    }
  };

  // Blow out all candles at once
  const handleBlowAll = () => {
    romanticAudio.playCandlePuff();
    setCandlesLit(new Array(16).fill(false));
    setRecentlyBlownIndices(Array.from({ length: 16 }, (_, i) => i));
    setTimeout(() => setRecentlyBlownIndices([]), 1400);
    triggerCelebration();
  };

  const triggerCelebration = () => {
    setHasBlownOut(true);
    romanticAudio.playTwinkleChime();

    // Blue, soft pink, and silver heart confetti rain
    confetti({
      particleCount: 180,
      spread: 120,
      origin: { y: 0.6 },
      colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff", "#3b82f6", "#fda4af"],
    });
  };

  const handleRelight = () => {
    setCandlesLit(new Array(16).fill(true));
    setHasBlownOut(false);
    setRecentlyBlownIndices([]);
  };

  // Submit wish
  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText.trim()) return;

    setIsWishing(true);
    romanticAudio.playTwinkleChime();

    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.7 },
      colors: ["#f472b6", "#93c5fd", "#bfdbfe", "#fbcfe8", "#ffffff"],
    });

    setTimeout(() => {
      setSavedWishes((prev) => [wishText.trim(), ...prev]);
      setWishText("");
      setIsWishing(false);
    }, 600);
  };

  const litCount = candlesLit.filter(Boolean).length;

  return (
    <section className="py-20 px-4 relative z-10 max-w-5xl mx-auto text-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-blue-500/15 via-pink-500/15 to-sky-400/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-4">
        <Sparkles className="w-3.5 h-3.5 text-pink-300" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          Sweet 16 Cake &amp; Wishes
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-3 glow-blue-text">
        Blow Out Your 16 Candles 🎂✨
      </h2>

      <p className="text-sm sm:text-base text-sky-200/85 max-w-xl mx-auto mb-10 font-light leading-relaxed">
        {hasBlownOut
          ? "✨ Your candles are blown out! Make your sweetest wish, Nthalala! ✨"
          : "Tap each candle or press the button below to blow them out, make a wish, and watch the blue & pink hearts burst!"}
      </p>

      {/* Realistic 3D Blue & Soft Blush Pink Birthday Cake Card */}
      <div className="glass-blue max-w-2xl mx-auto p-8 sm:p-12 rounded-3xl border-2 border-sky-300/40 shadow-[0_20px_60px_rgba(2,18,50,0.85)] relative overflow-hidden mb-16">
        {/* Wish Banner Popup when blown out */}
        {hasBlownOut && (
          <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-blue-600/40 via-pink-500/40 to-blue-600/40 border border-pink-300/60 shadow-[0_0_30px_rgba(244,114,182,0.5)] animate-bounce">
            <h3 className="text-xl sm:text-2xl font-serif-romantic font-bold text-sky-100 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-300" />
              <span>Make a wish, Nthalala! 💙🌸</span>
              <Sparkles className="w-5 h-5 text-pink-300" />
            </h3>
            <p className="text-xs sm:text-sm text-pink-100 mt-1 font-medium">
              May every dream in your heart come true in chapter 16.
            </p>
          </div>
        )}

        {/* 16 Realistic Candles Array */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 mb-2 px-2 flex-wrap relative z-10">
          {candlesLit.map((isLit, idx) => {
            const isSmokin = recentlyBlownIndices.includes(idx);
            // Alternate candle body color: sky blue, blush pink, baby blue, rose gold
            const candleGrad =
              idx % 4 === 0
                ? "from-pink-200 via-pink-400 to-rose-600"
                : idx % 4 === 1
                ? "from-sky-200 via-sky-400 to-blue-600"
                : idx % 4 === 2
                ? "from-pink-100 via-rose-300 to-pink-500"
                : "from-sky-100 via-blue-300 to-indigo-600";

            return (
              <div
                key={idx}
                onClick={() => handleCandleTap(idx)}
                className="flex flex-col items-center cursor-pointer group"
                title={`Candle #${idx + 1} - Tap to blow out`}
              >
                {/* Flame or Realistic Smoke */}
                <div className="h-8 sm:h-10 flex items-center justify-center relative">
                  {isLit ? (
                    <div className="animate-candle-realistic relative flex items-center justify-center">
                      {/* Outer rosy-blue flame glow */}
                      <div className="w-4 h-6 rounded-full bg-gradient-to-t from-pink-400 via-amber-200 to-white opacity-90" />
                      {/* Inner warm candle core */}
                      <div className="absolute w-2 h-3.5 rounded-full bg-gradient-to-t from-amber-400 to-white" />
                      {/* Blue flame base */}
                      <div className="absolute bottom-0 w-1.5 h-1.5 rounded-full bg-sky-400/80" />
                    </div>
                  ) : isSmokin ? (
                    /* Smoke curl on blow out */
                    <div className="animate-smoke flex flex-col items-center">
                      <div className="w-1.5 h-4 bg-slate-300/70 rounded-full blur-[1px]" />
                      <div className="w-2.5 h-2.5 bg-slate-400/50 rounded-full blur-[2px] -mt-1" />
                    </div>
                  ) : (
                    /* Extinguished dark wick */
                    <div className="w-1 h-2.5 bg-slate-600 rounded-full" />
                  )}
                </div>

                {/* Candle Wick */}
                <div className="w-0.5 h-1.5 bg-slate-800 -mb-0.5" />

                {/* Candle Wax Body with Specular Highlight */}
                <div
                  className={`w-2.5 sm:w-3.5 h-11 sm:h-13 rounded-t-sm bg-gradient-to-b ${candleGrad} border border-white/40 shadow-md relative overflow-hidden`}
                >
                  {/* Subtle glossy sheen line */}
                  <div className="absolute inset-y-0 left-0.5 w-0.5 bg-white/60 rounded-full" />
                </div>
              </div>
            );
          })}
        </div>

        {/* 3-Tier Realistic 3D Blue & Blush Pink Cake Layers */}
        <div className="flex flex-col items-center mt-1 select-none relative">
          {/* Top Tier with Strawberry Blush & Blue Cream */}
          <div className="relative w-48 sm:w-60 h-13 sm:h-15 rounded-2xl bg-gradient-to-b from-pink-200 via-sky-300 to-blue-600 border border-white/40 shadow-inner flex items-center justify-center">
            {/* White & Pink Frosting Drips */}
            <div className="absolute -top-1.5 inset-x-2 h-3.5 bg-gradient-to-b from-white via-pink-100 to-pink-200 rounded-full shadow-md flex items-center justify-around px-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
            </div>
            <span className="text-xs sm:text-sm font-script text-white font-bold tracking-wider drop-shadow-md">
              Sweet Sixteen ✨
            </span>
          </div>

          {/* Middle Tier with Royal Navy & Rose Ribbons */}
          <div className="relative w-68 sm:w-84 h-15 sm:h-17 -mt-2 rounded-2xl bg-gradient-to-b from-blue-500 via-blue-700 to-indigo-900 border border-pink-300/40 shadow-lg flex items-center justify-center">
            <div className="absolute -top-1.5 inset-x-3 h-3.5 bg-gradient-to-b from-white via-sky-100 to-pink-100 rounded-full shadow-md flex items-center justify-around px-3">
              <span className="w-2 h-2 rounded-full bg-pink-300" />
              <span className="w-2 h-2 rounded-full bg-sky-300" />
              <span className="w-2 h-2 rounded-full bg-pink-300" />
            </div>
            <span className="text-sm sm:text-base font-serif-romantic text-sky-100 font-semibold tracking-wide drop-shadow flex items-center gap-1.5">
              <span>Nthabiseng</span>
              <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 inline" />
            </span>
          </div>

          {/* Bottom Tier with Deep Midnight Ocean & Gold Pearls */}
          <div className="relative w-84 sm:w-[28rem] h-17 sm:h-21 -mt-2 rounded-2xl bg-gradient-to-b from-blue-700 via-indigo-950 to-slate-950 border border-sky-400/40 shadow-2xl flex items-center justify-center">
            <div className="absolute -top-1.5 inset-x-4 h-4 bg-gradient-to-b from-white via-pink-100 to-sky-100 rounded-full shadow-md flex items-center justify-around px-4">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-pink-200 font-medium tracking-widest uppercase">
              <Sparkles className="w-4 h-4 text-pink-300" />
              <span>{BIRTHDAY_INFO.birthDate} • Forever Loved</span>
              <Sparkles className="w-4 h-4 text-pink-300" />
            </div>
          </div>

          {/* Silver Cake Platter with Table Specular Reflection */}
          <div className="w-96 sm:w-[30rem] h-4 bg-gradient-to-r from-slate-400 via-sky-200 to-slate-400 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.8)] mt-1 border border-white/60" />
        </div>

        {/* Cake Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {litCount > 0 ? (
            <button
              onClick={handleBlowAll}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:to-pink-400 text-white font-semibold text-sm shadow-[0_0_25px_rgba(244,114,182,0.6)] flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Wind className="w-4 h-4 animate-pulse" />
              <span>Blow Out All 16 Candles 💨</span>
            </button>
          ) : (
            <button
              onClick={handleRelight}
              className="px-6 py-3 rounded-2xl glass-blue border border-pink-400/40 text-pink-200 hover:text-white font-semibold text-sm flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Relight Candles</span>
            </button>
          )}

          <div className="text-xs text-sky-200/80 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-pink-300" />
            <span>{litCount} of 16 candles glowing</span>
          </div>
        </div>
      </div>

      {/* "Make a Birthday Wish" Wishing Well Box */}
      <div className="glass-blue max-w-2xl mx-auto p-8 sm:p-10 rounded-3xl border border-pink-300/30 text-left relative shadow-xl">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
          <h3 className="font-serif-romantic font-bold text-2xl text-sky-100">
            Make a Birthday Wish 🌟
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-sky-200/80 mb-6 font-light">
          Type your secret 16th birthday wish below. When you send it, your wish will float into the night sky and stay locked in our constellation forever.
        </p>

        <form onSubmit={handleSubmitWish} className="space-y-4">
          <div className="relative">
            <textarea
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="I wish for... (e.g. infinite happiness, achieving all my goals, laughing with Kuda forever)"
              rows={3}
              maxLength={280}
              className="w-full px-4 py-3 rounded-2xl bg-slate-950/70 border border-sky-400/30 text-sky-100 placeholder-sky-400/40 text-sm focus:outline-none focus:border-pink-300 focus:ring-2 focus:ring-pink-400/20 transition-all resize-none"
            />
            <span className="absolute bottom-2.5 right-3 text-[10px] text-sky-400/50">
              {wishText.length}/280
            </span>
          </div>

          <button
            type="submit"
            disabled={!wishText.trim() || isWishing}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:to-pink-400 disabled:opacity-50 text-white font-semibold text-sm shadow-[0_0_25px_rgba(244,114,182,0.5)] flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{isWishing ? "Sending to the Stars..." : "Send Wish to the Stars ✨"}</span>
          </button>
        </form>

        {/* Display Saved Wishes */}
        {savedWishes.length > 0 && (
          <div className="mt-8 pt-6 border-t border-sky-400/20">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-pink-300 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
              <span>Wishes Locked in the Stars ({savedWishes.length})</span>
            </h4>

            <div className="space-y-2.5">
              {savedWishes.map((w, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-blue-950/50 border border-pink-400/25 text-xs text-sky-100 flex items-start gap-2.5 animate-fadeIn"
                >
                  <Sparkles className="w-4 h-4 text-pink-300 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-serif-romantic text-sm leading-relaxed">&ldquo;{w}&rdquo;</p>
                    <span className="text-[10px] text-pink-300/80 block mt-1">
                      Kuda is going to do everything to make this come true for you 💙🌸
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
