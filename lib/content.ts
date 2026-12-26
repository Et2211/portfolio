// Cached content fetchers. Everything is cached for days and invalidated on
// demand by the Sanity webhook via the tags in ./cacheTags.

import { cacheLife, cacheTag } from "next/cache";

import type { Footer, Page } from "@/types/generated/sanity";

import { GLOBAL_TAG, PAGES_TAG } from "./cacheTags";
import {
  FOOTER_QUERY,
  NAVIGATION_QUERY,
  PAGE_BY_URL_QUERY,
  PAGE_URLS_QUERY,
  SITE_SETTINGS_QUERY,
} from "./queries";
import { buildImageUrls, fetchSanity } from "./sanity";

export async function getPageByUrl(url: string) {
  "use cache";
  cacheLife("days");
  cacheTag(PAGES_TAG);
  const page = await fetchSanity<Page | null>(PAGE_BY_URL_QUERY, { url });
  // Resolve image URLs on the server so client components get plain strings.
  return page ? buildImageUrls(page) : null;
}

/** URL paths of every CMS page, e.g. ["/", "/career/rac"]. */
export async function getPageUrls(): Promise<string[]> {
  return await fetchSanity<string[]>(PAGE_URLS_QUERY);
}

export async function getFooter() {
  "use cache";
  cacheLife("days");
  cacheTag(GLOBAL_TAG);
  const footer = await fetchSanity<Pick<Footer, "components"> | null>(
    FOOTER_QUERY,
  );
  return footer ? buildImageUrls(footer) : null;
}

/** The CV file's URL, taken from the footer's CV block so there is one source. */
export async function getCvUrl(): Promise<string | null> {
  const footer = await getFooter();
  for (const section of footer?.components ?? []) {
    for (const block of section.component ?? []) {
      // `fileUrl` is projected by the GROQ query, not part of the schema type.
      const { _type, fileUrl } = block as { _type: string; fileUrl?: string };
      if (_type === "cvDownload" && fileUrl) {
        return fileUrl;
      }
    }
  }
  return null;
}

export type SiteSettings = {
  brandName: string;
  siteTitle: string;
  description: string;
};

/** Used for any field the CMS leaves empty. */
const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: "Etienne Sharkey",
  siteTitle: "Portfolio",
  description: "My personal portfolio website",
};

async function getCmsSiteSettings() {
  "use cache";
  cacheLife("days");
  cacheTag(GLOBAL_TAG);
  return await fetchSanity<Partial<SiteSettings> | null>(SITE_SETTINGS_QUERY);
}

// The catch is outside the cached fetcher, so a failed fetch falls back to the
// defaults for this request only instead of caching them.
export async function getSiteSettings(): Promise<SiteSettings> {
  const settings = await getCmsSiteSettings().catch((error: unknown) => {
    // eslint-disable-next-line no-console
    console.error("Error fetching site settings:", error);
    return null;
  });
  return {
    brandName: settings?.brandName || DEFAULT_SITE_SETTINGS.brandName,
    siteTitle: settings?.siteTitle || DEFAULT_SITE_SETTINGS.siteTitle,
    description: settings?.description || DEFAULT_SITE_SETTINGS.description,
  };
}

export type NavLink = { label: string; href: string };
export type NavSection = { heading: string; links: NavLink[] };

type NavigationResult = Array<{
  heading: string | null;
  links: Array<{ label: string | null; href: string | null }> | null;
}> | null;

// Errors are thrown rather than caught here: a caught error inside
// "use cache" would cache the fallback (e.g. an empty menu) for days.
export async function getNavigation(): Promise<NavSection[]> {
  "use cache";
  cacheLife("days");
  cacheTag(GLOBAL_TAG);
  const groups = await fetchSanity<NavigationResult>(NAVIGATION_QUERY);
  return (groups ?? []).map((group) => ({
    heading: group.heading ?? "",
    links: (group.links ?? []).map((link) => ({
      label: link.label ?? "",
      href: link.href ?? "#",
    })),
  }));
}
