"use client";

import { PortableText } from "@portabletext/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ProjectLinks } from "@/components/molecules/ProjectLinks";
import { SpotlightMedia } from "@/components/molecules/SpotlightMedia";
import { TagList } from "@/components/molecules/TagList";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";
import type { ProjectShowcaseBlock } from "@/types/blocks";

const DEFAULT_SECONDS = 8;
const RING_RADIUS = 16;

/** A round progress indicator that fills over the project's time in the spotlight. */
const Ring = ({
  number,
  active,
  seconds,
  running,
  animate,
  onDone,
}: {
  number: number;
  active: boolean;
  seconds: number;
  running: boolean;
  animate: boolean;
  onDone: () => void;
}) => (
  <span className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center">
    <svg
      viewBox="0 0 40 40"
      className="absolute inset-0 -rotate-90"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r={RING_RADIUS}
        fill="none"
        stroke="currentColor"
        strokeOpacity={active ? 0.25 : 0.15}
        strokeWidth="2.5"
      />
      {active && (
        <circle
          cx="20"
          cy="20"
          r={RING_RADIUS}
          fill="none"
          stroke="#9aa3ff"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
          className={animate ? "ring-progress" : undefined}
          style={
            animate
              ? ({
                  "--dur": `${seconds}s`,
                  animationPlayState: running ? "running" : "paused",
                } as React.CSSProperties)
              : { strokeDasharray: 1, strokeDashoffset: 0 }
          }
          onAnimationEnd={(event) => {
            if (event.animationName === "ring-fill") {
              onDone();
            }
          }}
        />
      )}
    </svg>
    <span
      className={cn(
        "font-mono text-[11px]",
        active ? "text-zinc-50" : "text-zinc-400",
      )}
    >
      {String(number).padStart(2, "0")}
    </span>
  </span>
);

/**
 * Every project takes a turn in the spotlight: its demo and details fill the
 * card for a set time while a ring around its number fills, then the next one
 * takes over. Pauses on hover or focus, when scrolled out of view or the tab
 * is hidden, and via a button. With reduced motion it does not advance by
 * itself.
 */
export const ProjectShowcase = ({
  heading,
  defaultSeconds,
  projects,
}: ProjectShowcaseBlock) => {
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // Bumped to restart the ring when the person picks a project by hand.
  const [run, setRun] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (!projects || projects.length === 0) {
    return null;
  }

  const total = projects.length;
  const autoplay = !reducedMotion && total > 1;
  const running =
    autoplay && !userPaused && !hovered && !focused && inView && !tabHidden;
  // Videos keep playing while the timer waits on a hover or focus, but stop
  // when paused, scrolled away or the tab is hidden.
  const videosPlaying = !reducedMotion && !userPaused && inView && !tabHidden;
  const secondsFor = (index: number) =>
    projects[index].spotlightSeconds ?? defaultSeconds ?? DEFAULT_SECONDS;

  const go = (index: number) => {
    setActive((index + total) % total);
    setRun((count) => count + 1);
  };

  return (
    <section>
      {heading && <SectionHeading eyebrow="Projects">{heading}</SectionHeading>}
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        className="overflow-hidden rounded-2xl border border-border bg-[#0e1116] text-zinc-100"
        onPointerEnter={(event) =>
          event.pointerType === "mouse" && setHovered(true)
        }
        onPointerLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}
      >
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Text: every project's panel shares one grid cell, so the card is
              as tall as the tallest and nothing jumps when it changes. */}
          <div className="grid">
            {projects.map((project, index) => (
              <div
                key={project._key ?? index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
                inert={index !== active}
                className={cn(
                  "col-start-1 row-start-1 flex flex-col justify-center gap-5 p-8 transition-opacity duration-500 lg:p-12",
                  index === active
                    ? "opacity-100"
                    : "pointer-events-none opacity-0",
                )}
              >
                <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </p>
                {project.title && (
                  <h3 className="text-3xl font-semibold tracking-tight">
                    {project.title}
                  </h3>
                )}
                {project.description && project.description.length > 0 && (
                  <div className="space-y-3 text-base leading-relaxed text-zinc-300">
                    <PortableText value={project.description} />
                  </div>
                )}
                <TagList tags={project.tags} onDark limit={5} />
                <ProjectLinks
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  moreInfoUrl={project.moreInfoUrl}
                  onDark
                  className="mt-2"
                />
              </div>
            ))}
          </div>

          {/* Demo */}
          <div className="grid bg-[#141821] p-5 lg:p-8">
            {projects.map((project, index) => (
              <div
                key={project._key ?? index}
                aria-hidden={index !== active}
                className={cn(
                  "col-start-1 row-start-1 flex items-center transition-opacity duration-500",
                  index === active ? "opacity-100" : "opacity-0",
                )}
              >
                <SpotlightMedia
                  project={project}
                  active={index === active}
                  playing={videosPlaying}
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </div>

        {total > 1 && (
          <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3 sm:px-6">
            <ul className="flex min-w-0 flex-1 items-center gap-1 sm:gap-3">
              {projects.map((project, index) => (
                <li key={project._key ?? index} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => go(index)}
                    aria-current={index === active}
                    aria-label={`Show ${project.title ?? `project ${index + 1}`}`}
                    className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-left transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#9aa3ff]"
                  >
                    <Ring
                      key={`${index}-${run}`}
                      number={index + 1}
                      active={index === active}
                      seconds={secondsFor(index)}
                      running={running}
                      animate={autoplay}
                      onDone={() => go(index + 1)}
                    />
                    <span
                      className={cn(
                        "hidden truncate text-sm font-medium sm:block",
                        index === active ? "text-zinc-50" : "text-zinc-400",
                      )}
                    >
                      {project.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {autoplay && (
              <button
                type="button"
                onClick={() => setUserPaused((paused) => !paused)}
                aria-label={userPaused ? "Resume rotation" : "Pause rotation"}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-zinc-300 transition-colors hover:bg-white/5 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-[#9aa3ff]"
              >
                {userPaused ? (
                  <Play size={16} aria-hidden="true" />
                ) : (
                  <Pause size={16} aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
