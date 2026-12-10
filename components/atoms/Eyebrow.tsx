import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small uppercase mono label above a group of content. */
export const Eyebrow = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p
    className={cn(
      "font-mono text-xs tracking-wider text-muted-foreground uppercase",
      className,
    )}
  >
    {children}
  </p>
);
