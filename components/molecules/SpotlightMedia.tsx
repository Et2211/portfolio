"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { FeaturedProject } from "@/types/blocks";

interface SpotlightMediaProps {
  project: FeaturedProject;
  /** This project is the one in the spotlight. */
  active: boolean;
  /** Video may play right now (not paused, scrolled away, or reduced motion). */
  playing: boolean;
  /** Load this one before the others (the first slide). */
  priority?: boolean;
}

/**
 * A project's demo: a muted looping video when it has one (its screenshot is
 * the poster), otherwise the screenshot. Only the active project's video
 * plays, and it restarts from the beginning each time it comes round.
 */
export const SpotlightMedia = ({
  project,
  active,
  playing,
  priority = false,
}: SpotlightMediaProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wasActive = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (active && !wasActive.current) {
      video.currentTime = 0;
    }
    wasActive.current = active;

    if (active && playing) {
      // Autoplay can still be refused (e.g. low power mode); the poster stays.
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [active, playing]);

  if (project.videoUrl) {
    return (
      <video
        ref={videoRef}
        className="aspect-video w-full rounded-xl border border-white/10 object-cover object-top"
        src={project.videoUrl}
        poster={project.image ?? undefined}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        aria-label={project.title ? `${project.title} demo` : "Project demo"}
      />
    );
  }

  return (
    project.image && (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10">
        <Image
          src={project.image}
          alt={
            project.title ? `${project.title} screenshot` : "Project screenshot"
          }
          fill
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority={priority}
        />
      </div>
    )
  );
};
