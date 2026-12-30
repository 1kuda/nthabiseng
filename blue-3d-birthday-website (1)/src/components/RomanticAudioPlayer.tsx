import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Sparkles, Disc } from "lucide-react";

// The parts of the YouTube player this file uses
export interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  setVolume(volume: number): void;
}

// Plays the real song through the YouTube player in OurSongSection. The synth
// below provides sound effects, and piano if YouTube can't load.
// Web Audio synthesizer for Daniel Caesar - "Who knows" vibe (lush Rhodes / romantic electric piano)
class RomanticSynth {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private volume = 0.35;
  private masterGain: GainNode | null = null;
  private timeoutIds: number[] = [];

  private song: YTPlayer | null = null;
  private songFailed = false;
  private wantsMusic = false;
  private pianoOn = false;
  private startTimer = 0;
  private needsTap = false;

  // Romantic neo-soul chord progression frequencies (Daniel Caesar vibes: Emaj9, C#m7, F#m9, B11)
  private chords = [
    // Chord 1: Emaj9 (E3, B3, D#4, F#4, G#4)
    [164.81, 246.94, 311.13, 369.99, 415.3],
    // Chord 2: C#m7 (C#3, G#3, B3, E4, G#4)
    [138.59, 207.65, 246.94, 329.63, 415.3],
    // Chord 3: F#m9 (F#2, C#3, E3, A3, G#4)
    [92.5, 138.59, 164.81, 220.0, 415.3],
    // Chord 4: B11 / Amaj7/B (B2, F#3, A3, C#4, E4)
    [123.47, 185.0, 220.0, 277.18, 329.63],
  ];

  private currentChordIndex = 0;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public setVolume(val: number) {
    this.volume = val;
    if (val === 0) this.song?.mute();
    else this.song?.unMute();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(val, this.ctx.currentTime);
    }
  }

  public toggle() {
    if (this.isPlaying) this.stop();
    else this.play();
  }

  public get playing() {
    return this.isPlaying;
  }

  public get playingPiano() {
    return this.pianoOn;
  }

  // True when the phone refused to start the song without a tap on the player
  public get tapNeeded() {
    return this.needsTap;
  }

  // Must stay synchronous: phones only allow sound directly after a tap
  public play() {
    this.wantsMusic = true;
    this.needsTap = false;
    window.clearTimeout(this.startTimer);

    if (this.songFailed) {
      this.startPiano();
      return;
    }
    this.song?.playVideo();
    this.startTimer = window.setTimeout(() => {
      if (!this.wantsMusic || this.isPlaying) return;
      if (this.song) this.needsTap = true;
      else this.startPiano();
    }, 6000);
  }

  public stop() {
    this.wantsMusic = false;
    this.isPlaying = false;
    this.needsTap = false;
    window.clearTimeout(this.startTimer);
    this.song?.pauseVideo();
    this.stopPiano();
  }

  public attachSong(player: YTPlayer) {
    this.song = player;
    this.songFailed = false;
    player.setVolume(60);
    if (this.volume === 0) player.mute();
    if (this.wantsMusic && !this.pianoOn) player.playVideo();
  }

  public detachSong() {
    this.song = null;
  }

  // YouTube states: 0 ended, 1 playing, 2 paused
  public onSongState(state: number) {
    if (state === 1) {
      this.stopPiano();
      this.wantsMusic = true;
      this.isPlaying = true;
      this.needsTap = false;
    } else if (state === 2 && !this.pianoOn) {
      this.wantsMusic = false;
      this.isPlaying = false;
    }
  }

  public songUnavailable() {
    this.songFailed = true;
    this.song = null;
    if (this.wantsMusic) this.startPiano();
  }

  private startPiano() {
    if (this.pianoOn) return;
    this.initCtx();
    this.pianoOn = true;
    this.isPlaying = true;
    this.scheduleNextChord();
  }

  private stopPiano() {
    this.pianoOn = false;
    this.timeoutIds.forEach((id) => window.clearTimeout(id));
    this.timeoutIds = [];
  }

  private scheduleNextChord() {
    if (!this.pianoOn || !this.ctx || !this.masterGain) return;

    const chord = this.chords[this.currentChordIndex];
    const now = this.ctx.currentTime;

    // Arpeggiate / lush strum with warm Rhodes tone
    chord.forEach((freq, i) => {
      const noteDelay = i * 0.08; // gentle fingerpick strum
      this.playRhodesKey(freq, now + noteDelay, 3.2);
    });

    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;

    const nextTimeMs = 3800;
    const tid = window.setTimeout(() => {
      this.scheduleNextChord();
    }, nextTimeMs);
    this.timeoutIds.push(tid);
  }

  private playRhodesKey(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    // Dual oscillator for rich electric piano harmonics (warm triangle + subtle sine)
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 1.002, startTime); // slight chorus detune

    // Warm Rhodes bell filter
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, startTime);
    filter.frequency.exponentialRampToValueAtTime(350, startTime + duration);

    // ADSR Envelope
    noteGain.gain.setValueAtTime(0.001, startTime);
    noteGain.gain.linearRampToValueAtTime(0.18, startTime + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.06, startTime + 0.8);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.1);
    osc2.stop(startTime + duration + 0.1);
  }

  // Sound Effect: Candle blow out
  public playCandlePuff() {
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Noise buffer for gentle wind puff
    const bufferSize = this.ctx.sampleRate * 0.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(450, now);
    filter.frequency.exponentialRampToValueAtTime(180, now + 0.35);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start(now);
  }

  // Sound Effect: Twinkle chime for wishes
  public playTwinkleChime() {
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51]; // C5, E5, G5, C6, E6

    notes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 1.2);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.3);
    });
  }

  // Sound Effect: Envelope unseal
  public playPaperRustle() {
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.2);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.3);
  }
}

// Global audio instance
export const romanticAudio = new RomanticSynth();

export const RomanticAudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [tapNeeded, setTapNeeded] = useState(false);
  const [isPiano, setIsPiano] = useState(false);

  useEffect(() => {
    // Hide initial tooltip after 8 seconds
    const timer = setTimeout(() => setShowTooltip(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  // Keep the pill in sync when the intro starts the music automatically
  useEffect(() => {
    const sync = window.setInterval(() => {
      setIsPlaying(romanticAudio.playing);
      setTapNeeded(romanticAudio.tapNeeded);
      setIsPiano(romanticAudio.playingPiano);
    }, 400);
    return () => window.clearInterval(sync);
  }, []);

  const handleToggle = () => {
    setShowTooltip(false);
    if (romanticAudio.tapNeeded) {
      document.getElementById("our-song")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    romanticAudio.toggle();
    setIsPlaying(romanticAudio.playing);
  };

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMuted) {
      romanticAudio.setVolume(0.35);
      setIsMuted(false);
    } else {
      romanticAudio.setVolume(0);
      setIsMuted(true);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-40 flex flex-col items-end gap-2">
      {/* Tooltip hint */}
      {showTooltip && !isPlaying && !tapNeeded && (
        <div className="glass-blue px-3 py-1.5 rounded-full text-xs text-sky-200 border border-sky-400/30 animate-pulse flex items-center gap-1.5 shadow-lg">
          <Sparkles className="w-3 h-3 text-sky-300" />
          <span>Tap to play our song 🎵</span>
        </div>
      )}

      {/* Main Pill Button */}
      <div
        onClick={handleToggle}
        className={`glass-blue-interactive flex items-center gap-2.5 px-3.5 py-2 rounded-full cursor-pointer transition-all duration-300 shadow-xl ${
          isPlaying
            ? "border-sky-300/60 shadow-[0_0_25px_rgba(96,165,250,0.4)]"
            : "hover:border-sky-400/40"
        }`}
        title={isPlaying ? "Pause Music" : "Play Our Song"}
      >
        <div className="relative flex items-center justify-center">
          <Disc
            className={`w-5 h-5 text-sky-300 ${
              isPlaying ? "animate-spin text-sky-200" : ""
            }`}
            style={{ animationDuration: "3s" }}
          />
          {isPlaying && (
            <span className="absolute w-2 h-2 bg-sky-400 rounded-full animate-ping" />
          )}
        </div>

        <div className="flex flex-col text-left">
          <span className="text-[11px] font-semibold tracking-wide text-sky-100 flex items-center gap-1">
            {tapNeeded ? "Tap to find our song" : isPlaying ? "Now Playing" : "Our Song"}
          </span>
          <span className="text-[9px] text-sky-300/80 -mt-0.5">
            {isPiano ? "Soft piano" : "Who Knows • Daniel Caesar"}
          </span>
        </div>

        {/* Animated Equalizer Bars when playing */}
        {isPlaying && (
          <div className="flex items-end gap-0.5 h-3.5 px-1">
            <span className="w-0.5 bg-sky-300 rounded-full animate-pulse h-2" />
            <span className="w-0.5 bg-sky-200 rounded-full animate-pulse h-3.5 delay-75" />
            <span className="w-0.5 bg-sky-400 rounded-full animate-pulse h-2.5 delay-150" />
            <span className="w-0.5 bg-sky-300 rounded-full animate-pulse h-3 delay-100" />
          </div>
        )}

        {/* Mute button */}
        <button
          onClick={handleMuteToggle}
          className="p-1 rounded-full hover:bg-sky-500/20 text-sky-300 transition-colors ml-1"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};
