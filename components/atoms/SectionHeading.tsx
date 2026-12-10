import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  children: ReactNode;
  /** Small mono label above the heading. */
  eyebrow?: string | null;
  align?: "start" | "center";
  className?: string;
}

export const SectionHeading = ({
  children,
  eyebrow,
  align = "start",
  className,
}: SectionHeadingProps) => (
  <div
    className={cn(
      "mb-8 flex flex-col items-center gap-3 text-center md:items-start md:text-left",
      align === "center" && "md:items-center md:text-center",
      className,
    )}
  >
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
      {children}
    </h2>
  </div>
);
