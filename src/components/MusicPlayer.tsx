"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/data/wedding";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startMusic = () => {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    };

    window.addEventListener("wedding:open", startMusic);
    return () => window.removeEventListener("wedding:open", startMusic);
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  return (
    <div className="music-player">
      <audio ref={audioRef} src={wedding.musik.src} loop preload="none">
        Browser Anda tidak mendukung pemutar audio.
      </audio>
      <p className="music-player__title">{wedding.musik.judul}</p>
      <button
        className="music-player__toggle"
        type="button"
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
        onClick={togglePlayback}
      >
        {isPlaying ? "Jeda" : "Putar"}
      </button>
    </div>
  );
}
