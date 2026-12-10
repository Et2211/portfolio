import Link from "next/link";
import type { ReactNode } from "react";

import { externalLinkProps } from "@/lib/links";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-[opacity,box-shadow] duration-200",
  secondary:
    "inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent-vivid hover:text-accent-vivid",
  text: "font-medium text-accent-vivid underline-offset-4 hover:underline",
};

interface AppLinkProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  className?: string;
}

export const AppLink = ({
  href,
  children,
  variant = "secondary",
  className,
}: AppLinkProps) => (
  <Link
    href={href}
    className={cn(VARIANTS[variant], className)}
    {...externalLinkProps(href)}
  >
    {children}
  </Link>
);
