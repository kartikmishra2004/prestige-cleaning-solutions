"use client";

import { useRef, useState } from "react";

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function CleaningVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function playVideo() {
    await videoRef.current?.play();
    setIsPlaying(true);
  }

  return (
    <div className="group relative h-[260px] overflow-hidden rounded-3xl bg-black shadow-2xl sm:h-[420px] sm:rounded-[48px] lg:h-[600px]">
      <video
        className="h-full w-full select-none object-cover"
        loop
        muted
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        playsInline
        preload="metadata"
        ref={videoRef}
        src="/cleaning.mp4"
      />
      {!isPlaying ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/10">
          <button
            aria-label="Play cleaning service video"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d1e231] text-[#111111] shadow-2xl shadow-black/20 transition-transform hover:scale-110 sm:h-24 sm:w-24"
            onClick={playVideo}
            type="button"
          >
            <PlayIcon className="ml-1 h-7 w-7 sm:h-10 sm:w-10" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
