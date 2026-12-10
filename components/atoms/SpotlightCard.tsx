"use client";

import type { MouseEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * A card with a soft accent glow that follows the pointer, and a small lift on
 * hover (see .spotlight-card in globals.css). The handler only moves two CSS
 * variables, so nothing re-renders as the pointer moves.
 */
export const SpotlightCard = ({ children, className }: SpotlightCardProps) => {
  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div className={cn("spotlight-card", className)} onMouseMove={onMouseMove}>
      {children}
    </div>
  );
};
