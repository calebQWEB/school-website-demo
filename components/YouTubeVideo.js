"use client";

import { useRef, useState } from "react";

const videoId = "kFpVOIpeksk";
const playerOrigin = "https://www.youtube-nocookie.com";

function playerCommand(func) {
  return JSON.stringify({
    event: "command",
    func,
    args: [],
  });
}

export default function YouTubeVideo({
  videoId: playerVideoId = videoId,
  eyebrow,
  title = "Life at Mate",
  description,
  aspectRatio = "video",
  overlayTone = "primary",
  className = "",
}) {
  const iframeRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const overlayClasses =
    overlayTone === "black"
      ? {
          gradient: "from-black/85 via-black/15 to-black/10",
          control: "bg-black/65 hover:bg-black/90",
        }
      : {
          gradient: "from-primary/85 via-primary/15 to-primary/10",
          control: "bg-primary/65 hover:bg-primary/90",
        };

  function togglePlayback() {
    const command = isPlaying ? "pauseVideo" : "playVideo";
    iframeRef.current?.contentWindow?.postMessage(
      playerCommand(command),
      playerOrigin,
    );
    setIsPlaying((playing) => !playing);
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[24px] bg-primary text-white ${
        aspectRatio === "portrait"
          ? "aspect-[9/16]"
          : aspectRatio === "video"
            ? "aspect-video"
            : ""
      } ${className}`}
    >
      <iframe
        ref={iframeRef}
        src={`${playerOrigin}/embed/${playerVideoId}?autoplay=1&mute=1&controls=0&enablejsapi=1&playsinline=1`}
        title={`YouTube video: ${title}`}
        className="absolute inset-0 h-full w-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <div
        className={`pointer-events-none absolute inset-0 bg-linear-to-t ${overlayClasses.gradient}`}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 sm:right-6 sm:bottom-6 sm:left-6">
        <div className="min-w-0">
          {eyebrow && (
            <p className="mb-1 text-[10px] font-bold tracking-[0.12em] text-accent-light uppercase">
              {eyebrow}
            </p>
          )}
          <p className="font-serif text-xl leading-tight text-white sm:text-2xl">
            {title}
          </p>
          {description && (
            <p className="mt-1 max-w-[440px] text-xs leading-relaxed text-white/75 sm:text-sm">
              {description}
            </p>
          )}
        </div>
        <span className="text-[10px] font-bold tracking-[0.12em] text-white/75 uppercase">
          YouTube
        </span>
      </div>
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        className={`absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/40 ${overlayClasses.control} text-white backdrop-blur transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-4 sm:right-4`}
      >
        {isPlaying ? (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="ml-0.5 h-5 w-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M7 4.8v14.4L19 12 7 4.8Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
