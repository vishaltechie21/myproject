"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

type ProductVideoProps = {
  video: { src: string; poster: string; seconds: number; alt: string };
  title: string;
  className?: string;
  /** Load the poster straight away. Use it for a video at the top of a page. */
  eager?: boolean;
};

/** Shows the poster first; the video file is only downloaded after a click. */
export default function ProductVideo({ video, title, className = "", eager = false }: ProductVideoProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative aspect-video overflow-hidden rounded-xl border border-line bg-night ${className}`}>
      {playing ? (
        <video src={video.src} poster={video.poster} controls autoPlay playsInline aria-label={title} className="h-full w-full">
          Your browser cannot play this video. <a href={video.src}>Download it</a> instead.
        </video>
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full cursor-pointer text-left">
          <Image src={video.poster} alt={video.alt} fill preload={eager} sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
          <span className="absolute inset-0 bg-night/10 transition-colors group-hover:bg-transparent" />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-lg bg-white py-2 pl-2 pr-4 text-sm font-medium text-ink shadow-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-signal text-white">
              <Play className="h-4 w-4 fill-current" aria-hidden />
            </span>
            <span>
              <span className="sr-only">{title}: </span>Play, {video.seconds} seconds
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
