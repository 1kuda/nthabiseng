import React, { useEffect, useRef } from "react";
import { Music } from "lucide-react";
import { romanticAudio, YTPlayer } from "./RomanticAudioPlayer";

// Official lyric video on Daniel Caesar's own YouTube channel.
// To change the song, replace this with another YouTube video id.
const SONG_VIDEO_ID = "glscfhJyZHo";

interface YTApi {
  Player: new (el: HTMLElement, options: Record<string, unknown>) => YTPlayer & { destroy(): void };
}
type YTWindow = Window & { YT?: Partial<YTApi>; onYouTubeIframeAPIReady?: () => void };

let apiPromise: Promise<YTApi> | null = null;
function loadYouTubeApi(): Promise<YTApi> {
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const w = window as YTWindow;
      if (w.YT?.Player) return resolve(w.YT as YTApi);
      w.onYouTubeIframeAPIReady = () => resolve(w.YT as YTApi);
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => reject(new Error("YouTube could not be loaded"));
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

export const OurSongSection: React.FC = () => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let player: (YTPlayer & { destroy(): void }) | null = null;

    // YouTube swaps this element for its iframe, so keep it out of React's hands
    const target = document.createElement("div");
    host.appendChild(target);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        player = new YT.Player(target, {
          width: "100%",
          height: "100%",
          videoId: SONG_VIDEO_ID,
          playerVars: {
            playsinline: 1, // keep it on the page on iPhone
            loop: 1,
            playlist: SONG_VIDEO_ID, // required for single-video looping
            rel: 0,
          },
          events: {
            onReady: () => {
              if (!cancelled && player) romanticAudio.attachSong(player);
            },
            onStateChange: (e: { data: number }) => romanticAudio.onSongState(e.data),
            onError: () => romanticAudio.songUnavailable(),
          },
        });
      })
      .catch(() => {
        if (!cancelled) romanticAudio.songUnavailable();
      });

    return () => {
      cancelled = true;
      romanticAudio.detachSong();
      player?.destroy();
      host.replaceChildren();
    };
  }, []);

  return (
    <section id="our-song" className="px-4 relative z-10 max-w-xl mx-auto text-center scroll-mt-24">
      <div className="glass-blue rounded-3xl p-4 sm:p-6 border border-pink-300/30">
        <h2 className="font-script text-3xl sm:text-4xl text-pink-100 font-bold mb-1 flex items-center justify-center gap-2">
          <Music className="w-5 h-5 text-pink-300" />
          <span>Our Song</span>
        </h2>
        <p className="text-xs sm:text-sm text-sky-200/85 mb-4">Who Knows by Daniel Caesar</p>
        <div
          ref={hostRef}
          className="w-full aspect-video min-h-[200px] rounded-2xl overflow-hidden bg-slate-950 [&>iframe]:w-full [&>iframe]:h-full"
        />
      </div>
    </section>
  );
};
