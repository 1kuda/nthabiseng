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

/* A realistic 3D paper-rose built from layered SVG petals.
   Each petal has a linear shading gradient (light highlight → deep shadow)
   plus a sheen highlight, layered petals create depth, and a soft drop
   shadow grounds the bloom so it reads as 3D — like the paper roses photo. */
const Rose: React.FC<{
  open: boolean;
  light: string;
  mid: string;
  deep: string;
  center: string;
  size?: number;
}> = ({ open, light, mid, deep, center, size = 140 }) => {
  const uid = deep.replace(/[^a-z0-9]/gi, "");
  const shadeId = `shade-${uid}`;
  const sheenId = `sheen-${uid}`;
  const coreId = `core-${uid}`;

  // Petal path — a rounded rose petal pointing up from the center (60,60)
  const petal = "M60,60 C46,56 40,42 42,28 C44,18 52,10 60,12 C68,10 76,18 78,28 C80,42 74,56 60,60 Z";

  // Layered petal sets: outer (large, open), mid, inner (tight)
  const layers = [
    { count: 7, rx: 1, scale: 1, color: light, opacity: 0.95 },
    { count: 6, rx: 1, scale: 0.78, color: mid, opacity: 1 },
    { count: 5, rx: 1, scale: 0.55, color: deep, opacity: 1 },
  ];

  const budScale = 0.3;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={{ overflow: "visible", filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.35))" }}
    >
      <defs>
        {/* Petal shading: bright highlight at the top-left, deep shadow toward base/edge */}
        <linearGradient id={shadeId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="55%" stopColor={mid} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
        {/* Sheen highlight on each petal */}
        <linearGradient id={sheenId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        {/* Core spiral center */}
        <radialGradient id={coreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={center} />
          <stop offset="100%" stopColor={deep} />
        </radialGradient>
      </defs>

      {/* Soft grounding shadow under the whole bloom */}
      <ellipse cx="60" cy="70" rx="30" ry="8" fill="rgba(0,0,0,0.28)" opacity="0.5" />

      {/* Petal layers */}
      {layers.map((layer, li) =>
        Array.from({ length: layer.count }).map((_, i) => {
          const angle = (360 / layer.count) * i + li * 10;
          const scale = open ? layer.scale : layer.scale * budScale;
          return (
            <g key={`${li}-${i}`}>
              <path
                d={petal}
                fill={`url(#${shadeId})`}
                stroke={deep}
                strokeWidth="1"
                opacity={layer.opacity}
                transform={`rotate(${angle} 60 60) scale(${scale})`}
                transform-origin="60px 60px"
                style={{
                  transformOrigin: "60px 60px",
                  transition: "transform 800ms ease",
                  transform: `rotate(${angle} 60 60) scale(${scale})`,
                }}
              />
              {/* Sheen highlight clipped to the petal for a 3D wet-paper look */}
              <path
                d={petal}
                fill={`url(#${sheenId})`}
                transform={`rotate(${angle} 60 60) scale(${scale})`}
                transform-origin="60px 60px"
                style={{
                  transformOrigin: "60px 60px",
                  transition: "transform 800ms ease",
                  transform: `rotate(${angle} 60 60) scale(${scale})`,
                }}
              />
            </g>
          );
        })
      )}

      {/* Tightly wrapped spiral center — the heart of the rose */}
      <g transform="translate(60,60)">
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (360 / 5) * i;
          return (
            <path
              key={i}
              d="M0,0 C-6,-4 -8,-12 -2,-16 C6,-18 10,-10 4,-2 C2,-4 -2,-4 0,0 Z"
              fill={`url(#${coreId})`}
              stroke={deep}
              strokeWidth="0.8"
              transform={`rotate(${a})`}
            />
          );
        })}
        <circle cx="0" cy="-4" r="5" fill={center} stroke={deep} strokeWidth="0.8" />
      </g>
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

  // Rich 3D rose palettes — light / mid / deep shading for each
  const mainRose = {
    light: "#fda4d1",
    mid: "#ec4899",
    deep: "#be185d",
    center: "#fde68a",
  };
  const sideRoseA = {
    light: "#7dd3fc",
    mid: "#38bdf8",
    deep: "#0284c7",
    center: "#fcd34d",
  };
  const sideRoseB = {
    light: "#d8b4fe",
    mid: "#a78bfa",
    deep: "#7c3aed",
    center: "#fcd34d",
  };
  const sideRoseC = {
    light: "#fdba74",
    mid: "#fb923c",
    deep: "#ea580c",
    center: "#fde68a",
  };
  const sideRoses = [sideRoseA, sideRoseB, sideRoseC];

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
        Notes For You, In Bloom 🌹💙
      </h2>
      <p className="text-sm sm:text-base text-sky-200/85 max-w-xl mx-auto mb-12 font-light leading-relaxed">
        Tap the rose below and it will open into four — one for each note I wrote for you.
      </p>

      {/* The bloom garden */}
      <div className="relative mx-auto w-fit min-h-[360px] sm:min-h-[400px]">
        {bloomed ? (
          <>
            {/* Main (Bible verse) rose — center, largest */}
            <button
              onClick={() => setActiveNote(main)}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group"
              aria-label="Open main note"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-pink-400/25 blur-3xl group-hover:bg-pink-400/45 transition-colors duration-500" />
                <div className="relative animate-float-gentle">
                  <Rose open {...mainRose} size={180} />
                </div>
                <div className="absolute inset-0 flex items-end justify-center pb-4 pointer-events-none">
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-900/80 bg-white/80 rounded-full px-2.5 py-0.5 shadow backdrop-blur-sm">
                    Ephesians 3:17
                  </span>
                </div>
              </div>
            </button>

            {/* The 3 surrounding roses */}
            {others.map((note, i) => (
              <button
                key={note.id}
                onClick={() => setActiveNote(note)}
                className={`absolute z-10 group ${positions[i]}`}
                aria-label={`Open ${note.title}`}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-sky-300/20 blur-xl group-hover:bg-sky-300/40 transition-colors duration-500" />
                  <div
                    className="relative animate-float-gentle"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  >
                    <Rose open {...sideRoses[i]} size={115} />
                  </div>
                </div>
              </button>
            ))}
          </>
        ) : (
          <button
            onClick={() => setBloomed(true)}
            className="block mx-auto group"
            aria-label="Bloom the rose"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-pink-400/30 blur-3xl group-hover:bg-pink-400/50 transition-colors duration-500 animate-pulse" />
              <div className="relative animate-float-gentle">
                <Rose open {...mainRose} size={160} />
              </div>
            </div>
            <p className="mt-6 text-sm text-sky-200/90 font-light animate-pulse">
              Tap the rose to bloom 🌹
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

            {/* Small rose badge */}
            <div className="flex justify-center mb-4">
              <Rose
                open
                light={activeNote.isMain ? mainRose.light : sideRoseA.light}
                mid={activeNote.isMain ? mainRose.mid : sideRoseA.mid}
                deep={activeNote.isMain ? mainRose.deep : sideRoseA.deep}
                center={activeNote.isMain ? mainRose.center : sideRoseA.center}
                size={72}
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
