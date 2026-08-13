"use client";

import { useRef, useState, useEffect } from "react";

interface Props {
  src: string;
  poster?: string;
}

export default function LandingVideo({ src, poster }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  const handleUnmuteAndPlay = async () => {
    const v = ref.current;
    if (!v) return;
    try {
      v.muted = false;
      setMuted(false);
      await v.play();
      setPlaying(true);
    } catch (e) {
      // ignore play errors
    }
  };

  const handleTogglePlay = async () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      try {
        await v.play();
      } catch (e) {}
    } else {
      v.pause();
    }
  };

  return (
    <div className="landing-video-frame relative mx-auto mt-6 max-w-3xl">
      <video
        ref={ref}
        className="landing-video rounded-2xl border border-border-color"
        src={src}
        poster={poster}
        playsInline
        muted
        loop
        autoPlay
        controls
        aria-label="How Market preview"
      >
        Your browser does not support the video tag.
      </video>

      {/* Overlay unmute/play button shown when muted or paused */}
      {(muted || !playing) && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <button
            onClick={handleUnmuteAndPlay}
            className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-primary-green/95 p-4 text-white shadow-lg transition hover:scale-105"
            aria-label="Unmute and play video"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="5 3 19 12 5 21 5 3" fill="white" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
