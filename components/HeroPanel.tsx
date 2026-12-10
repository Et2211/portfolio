import Image from "next/image";

import { Eyebrow } from "@/components/atoms/Eyebrow";
import { getCvUrl } from "@/lib/content";
import type { HeroPanelBlock } from "@/types/blocks";

import { AppLink } from "./AppLink";

// Entrance timing (see .hero-enter-* in globals.css): elements enter one after
// another, and the words inside the name stagger within their slot.
const FIRST_DELAY_MS = 50;
const STEP_MS = 100;

const enterDelay = (ms: number) => ({ animationDelay: `${ms}ms` });

const SplitWords = ({ text, startMs }: { text: string; startMs: number }) =>
  text.split(" ").map((word, wordIdx) => (
    // Real spaces between the inline-block words keep the text readable to
    // copy/paste, innerText and screen readers.
    <span key={wordIdx}>
      {wordIdx > 0 && " "}
      <span
        className="hero-enter-word"
        style={enterDelay(startMs + FIRST_DELAY_MS + wordIdx * STEP_MS)}
      >
        {word}
      </span>
    </span>
  ));

export const HeroPanel = async ({
  name,
  eyebrow,
  availability,
  role,
  tagline,
  photo,
  ctaLabel,
  ctaUrl,
  secondaryCtaLabel,
  secondaryCtaUrl,
  meta,
  imagePosition = "right",
}: HeroPanelBlock) => {
  const isLeft = imagePosition === "left";
  // A second button with no URL falls back to the CV file.
  const secondaryUrl =
    secondaryCtaLabel && (secondaryCtaUrl || (await getCvUrl()));

  // Slots are assigned in render order, skipping anything not rendered.
  let slot = 0;
  const nextSlot = () => FIRST_DELAY_MS + slot++ * STEP_MS;
  const availabilityMs = availability ? nextSlot() : 0;
  const labelMs = eyebrow || role ? nextSlot() : 0;
  const nameMs = name ? nextSlot() : 0;
  const taglineMs = tagline ? nextSlot() : 0;
  const ctaMs = ctaLabel || secondaryCtaLabel ? nextSlot() : 0;
  const metaMs = meta ? nextSlot() : 0;
  const photoMs = photo ? nextSlot() : 0;

  return (
    <section
      className={`flex flex-col items-center gap-12 py-12 md:items-center md:gap-16 md:py-20 ${isLeft ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      <div className="flex min-w-0 flex-1 flex-col items-center gap-6 text-center md:items-start md:text-left">
        {availability && (
          <p
            className="hero-enter-rise inline-flex items-center gap-2.5 rounded-full border border-border py-1.5 pr-3.5 pl-3 text-sm text-muted-foreground"
            style={enterDelay(availabilityMs)}
          >
            <span className="pulse-dot" aria-hidden="true" />
            {availability}
          </p>
        )}
        {(eyebrow || role) && (
          <div className="hero-enter-rise" style={enterDelay(labelMs)}>
            <Eyebrow>{eyebrow ?? role}</Eyebrow>
          </div>
        )}
        {name && (
          <h1 className="text-5xl leading-[1.04] font-semibold tracking-tight text-foreground sm:text-6xl">
            <SplitWords text={name} startMs={nameMs} />
          </h1>
        )}
        {tagline && (
          <p
            className="hero-enter-rise max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={enterDelay(taglineMs)}
          >
            {tagline}
          </p>
        )}
        {((ctaLabel && ctaUrl) || secondaryUrl) && (
          <div
            className="hero-enter-pop mt-1 flex flex-wrap justify-center gap-3 md:justify-start"
            style={enterDelay(ctaMs)}
          >
            {ctaLabel && ctaUrl && (
              <AppLink href={ctaUrl} variant="primary">
                {ctaLabel}
              </AppLink>
            )}
            {secondaryCtaLabel && secondaryUrl && (
              <AppLink href={secondaryUrl} variant="secondary">
                {secondaryCtaLabel}
              </AppLink>
            )}
          </div>
        )}
        {meta && (
          <p
            className="hero-enter-rise text-sm text-muted-foreground"
            style={enterDelay(metaMs)}
          >
            {meta}
          </p>
        )}
      </div>

      {photo && (
        <div
          className="hero-enter-photo mx-auto w-full max-w-[280px] flex-shrink-0 md:mx-0"
          style={enterDelay(photoMs)}
        >
          <Image
            src={photo}
            alt={name ? `Photo of ${name}` : "Profile photo"}
            width={560}
            height={700}
            className="aspect-[4/5] w-full rounded-2xl border border-border object-cover"
            priority
          />
        </div>
      )}
    </section>
  );
};
