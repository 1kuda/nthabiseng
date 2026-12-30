import React, { useState } from "react";
import {
  Heart,
  Sparkles,
  Lock,
  LockOpen,
  ChevronDown,
  Gem,
  Infinity as InfinityIcon,
  MessageCircleHeart,
} from "lucide-react";
import confetti from "canvas-confetti";
import { PROPOSAL_MESSAGE, BIRTHDAY_INFO } from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

type ProposalStage = "sealed" | "reading" | "question" | "answered";

export const GirlfriendProposalSection: React.FC = () => {
  const [stage, setStage] = useState<ProposalStage>("sealed");
  const [thinkingIndex, setThinkingIndex] = useState(0);
  const [answerText, setAnswerText] = useState("");

  // Reveal the message paragraph by paragraph
  const handleOpenMessage = () => {
    romanticAudio.playPaperRustle();
    romanticAudio.playTwinkleChime();
    setStage("reading");

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff"],
    });
  };

  const handleGoToQuestion = () => {
    romanticAudio.playTwinkleChime();
    setStage("question");
  };

  // SHE SAID YES — big celebration!
  const handleYes = (label: string) => {
    romanticAudio.playTwinkleChime();
    setAnswerText(label);
    setStage("answered");

    const colors = ["#93c5fd", "#f472b6", "#bfdbfe", "#fbcfe8", "#ffffff", "#2563eb", "#fda4af"];
    const count = 240;
    const defaults = { origin: { y: 0.6 }, colors };

    const fire = (ratio: number, opts: confetti.Options) => {
      confetti({ ...defaults, ...opts, particleCount: Math.floor(count * ratio) });
    };

    fire(0.3, { spread: 30, startVelocity: 60 });
    fire(0.25, { spread: 70 });
    fire(0.3, { spread: 110, decay: 0.91, scalar: 0.85 });
    fire(0.15, { spread: 130, startVelocity: 30, scalar: 1.25 });

    // Side cannons of hearts
    setTimeout(() => {
      confetti({
        particleCount: 90,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 90,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.7 },
        colors,
      });
    }, 350);

    // Gentle continuing heart drizzle
    const heartDrizzle = window.setInterval(() => {
      confetti({
        particleCount: 4,
        startVelocity: 8,
        spread: 120,
        gravity: 0.55,
        origin: { x: Math.random(), y: -0.1 },
        shapes: ["circle"],
        scalar: 1.4,
        colors: ["#f472b6", "#93c5fd", "#fbcfe8", "#ffffff"],
      });
    }, 320);

    window.setTimeout(() => window.clearInterval(heartDrizzle), 9000);
  };

  // Playful "let me think" nudges that eventually turn into a Yes
  const handleThinking = () => {
    romanticAudio.playCandlePuff();
    if (thinkingIndex >= PROPOSAL_MESSAGE.thinkingNudges.length - 1) {
      handleYes("Yes 💙 (you convinced me)");
      return;
    }
    setThinkingIndex((prev) => prev + 1);
  };

  return (
    <section
      id="be-my-girlfriend"
      className="py-20 px-4 relative z-10 max-w-3xl mx-auto text-center"
    >
      {/* Dreamy glow backdrop in blue & blush pink */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] bg-gradient-to-tr from-pink-500/20 via-blue-500/15 to-sky-400/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Header Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/35 text-sky-100 text-xs sm:text-sm mb-4">
        <MessageCircleHeart className="w-3.5 h-3.5 text-pink-300" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          One More Thing, Nthalala
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-3 glow-blue-text">
        The Question I&apos;ve Been Holding In 💙🌸
      </h2>

      <p className="text-sm sm:text-base text-sky-200/85 max-w-lg mx-auto mb-10 font-light leading-relaxed">
        {stage === "sealed"
          ? "I wrote this from my heart. Whenever you're ready, tap the seal and read it slowly."
          : stage === "answered"
          ? "You said yes, and nothing has ever felt more right."
          : "Take your time with every word. I mean all of it."}
      </p>

      {/* STAGE 1: SEALED HEART-LOCKED MESSAGE */}
      {stage === "sealed" && (
        <div
          onClick={handleOpenMessage}
          className="glass-blue-interactive rounded-3xl p-8 sm:p-12 cursor-pointer border-2 border-pink-300/40 relative overflow-hidden group shadow-[0_20px_55px_rgba(2,21,56,0.8)] transition-all duration-500 hover:scale-[1.02]"
        >
          <div className="absolute -top-24 -left-24 w-52 h-52 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Glowing heart lock */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-sky-300 via-blue-500 to-pink-600 p-1 shadow-[0_0_40px_rgba(244,114,182,0.55)] group-hover:shadow-[0_0_55px_rgba(244,114,182,0.85)] transition-all duration-300 group-hover:scale-110 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-slate-900/85 border border-pink-200/40 flex flex-col items-center justify-center">
                <Lock className="w-9 h-9 text-pink-200 animate-pulse" />
                <span className="text-[9px] font-bold text-sky-200 tracking-widest uppercase mt-1">
                  K &amp; N
                </span>
              </div>
            </div>

            <h3 className="mt-7 font-script text-2xl sm:text-3xl text-pink-100 font-semibold">
              {PROPOSAL_MESSAGE.introTag}
            </h3>

            <p className="text-xs sm:text-sm text-sky-200/80 mt-2 font-light max-w-sm">
              From Kuda, to the girl who has always been the only one on my mind.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-500/20 border border-pink-400/40 text-xs sm:text-sm text-pink-100 font-medium group-hover:bg-pink-500/30 transition-colors shadow-md">
              <Sparkles className="w-4 h-4 text-pink-300" />
              <span>Tap to Read What I Need to Say</span>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: READING — staggered paragraph reveal */}
      {stage === "reading" && (
        <div className="relative realistic-paper rounded-3xl p-7 sm:p-11 text-left border border-sky-200/40 shadow-[0_25px_70px_rgba(1,14,40,0.9)] animate-fadeIn">
          {/* Header strip */}
          <div className="flex items-center justify-between border-b border-sky-400/20 pb-4 mb-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-pink-300 font-medium">
              <LockOpen className="w-4 h-4 text-pink-400" />
              <span>For Nthabiseng only</span>
            </div>
            <span className="text-xs text-sky-300/80 font-mono">{BIRTHDAY_INFO.birthDate}</span>
          </div>

          {/* Paragraphs revealed one by one with staggered delay */}
          <div className="space-y-5">
            {PROPOSAL_MESSAGE.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-sky-100 leading-relaxed font-serif-romantic tracking-wide animate-fadeIn opacity-0"
                style={{ animationDelay: `${idx * 0.45}s` }}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Build up to the question */}
          <div
            className="mt-8 pt-6 border-t border-sky-400/20 text-center animate-fadeIn opacity-0"
            style={{ animationDelay: `${PROPOSAL_MESSAGE.paragraphs.length * 0.45}s` }}
          >
            <p className="font-script text-xl sm:text-2xl text-pink-200 mb-5">
              Okay... deep breath. There&apos;s one thing left to ask you.
            </p>

            <button
              onClick={handleGoToQuestion}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:to-pink-400 text-white font-semibold text-sm shadow-[0_0_28px_rgba(244,114,182,0.6)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Ask Me, Kuda 💙</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: THE QUESTION */}
      {stage === "question" && (
        <div className="glass-blue rounded-3xl p-7 sm:p-11 border-2 border-pink-300/45 shadow-[0_25px_70px_rgba(244,114,182,0.35)] relative overflow-hidden animate-soft-pop">
          <div className="absolute -top-28 -right-28 w-56 h-56 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-28 -left-28 w-56 h-56 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Floating rings decoration */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <Gem className="w-6 h-6 text-pink-300 animate-float-gentle" />
              <Sparkles className="w-5 h-5 text-sky-300 animate-pulse" />
              <Gem className="w-6 h-6 text-sky-300 animate-float-gentle" style={{ animationDelay: "0.7s" }} />
            </div>

            {/* THE QUESTION in big romantic script */}
            <p className="font-serif-romantic text-base sm:text-lg text-sky-100/90 italic leading-relaxed mb-4">
              &ldquo;Like a moth to a flame I shall be eternally mesmerized and drawn towards
              your love...&rdquo;
            </p>

            <h3 className="font-script text-3xl sm:text-5xl text-pink-100 font-bold leading-tight mb-3 glow-blue-text">
              Nthabiseng, can you be my girlfriend?
            </h3>

            <p className="text-xs sm:text-sm text-sky-200/80 mb-8 font-light">
              I have always wanted it to be you. I want it to be you right now, bro 💙
            </p>

            {/* Answer buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={() => handleYes("Yes 💙🌸")}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:via-pink-400 hover:to-blue-500 text-white font-bold text-base shadow-[0_0_32px_rgba(244,114,182,0.6)] hover:shadow-[0_0_50px_rgba(244,114,182,0.85)] transition-all duration-400 hover:scale-105 active:scale-95 cursor-pointer border border-pink-200/50"
              >
                <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform" />
                <span>Yes 💙</span>
              </button>

              <button
                onClick={() => handleYes("Yes, obviously 🌸")}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl glass-blue-interactive text-sky-100 font-bold text-base hover:text-white border border-sky-300/40 transition-all duration-400 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-pink-300" />
                <span>Yes, obviously 🌸</span>
              </button>

              <button
                onClick={handleThinking}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl glass-blue text-sky-300/80 hover:text-pink-200 text-xs font-medium border border-sky-400/25 transition-all cursor-pointer"
              >
                <span>Hmm, let me think... 🤔</span>
              </button>
            </div>

            {/* Playful nudge bubble */}
            {thinkingIndex > 0 && (
              <div className="mt-6 p-3.5 rounded-2xl bg-slate-900/70 border border-pink-400/30 text-xs text-pink-200 animate-fadeIn flex items-center justify-center gap-2">
                <MessageCircleHeart className="w-4 h-4 text-pink-300 shrink-0" />
                <span>{PROPOSAL_MESSAGE.thinkingNudges[thinkingIndex]}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STAGE 4: SHE SAID YES */}
      {stage === "answered" && (
        <div className="glass-blue rounded-3xl p-8 sm:p-12 border-2 border-pink-300/60 shadow-[0_25px_70px_rgba(244,114,182,0.45)] relative overflow-hidden animate-soft-pop">
          <div className="absolute -top-28 -left-28 w-56 h-56 bg-pink-500/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-28 -right-28 w-56 h-56 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Official badge */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 via-blue-500 to-sky-300 p-1 shadow-[0_0_45px_rgba(244,114,182,0.7)] animate-pulse-glow">
              <div className="w-full h-full rounded-full bg-slate-900/90 flex flex-col items-center justify-center border border-pink-200/40">
                <Heart className="w-9 h-9 text-pink-300 fill-pink-400" />
                <span className="text-[9px] font-bold text-sky-200 tracking-widest uppercase mt-0.5">
                  Official
                </span>
              </div>
            </div>

            <h3 className="mt-6 font-script text-3xl sm:text-4xl text-pink-100 font-bold glow-blue-text">
              {answerText || "Yes 💙🌸"}
            </h3>

            <p className="text-sm sm:text-base text-sky-100 mt-3 max-w-md leading-relaxed font-serif-romantic">
              It&apos;s official. Nthabiseng is my girlfriend, and I have never been
              this happy in my entire life.
            </p>

            {/* Our new chapter card */}
            <div className="mt-8 w-full p-5 rounded-2xl bg-slate-950/60 border border-pink-400/30 text-left">
              <div className="flex items-center gap-2 mb-3">
                <InfinityIcon className="w-4 h-4 text-pink-300" />
                <span className="text-[10px] uppercase tracking-widest text-pink-300 font-semibold">
                  Our New Chapter
                </span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-sky-100/90 font-light">
                <li className="flex items-start gap-2">
                  <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 mt-0.5 shrink-0" />
                  <span>Kuda &amp; Nthabiseng — official as of {BIRTHDAY_INFO.birthDate}, on her sweet 16th.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 mt-0.5 shrink-0" />
                  <span>Doing it the right way this time, and every time after that.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 mt-0.5 shrink-0" />
                  <span>Staying together till we see the grave — no joke, like I said.</span>
                </li>
              </ul>
            </div>

            {/* Replay the moment */}
            <button
              onClick={() => handleYes(answerText)}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-pink-500 to-blue-600 hover:from-blue-500 hover:to-pink-400 text-white font-semibold text-sm shadow-[0_0_25px_rgba(244,114,182,0.55)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Rain More Hearts 💙🌸</span>
            </button>

            <p className="text-[11px] text-sky-300/70 mt-5">
              Scroll down for one last thing, Nthalala 💙
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
