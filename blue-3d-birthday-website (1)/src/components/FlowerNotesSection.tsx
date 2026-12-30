import React, { useState } from "react";
import { X, Sparkles } from "lucide-react";

interface Note {
  id: string;
  title: string;
  text: string;
  isMain?: boolean;
}

const NOTES: Note[] = [
  {
    id: "love-all",
    title: "I Love Everything About You",
    text: "Yk I love everything about you and I don't want you to change a thing about yourself, but just keep growing to become a better person for yourself, me and your parents. I really love how you take care of yourself. You literally take advice and the way you want to change for the betterment of yourself is something that is really admirable, baby.",
  },
  {
    id: "beauty",
    title: "Your Beauty",
    text: "Your beauty is something else. Your eyes draw me towards you. With the way I love braces, they would probably be my fav thing about you, but your eyes, man, your eyes. Looking at them.",
  },
  {
    id: "strength",
    title: "You Are So Strong",
    text: "You're also so strong. If some went through your life, they wouldn't be able to survive without vapes, soak and all, but there's you, queen. Remember you're not alone — you have a partner woven in the same manner, and I just want to reassure you that you will be successful. Just give your worries to God and I promise to love you along the way.",
    isMain: true,
  },
  {
    id: "here-to-stay",
    title: "I'm Here To Stay",
    text: "I also want to reassure you that we might fight and all, but I'm really here to stay, baby. I love you so much. Keep shining my queen, forever and always yours.",
  },
];

/* A single flower drawn with SVG. `open` controls whether petals are spread (blooming). */
const Flower: React.FC<{
  open: boolean;
  color: string;
  center: string;
  glow: string;
  size?: number;
}> = ({ open, color, center, glow, size = 100 }) => {
  const petals = 8;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={open ? "transition-transform duration-700" : "transition-transform duration-700"}
    >
      <defs>
        <radialGradient id={`g-${center}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={center} />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      {/* Petals */}
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        return (
          <ellipse
            key={i}
            cx="50"
            cy="26"
            rx="13"
            ry="24"
            fill={`url(#g-${center})`}
            opacity="0.95"
            transform={`rotate(${angle} 50 50)`}
            style={{
              transformOrigin: "50px 50px",
              transition: "transform 700ms ease",
              transform: open
                ? `rotate(${angle} 50 50) scale(1)`
                : `rotate(${angle} 50 50) scale(0.35) translateY(8px)`,
            }}
          />
        );
      })}
      {/* Center */}
      <circle cx="50" cy="50" r="15" fill={center} />
      <circle cx="50" cy="50" r="8" fill={glow} opacity="0.8" />
    </svg>
  );
};

export const FlowerNotesSection: React.FC = () => {
  const [bloomed, setBloomed] = useState(false);
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  // The main (Bible verse) flower sits in the center; the other 3 fan around it.
  const main = NOTES.find((n) => n.isMain) ?? NOTES[0];
  const others = NOTES.filter((n) => !n.isMain);

  const positions = [
    "left-0 top-0 sm:left-10 sm:-top-6",
    "right-0 top-0 sm:-right-10 sm:-top-6",
    "bottom-0 left-1/2 -translate-x-1/2 sm:bottom-2 sm:left-1/3",
  ];

  return (
    <section
      id="flower-notes"
      className="py-20 px-4 relative z-10 max-w-3xl mx-auto text-center scroll-mt-24"
    >
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-pink-500/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-4">
        <Sparkles className="w-3.5 h-3.5 text-pink-300" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          Words in Bloom
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-3 glow-blue-text">
        Notes For You, In Bloom 🌷💙
      </h2>
      <p className="text-sm sm:text-base text-sky-200/85 max-w-xl mx-auto mb-12 font-light leading-relaxed">
        Tap the flower below and it will open into four — one for each note I wrote for you.
      </p>

      {/* The bloom garden */}
      <div className="relative mx-auto w-fit min-h-[340px] sm:min-h-[380px]">
        {bloomed ? (
          <>
            {/* Main (Bible verse) flower — center, largest */}
            <button
              onClick={() => setActiveNote(main)}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group"
              aria-label="Open main note"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-amber-300/30 blur-2xl group-hover:bg-amber-300/50 transition-colors" />
                <Flower open color="#f9a8d4" center="#fde68a" glow="#fef3c7" size={150} />
                <div className="absolute inset-0 flex items-end justify-center pb-3 pointer-events-none">
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-900/80 bg-white/70 rounded-full px-2 py-0.5 shadow">
                    Ephesians 3:17
                  </span>
                </div>
              </div>
            </button>

            {/* The 3 surrounding flowers */}
            {others.map((note, i) => (
              <button
                key={note.id}
                onClick={() => setActiveNote(note)}
                className={`absolute z-10 group ${positions[i]}`}
                aria-label={`Open ${note.title}`}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-sky-300/25 blur-xl group-hover:bg-sky-300/45 transition-colors" />
                  <Flower
                    open
                    color="#7dd3fc"
                    center="#fbcfe8"
                    glow="#dbeafe"
                    size={100}
                  />
                  <div className="absolute inset-0 flex items-end justify-center pb-2 pointer-events-none">
                    <span className="text-[9px] sm:text-[10px] font-semibold text-slate-900/70 bg-white/70 rounded-full px-1.5 py-0.5 shadow">
                      {note.title.split(" ")[0]}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </>
        ) : (
          <button
            onClick={() => setBloomed(true)}
            className="block mx-auto group"
            aria-label="Bloom the flower"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-pink-400/30 blur-3xl group-hover:bg-pink-400/50 transition-colors animate-pulse" />
              <Flower open color="#f9a8d4" center="#fde68a" glow="#fef3c7" size={140} />
            </div>
            <p className="mt-6 text-sm text-sky-200/90 font-light animate-pulse">
              Tap the flower to bloom 🌷
            </p>
          </button>
        )}
      </div>

      {/* Note modal */}
      {activeNote && (
        <div
          onClick={() => setActiveNote(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-blue max-w-md w-full p-6 sm:p-8 rounded-3xl border border-pink-300/40 shadow-[0_0_60px_rgba(244,114,182,0.4)] text-left relative animate-float-gentle"
          >
            <button
              onClick={() => setActiveNote(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full glass-blue hover:bg-pink-500/20 text-sky-200 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-pink-300" />
            </button>

            {/* Small flower badge */}
            <div className="flex justify-center mb-4">
              <div className="relative">
                <Flower
                  open
                  color={activeNote.isMain ? "#f9a8d4" : "#7dd3fc"}
                  center={activeNote.isMain ? "#fde68a" : "#fbcfe8"}
                  glow={activeNote.isMain ? "#fef3c7" : "#dbeafe"}
                  size={64}
                />
              </div>
            </div>

            <h3 className="text-center font-serif-romantic font-bold text-xl sm:text-2xl text-sky-100 mb-3 glow-blue-text">
              {activeNote.title}
            </h3>
            <p className="text-sm sm:text-base text-sky-200/90 font-light leading-relaxed font-serif-romantic whitespace-pre-line">
              {activeNote.text}
            </p>

            {activeNote.isMain && (
              <p className="mt-4 text-center text-sm font-script text-amber-200 italic">
                “Ephesians 3:17 – Trusting in Christ lets His love take root in your
                heart and keep you grounded.”
              </p>
            )}

            <div className="mt-5 pt-4 border-t border-sky-400/20 flex items-center justify-center text-xs text-sky-300/70">
              <span className="font-script text-lg text-pink-200">
                With all my love, Kuda 💙🌸
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FlowerNotesSection;
