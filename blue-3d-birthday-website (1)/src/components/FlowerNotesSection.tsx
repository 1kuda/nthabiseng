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

/* A soft blur filter for the glow behind each bloom */
const FILTER_ID = "soft-glow";

/* An elegant, layered bloom drawn with SVG.
   Uses layered petals + radial gradients + soft glow so it reads as a real flower,
   not a cartoon. `open` blooms the petals outward. */
const Flower: React.FC<{
  open: boolean;
  petalA: string; // light petal edge
  petalB: string; // deep petal base
  centerA: string; // center light
  centerB: string; // center deep
  size?: number;
}> = ({ open, petalA, petalB, centerA, centerB, size = 120 }) => {
  const gradId = `petal-${centerB.replace(/[^a-z0-9]/gi, "")}`;
  const centerId = `center-${centerB.replace(/[^a-z0-9]/gi, "")}`;
  const petals = 12;
  const rings = [
    { count: 12, rx: 16, ry: 40, scale: 1, opacity: 0.9 },
    { count: 8, rx: 12, ry: 28, scale: 0.7, opacity: 0.95 },
    { count: 6, rx: 8, ry: 18, scale: 0.45, opacity: 1 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={{ overflow: "visible", filter: `drop-shadow(0 6px 14px rgba(0,0,0,0.25))` }}
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="100%" r="90%">
          <stop offset="0%" stopColor={petalA} stopOpacity="0.95" />
          <stop offset="60%" stopColor={petalB} stopOpacity="1" />
          <stop offset="100%" stopColor={petalB} stopOpacity="0.85" />
        </radialGradient>
        <radialGradient id={centerId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={centerA} />
          <stop offset="100%" stopColor={centerB} />
        </radialGradient>
        <filter id={FILTER_ID} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Outer soft glow halo */}
      <circle cx="60" cy="60" r="52" fill={petalB} opacity="0.18" filter={`url(#${FILTER_ID})`} />

      {/* Petal rings — outer, then inner, for depth */}
      {rings.map((ring, ringIdx) =>
        Array.from({ length: ring.count }).map((_, i) => {
          const angle = (360 / ring.count) * i + ringIdx * 8;
          const petalLen = 40 * ring.scale;
          const closedScale = 0.28 + ringIdx * 0.06;
          const scale = open ? 1 : closedScale;
          return (
            <ellipse
              key={`${ringIdx}-${i}`}
              cx="60"
              cy={60 - petalLen * 0.42}
              rx={ring.rx * ring.scale}
              ry={ring.ry * ring.scale}
              fill={`url(#${gradId})`}
              opacity={ring.opacity}
              transform={`rotate(${angle} 60 60)`}
              style={{
                transformOrigin: "60px 60px",
                transition: "transform 800ms ease, opacity 800ms ease",
                transform: `rotate(${angle} 60 60) scale(${scale})`,
              }}
            />
          );
        })
      )}

      {/* Center — a soft glowing disc with tiny seed dots for realism */}
      <circle cx="60" cy="60" r="16" fill={`url(#${centerId})`} />
      <circle cx="60" cy="60" r="16" fill={centerA} opacity="0.35" filter={`url(#${FILTER_ID})`} />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (360 / 8) * i;
        const r = 8;
        return (
          <circle
            key={i}
            cx={60 + r * Math.cos((angle * Math.PI) / 180)}
            cy={60 + r * Math.sin((angle * Math.PI) / 180)}
            r="1.6"
            fill={centerB}
            opacity="0.6"
          />
        );
      })}
    </svg>
  );
};

export const FlowerNotesSection: React.FC = () => {
  const [bloomed, setBloomed] = useState(false);
  const [activeNote, setActiveNote] = useState<Note | null>(null);

  const main = NOTES.find((n) => n.isMain) ?? NOTES[0];
  const others = NOTES.filter((n) => !n.isMain);

  const positions = [
    "left-0 top-0 sm:left-14 sm:-top-8",
    "right-0 top-0 sm:-right-14 sm:-top-8",
    "bottom-0 left-1/2 -translate-x-1/2 sm:bottom-0 sm:left-1/2",
  ];

  // Elegant, soft color palettes for each bloom
  const mainBloom = {
    petalA: "#fbcfe8",
    petalB: "#ec4899",
    centerA: "#fef9c3",
    centerB: "#f59e0b",
  };
  const sideBloomA = {
    petalA: "#bae6fd",
    petalB: "#38bdf8",
    centerA: "#fef3c7",
    centerB: "#f97316",
  };
  const sideBloomB = {
    petalA: "#e9d5ff",
    petalB: "#a78bfa",
    centerA: "#fef3c7",
    centerB: "#f472b6",
  };
  const sideBloomC = {
    petalA: "#fecaca",
    petalB: "#fb7185",
    centerA: "#fef9c3",
    centerB: "#f59e0b",
  };
  const sideBlooms = [sideBloomA, sideBloomB, sideBloomC];

  return (
    <section
      id="flower-notes"
      className="py-20 px-4 relative z-10 max-w-3xl mx-auto text-center scroll-mt-24"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/12 rounded-full blur-[130px] pointer-events-none" />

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
      <div className="relative mx-auto w-fit min-h-[360px] sm:min-h-[400px]">
        {bloomed ? (
          <>
            {/* Main (Bible verse) bloom — center, largest, with a warm glow */}
            <button
              onClick={() => setActiveNote(main)}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group"
              aria-label="Open main note"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-amber-300/30 blur-3xl group-hover:bg-amber-300/50 transition-colors duration-500" />
                <div className="relative animate-float-gentle">
                  <Flower open {...mainBloom} size={170} />
                </div>
                <div className="absolute inset-0 flex items-end justify-center pb-4 pointer-events-none">
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-900/80 bg-white/80 rounded-full px-2.5 py-0.5 shadow backdrop-blur-sm">
                    Ephesians 3:17
                  </span>
                </div>
              </div>
            </button>

            {/* The 3 surrounding blooms */}
            {others.map((note, i) => (
              <button
                key={note.id}
                onClick={() => setActiveNote(note)}
                className={`absolute z-10 group ${positions[i]}`}
                aria-label={`Open ${note.title}`}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-sky-300/25 blur-xl group-hover:bg-sky-300/45 transition-colors duration-500" />
                  <div className="relative animate-float-gentle" style={{ animationDelay: `${i * 0.4}s` }}>
                    <Flower open {...sideBlooms[i]} size={110} />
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
              <div className="absolute inset-0 rounded-full bg-pink-400/30 blur-3xl group-hover:bg-pink-400/50 transition-colors duration-500 animate-pulse" />
              <div className="relative animate-float-gentle">
                <Flower open {...mainBloom} size={150} />
              </div>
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
              <Flower
                open
                petalA={activeNote.isMain ? mainBloom.petalA : sideBloomA.petalA}
                petalB={activeNote.isMain ? mainBloom.petalB : sideBloomA.petalB}
                centerA={activeNote.isMain ? mainBloom.centerA : sideBloomA.centerA}
                centerB={activeNote.isMain ? mainBloom.centerB : sideBloomA.centerB}
                size={70}
              />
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
