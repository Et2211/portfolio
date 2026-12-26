import Link from "next/link";
import React from "react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { getCvUrl, getNavigation, getSiteSettings } from "@/lib/content";
import type { NavSection } from "@/lib/content";

import { DropdownMenu } from "./DropdownMenu";
import { MobileMenu } from "./MobileMenu";

// Outside the cached fetcher, so a failed fetch renders an empty menu for
// this request only instead of being cached.
const loadNavigation = async (): Promise<NavSection[]> => {
  try {
    return await getNavigation();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching navigation:", error);
    return [];
  }
};

export const Navbar = async (): Promise<React.ReactElement> => {
  const sections = await loadNavigation();
  const cvUrl = await getCvUrl().catch(() => null);
  const { brandName } = await getSiteSettings();
  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <Link
            href="/"
            className="text-base font-semibold tracking-tight text-foreground transition-colors hover:text-muted-foreground"
          >
            {brandName}
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-2 md:flex">
            {sections.map((section) => (
              <DropdownMenu
                key={section.heading}
                trigger={section.heading}
                items={section.links}
              />
            ))}
            {cvUrl && (
              <a
                href={cvUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="mx-1 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Download CV
              </a>
            )}
            <ThemeToggle />
          </div>

          {/* Mobile nav */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <MobileMenu sections={sections} />
          </div>
        </div>
      </div>
    </nav>
  );
};
