"use client";

import { useEffect, useRef, useState } from "react";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.5; // optional starting volume
      audio.loop = true;
      audio.autoplay = true;
      audio.muted = true;
    }
  }, []);

  const toggleMute = () => {
    if (!audioRef.current) return;

    const audio = audioRef.current;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);

    // Ensure it actually plays after user interaction
    if (!audio.muted) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          console.log(
            "Playback still prevented, will start on next interaction."
          );
        });
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/anthem-legacy.mp3" />

      <button
        onClick={toggleMute}
        className="fixed bottom-5 right-5 p-2.5 rounded-full bg-black/50 text-white text-lg cursor-pointer z-50 border-none"
      >
        {isMuted ? "🔊" : "🔇"}
      </button>
    </>
  );
}
