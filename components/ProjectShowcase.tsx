"use client";

import { PortableText } from "@portabletext/react";
import { Pause, Play } from "lucide-react";
import type { CSSProperties, PointerEvent } from "react";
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
/** How many cards show behind the front one. */
const MAX_BEHIND = 3;
/** Stacked above: how far each card behind rises (px) and recedes (px). */
const PEEK_Y = 28;
const PEEK_Z = 70;
/** Stacked to the side: how far each card behind shifts (% of its width) and recedes (px). */
const SIDE_X_PERCENT = 8;
const SIDE_Z = 90;
/** Room kept beside the front card for the others, per card behind (% of the width). */
const SIDE_ROOM_PERCENT = 3.7;
/** Strongest pointer tilt, in degrees. */
const TILT_Y = 3;
const TILT_X = 2;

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
          stroke="var(--accent-vivid)"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
          className={animate ? "ring-progress" : undefined}
          style={
            animate
              ? ({
                  "--dur": `${seconds}s`,
                  animationPlayState: running ? "running" : "paused",
                } as CSSProperties)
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
        active ? "text-foreground" : "text-muted-foreground",
      )}
    >
      {String(number).padStart(2, "0")}
    </span>
  </span>
);

/**
 * Projects are a deck of cards: the one in the spotlight is in front, the
 * others sit behind it with their titles showing. When its time is up (a ring
 * fills) the deck moves on and the next card comes forward. Pauses on hover or
 * focus, when scrolled out of view or the tab is hidden, and via a button; it
 * does not advance by itself, or tilt, with reduced motion.
 */
export const ProjectShowcase = ({
  heading,
  defaultSeconds,
  stackDirection = "side",
  projects,
}: ProjectShowcaseBlock) => {
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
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
  const behind = Math.min(total - 1, MAX_BEHIND);
  const side = stackDirection !== "top";

  const go = (index: number) => {
    setActive((index + total) % total);
    setRun((count) => count + 1);
  };

  // The deck leans toward the pointer. Only two CSS variables change, so
  // nothing re-renders as it moves.
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse" || !tiltRef.current) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltRef.current.style.setProperty("--ry", `${x * TILT_Y * 2}deg`);
    tiltRef.current.style.setProperty("--rx", `${-y * TILT_X * 2}deg`);
  };
  const resetTilt = () => {
    tiltRef.current?.style.setProperty("--ry", "0deg");
    tiltRef.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <section>
      {heading && <SectionHeading eyebrow="Projects">{heading}</SectionHeading>}
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        onPointerEnter={(event) =>
          event.pointerType === "mouse" && setHovered(true)
        }
        onPointerMove={tilt}
        onPointerLeave={() => {
          setHovered(false);
          resetTilt();
        }}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}
      >
        {/* The deck. Room above it is for the cards behind. */}
        <div
          style={
            side
              ? {
                  paddingRight: `${behind * SIDE_ROOM_PERCENT}%`,
                  perspective: "1800px",
                  perspectiveOrigin: "0% 50%",
                }
              : {
                  paddingTop: behind * PEEK_Y + 4,
                  perspective: "1800px",
                  perspectiveOrigin: "50% 0%",
                }
          }
        >
          <div
            ref={tiltRef}
            className="grid [transform-style:preserve-3d]"
            style={{
              transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
              transition: "transform 0.25s ease-out",
            }}
          >
            {projects.map((project, index) => {
              const position = (index - active + total) % total;
              const isFront = position === 0;
              const depth = Math.min(position, MAX_BEHIND);
              const visible = position <= MAX_BEHIND;
              const label = project.title ?? `Project ${index + 1}`;

              return (
                <div
                  key={project._key ?? index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}`}
                  className="relative col-start-1 row-start-1 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e1116] text-zinc-100 will-change-transform"
                  style={{
                    zIndex: total - position,
                    opacity: visible ? 1 : 0,
                    pointerEvents: visible ? undefined : "none",
                    transform: side
                      ? `translate3d(${depth * SIDE_X_PERCENT}%, 0, ${-depth * SIDE_Z}px)`
                      : `translate3d(0, ${-depth * PEEK_Y}px, ${-depth * PEEK_Z}px)`,
                    transition:
                      "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.6s ease",
                    boxShadow: isFront
                      ? "0 40px 80px -30px rgb(0 0 0 / 0.55)"
                      : "0 20px 40px -20px rgb(0 0 0 / 0.5)",
                  }}
                >
                  {/* Title bar: the strip that shows on cards behind. */}
                  {isFront ? (
                    <div className="flex h-8 flex-shrink-0 items-center justify-between border-b border-white/10 px-5 font-mono text-xs text-zinc-400">
                      <span>
                        {String(index + 1).padStart(2, "0")} · {label}
                      </span>
                      <span>
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </div>
                  ) : side ? (
                    <div className="h-8 flex-shrink-0 border-b border-white/10" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => go(index)}
                      aria-label={`Show ${label}`}
                      tabIndex={visible ? 0 : -1}
                      className="flex h-8 flex-shrink-0 items-center justify-between border-b border-white/10 px-5 text-left font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9aa3ff]"
                    >
                      <span>
                        {String(index + 1).padStart(2, "0")} · {label}
                      </span>
                    </button>
                  )}

                  <div
                    inert={!isFront}
                    aria-hidden={!isFront}
                    className="grid flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                  >
                    <div className="flex flex-col justify-center gap-5 p-8 lg:p-12">
                      {project.title && (
                        <h3 className="text-3xl font-semibold tracking-tight">
                          {project.title}
                        </h3>
                      )}
                      {project.description &&
                        project.description.length > 0 && (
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
                    <div className="flex items-center bg-[#141821] p-5 lg:p-8">
                      <SpotlightMedia
                        project={project}
                        active={isFront}
                        playing={videosPlaying}
                        priority={index === 0}
                      />
                    </div>
                  </div>

                  {/* Stacked to the side: the visible edge is a vertical label. */}
                  {side && !isFront && visible && (
                    <button
                      type="button"
                      onClick={() => go(index)}
                      aria-label={`Show ${label}`}
                      className="absolute inset-y-0 right-0 z-10 flex w-[3.2%] min-w-5 items-center justify-center overflow-hidden font-mono text-[11px] whitespace-nowrap text-zinc-300 transition-colors [writing-mode:vertical-rl] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9aa3ff]"
                    >
                      {String(index + 1).padStart(2, "0")} · {label}
                    </button>
                  )}

                  {/* Dims the cards further back. */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black"
                    style={{
                      opacity: isFront ? 0 : 0.2 + depth * 0.12,
                      transition: "opacity 0.6s ease",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {total > 1 && (
          <div className="mt-6 flex items-center gap-2">
            <ul className="flex min-w-0 flex-1 items-center gap-1 sm:gap-3">
              {projects.map((project, index) => (
                <li key={project._key ?? index} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => go(index)}
                    aria-current={index === active}
                    aria-label={`Show ${project.title ?? `project ${index + 1}`}`}
                    className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-left transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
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
                        index === active
                          ? "text-foreground"
                          : "text-muted-foreground",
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
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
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
