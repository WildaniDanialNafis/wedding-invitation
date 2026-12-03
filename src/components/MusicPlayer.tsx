"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/data/wedding";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { src, judul } = wedding.musik;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startMusic = () => {
      void audio.play()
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

  if (!src.trim() || !judul.trim()) return null;

  return (
    <div className="music-player">
      <audio ref={audioRef} src={src} loop preload="none">
        Browser Anda tidak mendukung pemutar audio.
      </audio>
      <button
        className="music-player__toggle"
        type="button"
        aria-pressed={isPlaying}
        aria-label={`${isPlaying ? "Jeda" : "Putar"} musik: ${judul}`}
        title={judul}
        onClick={togglePlayback}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5h3v14H8zM15 5h3v14h-3z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m8 5 11 7-11 7z" />
          </svg>
        )}
      </button>
    </div>
  );
}
