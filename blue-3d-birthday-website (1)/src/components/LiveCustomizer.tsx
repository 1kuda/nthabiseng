import React, { useState } from "react";
import { Sliders, Sparkles, Heart, Check, RotateCcw, X, Edit3, PlusCircle } from "lucide-react";
import confetti from "canvas-confetti";
import {
  Reason,
  getSavedReasons,
  saveReasons,
  resetReasons,
} from "../data/birthdayData";
import { romanticAudio } from "./RomanticAudioPlayer";

interface LiveCustomizerProps {
  onUpdateReasons: (reasons: Reason[]) => void;
}

export const LiveCustomizer: React.FC<LiveCustomizerProps> = ({
  onUpdateReasons,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"reasons" | "quickAdd">("reasons");

  const [reasons, setReasons] = useState<Reason[]>(() => getSavedReasons());

  const [editingReasonIndex, setEditingReasonIndex] = useState<number | null>(null);

  const [savedFeedback, setSavedFeedback] = useState(false);

  // Quick prompt suggestions that Kuda can click to adopt
  const quickSuggestions = [
    {
      title: "Your Cute Voice Notes",
      desc: "The way you ramble in your audio messages and giggle halfway through. I replay them whenever I miss you.",
      tag: "Saved on my phone",
    },
    {
      title: "When You Scrunch Your Nose",
      desc: "That little nose scrunch when you smile really hard or try to act unimpressed. It's the most adorable thing on earth.",
      tag: "Cutest Habit",
    },
    {
      title: "Our Late Night Talks",
      desc: "Talking about everything from our deepest secrets to random midnight thoughts until one of us falls asleep on the phone.",
      tag: "Midnight Magic",
    },
    {
      title: "How You Support My Dreams",
      desc: "Whenever I talk to you about my goals, you listen with genuine excitement and remind me I can do anything.",
      tag: "My Biggest Supporter",
    },
    {
      title: "Your Soft Warm Hugs",
      desc: "Wrapping my arms around you and burying my face in your shoulder. The entire world stops spinning in that moment.",
      tag: "Safest Place",
    },
    {
      title: "Your Music Taste",
      desc: "Vibing to Daniel Caesar, R&B melodies, and slow songs together with our earphones shared.",
      tag: "Soulmate Vibe",
    },
  ];

  const handleSaveReasons = (newReasons: Reason[]) => {
    setReasons(newReasons);
    saveReasons(newReasons);
    onUpdateReasons(newReasons);
    showFeedback();
  };

  // Bring back Kuda's original 16 reasons exactly as first written
  const handleRestoreOriginalReasons = () => {
    const original = resetReasons();
    setReasons(original);
    onUpdateReasons(original);
    showFeedback();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.5 },
      colors: ["#93c5fd", "#f472b6", "#ffffff", "#fbcfe8"],
    });
  };

  const showFeedback = () => {
    setSavedFeedback(true);
    romanticAudio.playTwinkleChime();
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handleApplySuggestion = (sug: typeof quickSuggestions[0], targetYear: number) => {
    const updated = reasons.map((r) =>
      r.year === targetYear
        ? { ...r, title: sug.title, description: sug.desc, sparkleTag: sug.tag }
        : r
    );
    handleSaveReasons(updated);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.5 },
      colors: ["#f472b6", "#93c5fd", "#ffffff"],
    });
  };

  const handleResetDefaults = () => {
    handleRestoreOriginalReasons();
  };

  return (
    <>
      {/* Floating Trigger Pill on bottom-left */}
      <div className="fixed bottom-5 left-4 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="glass-blue-interactive px-4 py-2.5 rounded-full text-xs font-semibold text-sky-100 hover:text-white border border-pink-400/40 hover:border-pink-300 shadow-[0_0_25px_rgba(244,114,182,0.35)] flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          title="Tailor what you like about Nthabiseng"
        >
          <Sliders className="w-4 h-4 text-pink-300 animate-pulse" />
          <span className="hidden sm:inline">Tailor Website • What I Like About Her</span>
          <span className="sm:hidden">Tailor Site 💙🌸</span>
          <Sparkles className="w-3.5 h-3.5 text-sky-300" />
        </button>
      </div>

      {/* Slide-Over Customizer Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-xl animate-fadeIn">
          <div className="glass-blue max-w-2xl w-full max-h-[90vh] flex flex-col rounded-3xl border-2 border-pink-300/40 shadow-[0_20px_70px_rgba(244,114,182,0.3)] overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-sky-400/20 flex items-center justify-between bg-slate-900/60">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-pink-500 flex items-center justify-center shadow-md">
                  <Heart className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <h3 className="font-serif-romantic font-bold text-lg sm:text-xl text-sky-100 flex items-center gap-1.5">
                    <span>Tailor Website for Nthabiseng</span>
                    <span className="text-xs font-sans font-medium px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30">
                      Kuda Editor
                    </span>
                  </h3>
                  <p className="text-xs text-sky-300/80">
                    Customize what you love about her anytime.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full glass-blue hover:bg-sky-500/20 text-sky-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Saved Notification Banner */}
            {savedFeedback && (
              <div className="bg-emerald-600/30 border-b border-emerald-400/40 px-4 py-2 text-xs text-emerald-200 flex items-center justify-center gap-2 animate-fadeIn">
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Changes saved! Your website is updated immediately ✨</span>
              </div>
            )}

            {/* Tabs */}
            <div className="flex border-b border-sky-400/20 bg-slate-950/40 px-4 text-xs font-medium">
              <button
                onClick={() => setActiveTab("reasons")}
                className={`py-3 px-4 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                  activeTab === "reasons"
                    ? "border-pink-400 text-pink-200 font-bold"
                    : "border-transparent text-sky-300/70 hover:text-sky-200"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                <span>16 Reasons ({reasons.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("quickAdd")}
                className={`py-3 px-4 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                  activeTab === "quickAdd"
                    ? "border-pink-400 text-pink-200 font-bold"
                    : "border-transparent text-sky-300/70 hover:text-sky-200"
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5 text-emerald-300" />
                <span>Romantic Ideas</span>
              </button>
            </div>

            {/* Tab Contents - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {/* TAB 1: 16 REASONS EDITOR */}
              {activeTab === "reasons" && (
                <div className="space-y-3">
                  {/* Restore original 16 reasons banner */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/70 to-pink-950/50 border border-pink-400/40 text-left">
                    <h4 className="text-sm font-bold text-sky-100 flex items-center gap-2">
                      <RotateCcw className="w-4 h-4 text-pink-300" />
                      <span>Bring Back My Original 16 Reasons</span>
                    </h4>
                    <p className="text-[11px] text-sky-200/80 mt-1 leading-relaxed">
                      This instantly restores all 16 cards to the exact original list — her smile,
                      her laugh, her kindness, the nickname, and everything you first wrote.
                    </p>
                    <button
                      onClick={handleRestoreOriginalReasons}
                      className="mt-3 px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold shadow-md cursor-pointer transition-colors"
                    >
                      Restore Original 16 Reasons ✨
                    </button>
                  </div>

                  <p className="text-xs text-sky-200/80 mb-2">
                    Tap any reason below to edit its title and what you wrote about her:
                  </p>

                  {reasons.map((r, idx) => (
                    <div
                      key={r.year}
                      className="p-3.5 rounded-2xl bg-slate-900/80 border border-sky-400/25 hover:border-pink-400/40 transition-all text-left"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-bold text-pink-300 px-2 py-0.5 rounded-md bg-pink-500/20 border border-pink-400/30">
                          Reason #{r.year}
                        </span>
                        <button
                          onClick={() =>
                            setEditingReasonIndex(editingReasonIndex === idx ? null : idx)
                          }
                          className="text-[11px] text-sky-300 hover:text-white flex items-center gap-1"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>{editingReasonIndex === idx ? "Done" : "Edit"}</span>
                        </button>
                      </div>

                      {editingReasonIndex === idx ? (
                        <div className="space-y-2 mt-2 pt-2 border-t border-sky-400/20">
                          <div>
                            <label className="text-[10px] uppercase text-sky-300 font-semibold block mb-0.5">
                              Title
                            </label>
                            <input
                              type="text"
                              value={r.title}
                              onChange={(e) => {
                                const val = e.target.value;
                                setReasons((prev) =>
                                  prev.map((item, i) => (i === idx ? { ...item, title: val } : item))
                                );
                              }}
                              className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-sky-400/40 text-xs text-sky-100"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] uppercase text-sky-300 font-semibold block mb-0.5">
                              Tag
                            </label>
                            <input
                              type="text"
                              value={r.sparkleTag}
                              onChange={(e) => {
                                const val = e.target.value;
                                setReasons((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, sparkleTag: val } : item
                                  )
                                );
                              }}
                              className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-sky-400/40 text-xs text-sky-100"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] uppercase text-sky-300 font-semibold block mb-0.5">
                              What You Love About Her
                            </label>
                            <textarea
                              rows={2}
                              value={r.description}
                              onChange={(e) => {
                                const val = e.target.value;
                                setReasons((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, description: val } : item
                                  )
                                );
                              }}
                              className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-sky-400/40 text-xs text-sky-100"
                            />
                          </div>

                          <button
                            onClick={() => {
                              handleSaveReasons(reasons);
                              setEditingReasonIndex(null);
                            }}
                            className="px-4 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-semibold shadow-sm cursor-pointer"
                          >
                            Save Reason #{r.year}
                          </button>
                        </div>
                      ) : (
                        <div>
                          <h4 className="text-sm font-semibold text-sky-100">{r.title}</h4>
                          <p className="text-xs text-sky-200/75 mt-0.5 line-clamp-2">
                            {r.description}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 3: QUICK SUGGESTIONS */}
              {activeTab === "quickAdd" && (
                <div className="space-y-3 text-left">
                  <p className="text-xs text-sky-200/80 mb-2">
                    Tap &ldquo;Apply to Reason&rdquo; on any sweet topic below to tailor it instantly:
                  </p>

                  {quickSuggestions.map((sug, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-900/80 border border-pink-400/25 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-pink-300">{sug.title}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-blue-900/50 text-sky-200 border border-sky-400/30">
                          {sug.tag}
                        </span>
                      </div>
                      <p className="text-xs text-sky-200/80 font-light">&ldquo;{sug.desc}&rdquo;</p>
                      <div className="pt-2 flex items-center gap-2">
                        <span className="text-[10px] text-sky-300">Replace into:</span>
                        <select
                          onChange={(e) => {
                            const year = Number(e.target.value);
                            handleApplySuggestion(sug, year);
                          }}
                          defaultValue=""
                          className="bg-slate-950 border border-sky-400/30 text-sky-100 text-[11px] rounded-lg px-2 py-1"
                        >
                          <option value="" disabled>
                            Select Card # (1-16)
                          </option>
                          {reasons.map((r) => (
                            <option key={r.year} value={r.year}>
                              Reason #{r.year} - {r.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-sky-400/20 bg-slate-950/60 flex items-center justify-between">
              <button
                onClick={handleResetDefaults}
                className="text-[11px] text-sky-400/70 hover:text-pink-200 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Restore Original 16 Reasons</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-pink-500 hover:from-blue-500 hover:to-pink-400 text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Done Customizing ✨
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
