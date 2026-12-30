import React, { useState, useEffect } from "react";
import { Lock, Unlock, Clock, Eye } from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_INFO } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

interface SurpriseLockProps {
  isLocked: boolean;
  onUnlock: () => void;
  onToggleLock: () => void;
}

export const SurpriseLockModal: React.FC<SurpriseLockProps> = ({
  isLocked,
  onUnlock,
  onToggleLock,
}) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 12,
    minutes: 45,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
      const diff = tomorrow.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        onUnlock();
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ hours, minutes, seconds });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [onUnlock]);

  const handleManualUnlock = () => {
    romanticAudio.playTwinkleChime();
    confetti({
      particleCount: 120,
      spread: 85,
      origin: { y: 0.6 },
      colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff", "#2563eb"],
    });
    onUnlock();
  };

  if (!isLocked) {
    return (
      <button
        onClick={onToggleLock}
        className="fixed top-4 left-4 z-40 glass-blue px-3.5 py-1.5 rounded-full text-xs text-sky-100 hover:text-white border border-pink-400/30 flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer shadow-md"
        title="Toggle Surprise Lock (to send to her locked until tomorrow)"
      >
        <Lock className="w-3.5 h-3.5 text-pink-300" />
        <span className="hidden sm:inline">Surprise Lock Mode</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl">
      <div className="glass-blue max-w-md w-full p-8 rounded-3xl border-2 border-pink-300/40 shadow-[0_0_60px_rgba(244,114,182,0.4)] text-center relative overflow-hidden animate-float-gentle">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Lock Icon */}
        <div className="w-20 h-20 mx-auto mb-5 rounded-full glass-blue-interactive flex items-center justify-center border border-pink-300/40 shadow-[0_0_30px_rgba(244,114,182,0.4)]">
          <Lock className="w-9 h-9 text-pink-300 animate-pulse" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900/80 border border-pink-400/30 text-pink-200 text-xs mb-3">
          <Clock className="w-3.5 h-3.5 text-pink-300" />
          <span>Locked Until Tomorrow • {BIRTHDAY_INFO.birthDate}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif-romantic font-bold text-sky-100 mb-2 glow-blue-text">
          Shhh... A Surprise for {BIRTHDAY_INFO.herNickname}! 💙🌸
        </h2>

        <p className="text-sm text-sky-200/85 mb-6 font-light leading-relaxed">
          Kuda has prepared something deeply special for your sweet 16th birthday.
          No peeking until the clock strikes midnight!
        </p>

        {/* Countdown Box */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="glass-blue py-3 px-2 rounded-2xl border border-pink-400/20">
            <span className="block text-2xl font-bold text-sky-100">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-pink-300/80">Hours</span>
          </div>
          <div className="glass-blue py-3 px-2 rounded-2xl border border-pink-400/20">
            <span className="block text-2xl font-bold text-sky-100">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-pink-300/80">Mins</span>
          </div>
          <div className="glass-blue py-3 px-2 rounded-2xl border border-pink-400/20">
            <span className="block text-2xl font-bold text-sky-100 text-pink-300">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-pink-300/80">Secs</span>
          </div>
        </div>

        {/* Unlock Button */}
        <button
          onClick={handleManualUnlock}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:to-pink-400 text-white font-semibold text-sm shadow-[0_0_25px_rgba(244,114,182,0.6)] flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
        >
          <Unlock className="w-4 h-4" />
          <span>Tap to Unlock Birthday Surprise ✨</span>
        </button>

        <p className="text-[11px] text-sky-300/70 mt-3 flex items-center justify-center gap-1">
          <Eye className="w-3 h-3" />
          <span>Kuda preview: Tap above anytime to open the website</span>
        </p>
      </div>
    </div>
  );
};
