import React, { useState } from "react";
import { Camera, Download, Heart, X, ZoomIn, ImagePlus } from "lucide-react";
import { PolaroidPhoto, BIRTHDAY_INFO, POLAROID_MEMORIES } from "../data/birthdayData";
import { downloadFinishedPage, PhotoMap, preparePhoto } from "../data/embeddedPhotos";
import { romanticAudio } from "./RomanticAudioPlayer";

interface GallerySectionProps {
  memories?: PolaroidPhoto[];
}

/* Shown only while a frame is empty. Tapping it opens the photo picker. */
const PhotoPlaceholder: React.FC<{ hint: string; onPick: (file: File) => void }> = ({
  hint,
  onPick,
}) => (
  <label
    onClick={(e) => e.stopPropagation()}
    className="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center cursor-pointer bg-gradient-to-br from-blue-950 via-slate-900 to-pink-950"
  >
    <ImagePlus className="w-9 h-9 text-pink-300" />
    <span className="text-sm text-sky-100 font-semibold">Tap to add photo</span>
    <span className="text-xs text-pink-200">{hint}</span>
    <input
      type="file"
      accept="image/*"
      className="sr-only"
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) onPick(file);
        e.target.value = "";
      }}
    />
  </label>
);

export const GallerySection: React.FC<GallerySectionProps> = ({
  memories: savedMemories = POLAROID_MEMORIES,
}) => {
  // Photos picked on this page but not yet part of the saved website
  const [added, setAdded] = useState<PhotoMap>({});
  const [photoError, setPhotoError] = useState("");
  const memories = savedMemories.map((m) => (added[m.id] ? { ...m, imageUrl: added[m.id] } : m));
  const missing = memories.filter((m) => !m.imageUrl).length;
  const hasUnsaved = Object.keys(added).length > 0;

  const addPhoto = async (photo: PolaroidPhoto, file: File) => {
    setPhotoError("");
    try {
      const image = await preparePhoto(file, !!photo.lightboxCrop);
      setAdded((prev) => ({ ...prev, [photo.id]: image }));
    } catch {
      setPhotoError("That photo couldn't be opened. Try a screenshot of it, or save it as a JPG.");
    }
  };

  const saveWebsite = () =>
    downloadFinishedPage(Object.fromEntries(memories.map((m) => [m.id, m.imageUrl])));

  const [activePhoto, setActivePhoto] = useState<PolaroidPhoto | null>(null);

  const openLightbox = (photo: PolaroidPhoto) => {
    romanticAudio.playTwinkleChime();
    setActivePhoto(photo);
  };

  return (
    <section className="py-20 px-4 relative z-10 max-w-6xl mx-auto text-center">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Header Tag */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue border border-pink-400/30 text-sky-100 text-xs sm:text-sm mb-4">
        <Camera className="w-3.5 h-3.5 text-pink-300" />
        <span className="font-semibold uppercase tracking-widest text-[11px]">
          Polaroid Memories of Us
        </span>
      </div>

      <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold text-sky-100 mb-3 glow-blue-text">
        Moments I Hold in My Heart 📸💙🌸
      </h2>

      <p className="text-sm sm:text-base text-sky-200/85 max-w-xl mx-auto mb-12 font-light leading-relaxed">
        Every laugh, every silly face, and every quiet second with you is my favorite memory. Tap any polaroid to see it up close.
      </p>

      {/* Polaroid Gallery — flex-wrap keeps the last row centered with 5 photos */}
      <div className="flex flex-wrap justify-center items-start gap-x-10 gap-y-12 pt-4">
        {memories.map((photo, idx) => {
          // Alternate washi tape color between blush pink and sky blue
          const isPinkTape = idx % 2 === 0;

          return (
            <div
              key={photo.id}
              onClick={() => photo.imageUrl && openLightbox(photo)}
              className={`w-full max-w-sm sm:max-w-none sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.7rem)] transform ${photo.rotation} hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer group`}
            >
              {/* Realistic Polaroid Card */}
              <div className="polaroid-frame rounded-2xl p-4 sm:p-5 relative select-none">
                {/* Translucent Washi Tape in Soft Pink or Sky Blue */}
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-26 h-6.5 backdrop-blur-md rounded-sm border shadow-sm transform -rotate-1 pointer-events-none z-10 ${
                    isPinkTape
                      ? "bg-pink-400/45 border-pink-200/50"
                      : "bg-sky-400/45 border-sky-200/50"
                  }`}
                />

                {/* Photo */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-300/40 mb-3 shadow-inner">
                  {photo.imageUrl ? (
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      style={{ objectPosition: photo.focus }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  ) : (
                    <PhotoPlaceholder hint={photo.hint} onPick={(file) => addPhoto(photo, file)} />
                  )}

                  {/* Hover overlay with zoom icon */}
                  <div className={`pointer-events-none absolute inset-0 bg-blue-950/40 backdrop-blur-[2px] opacity-0 ${photo.imageUrl ? "group-hover:opacity-100" : ""} transition-opacity duration-300 flex items-center justify-center`}>
                    <div className="p-3 rounded-full bg-slate-900/80 border border-pink-300/40 text-pink-200 shadow-xl">
                      <ZoomIn className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Tag */}
                  <span className="pointer-events-none absolute bottom-2 right-2 px-2.5 py-1 rounded-md bg-slate-900/85 backdrop-blur-sm border border-pink-400/30 text-[10px] text-pink-200 font-medium">
                    {photo.dateTag}
                  </span>
                </div>

                {/* Caption */}
                <div className="text-left px-1 pb-1">
                  <h3 className="font-serif-romantic font-bold text-base sm:text-lg text-slate-900 flex items-center justify-between gap-2">
                    <span>{photo.title}</span>
                    <Heart className="w-4 h-4 text-pink-500 fill-pink-400 shrink-0" />
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-1 font-serif-romantic leading-relaxed">
                    {photo.caption}
                  </p>
                  <span className="block mt-2 italic font-script text-sm text-pink-600 font-semibold text-right">
                    Kuda &amp; Nthalala
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Setup for Kuda: never shown on the finished website */}
      {(missing > 0 || hasUnsaved) && (
        <div className="mt-12 max-w-md mx-auto glass-blue rounded-2xl p-5 border border-pink-300/40">
          {missing > 0 ? (
            <p className="text-sm text-sky-100">
              Kuda, tap each empty frame to add its photo. {missing} left.
            </p>
          ) : (
            <>
              <p className="text-sm text-sky-100 mb-4">
                All 5 photos are in. Download the finished website, then put that file online.
              </p>
              <button
                onClick={saveWebsite}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-semibold text-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download finished website</span>
              </button>
            </>
          )}
          {photoError && <p className="text-xs text-pink-200 mt-3" role="alert">{photoError}</p>}
        </div>
      )}

      {/* Lightbox */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-blue max-w-2xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-8 rounded-3xl border border-pink-300/40 shadow-[0_0_60px_rgba(244,114,182,0.4)] text-left relative"
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full glass-blue hover:bg-pink-500/20 text-sky-200 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-pink-300" />
            </button>

            <div className="w-full rounded-2xl overflow-hidden bg-slate-950/70 border border-sky-400/30 mb-5 flex items-center justify-center">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                style={{ objectPosition: activePhoto.focus }}
                className={
                  activePhoto.lightboxCrop
                    ? "w-full max-w-sm aspect-square object-cover"
                    : "max-h-[56vh] w-auto max-w-full object-contain"
                }
              />
            </div>

            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="font-serif-romantic font-bold text-xl sm:text-2xl text-sky-100">
                {activePhoto.title}
              </h3>
              <span className="shrink-0 px-3 py-1 rounded-full bg-pink-600/30 border border-pink-400/30 text-[11px] text-pink-200 font-medium">
                {activePhoto.dateTag}
              </span>
            </div>

            <p className="text-sm sm:text-base text-sky-200/90 font-light leading-relaxed font-serif-romantic">
              &ldquo;{activePhoto.caption}&rdquo;
            </p>

            <div className="mt-5 pt-4 border-t border-sky-400/20 flex items-center justify-between text-xs text-sky-300/70">
              <span className="font-script text-lg text-pink-200">
                Forever with you, {BIRTHDAY_INFO.herNickname} 💙🌸
              </span>
              <span>Signed, Kuda</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
