import { useState } from "react";
import { FlowerIntro } from "./components/FlowerIntro";
import { ThreeBackground } from "./components/ThreeBackground";
import { SparkleTrail } from "./components/SparkleTrail";
import { RomanticAudioPlayer } from "./components/RomanticAudioPlayer";
import { SurpriseLockModal } from "./components/SurpriseLockModal";
import { HeroSection } from "./components/HeroSection";
import { OurSongSection } from "./components/OurSongSection";
import { AgeSection } from "./components/AgeSection";
import { LoveLetterSection } from "./components/LoveLetterSection";
import { ReasonsSection } from "./components/ReasonsSection";
import { GallerySection } from "./components/GallerySection";
import { WishCakeSection } from "./components/WishCakeSection";
import { GirlfriendProposalSection } from "./components/GirlfriendProposalSection";
import { FinalSection } from "./components/FinalSection";
import { LiveCustomizer } from "./components/LiveCustomizer";
import { Reason, getSavedReasons } from "./data/birthdayData";

export function App() {
  const [isLocked, setIsLocked] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("locked") === "true") return true;
      const saved = localStorage.getItem("nthabiseng_bday_locked");
      return saved === "true";
    }
    return false;
  });

  const [reasons, setReasons] = useState<Reason[]>(() => getSavedReasons());

  // The 3D flower blooms first, then the site (and the surprise lock) reveal
  const [introDone, setIntroDone] = useState(false);

  const handleUnlock = () => {
    setIsLocked(false);
    localStorage.setItem("nthabiseng_bday_locked", "false");
  };

  const handleToggleLock = () => {
    const nextState = !isLocked;
    setIsLocked(nextState);
    localStorage.setItem("nthabiseng_bday_locked", String(nextState));
  };

  const scrollToSurprise = () => {
    const el = document.getElementById("age-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen text-sky-100 selection:bg-pink-400 selection:text-slate-950 font-sans">
      {/* OPENING 3D FLOWER — blooms first as she arrives, then fades into the site */}
      {!introDone && <FlowerIntro onComplete={() => setIntroDone(true)} />}

      {/* 3D Three.js Floating Hearts, Stars & Bubbles Background with Blue & Soft Pink Lighting */}
      {introDone && <ThreeBackground />}

      {/* Sparkle Trail following touch/cursor */}
      {introDone && <SparkleTrail />}

      {/* Floating Daniel Caesar Romantic Music Player */}
      <RomanticAudioPlayer />

      {/* Live Customizer for Kuda to tailor reasons & photos directly */}
      {introDone && (
        <LiveCustomizer
          onUpdateReasons={(newReasons) => setReasons(newReasons)}
        />
      )}

      {/* "Surprise Lock for Tomorrow" Countdown Modal — waits for the flower to bloom */}
      {introDone && (
        <SurpriseLockModal
          isLocked={isLocked}
          onUnlock={handleUnlock}
          onToggleLock={handleToggleLock}
        />
      )}

      {/* Main Website Content */}
      <main className="relative z-10 space-y-12 sm:space-y-16">
        {/* 1. HERO SECTION */}
        <HeroSection onOpenSurprise={scrollToSurprise} />

        {/* OUR SONG: the real "Who Knows", starts when she taps to enter */}
        <OurSongSection />

        {/* 2. BIRTHDAY COUNTDOWN / AGE SECTION */}
        <AgeSection />

        {/* 3. LOVE LETTER SECTION */}
        <LoveLetterSection />

        {/* 4. 16 REASONS WHY YOU'RE SPECIAL */}
        <ReasonsSection
          reasons={reasons}
          onRestoreReasons={(original) => setReasons(original)}
        />

        {/* 5. MEMORY / PHOTO GALLERY SECTION */}
        <GallerySection />

        {/* 6. INTERACTIVE WISH & CAKE SECTION */}
        <WishCakeSection />

        {/* 7. "CAN YOU BE MY GIRLFRIEND?" PROPOSAL SECTION */}
        <GirlfriendProposalSection />

        {/* 8. FINAL SECTION */}
        <FinalSection />
      </main>
    </div>
  );
}

export default App;
