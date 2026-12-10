import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  /** "tag" = compact project tag. "skill" = larger skill pill (with border). */
  variant?: "tag" | "skill";
  /** On a card that is dark in both themes. */
  onDark?: boolean;
}

export const Badge = ({
  children,
  variant = "tag",
  onDark = false,
}: BadgeProps) => {
  if (onDark) {
    return (
      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-zinc-300">
        {children}
      </span>
    );
  }
  if (variant === "skill") {
    return (
      <span className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground">
        {children}
      </span>
    );
  }
  return (
    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
      {children}
    </span>
  );
};
