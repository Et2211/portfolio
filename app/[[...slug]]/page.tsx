import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DynamicComponentRenderer } from "@/components/DynamicComponentRenderer";
import { getPageByUrl, getPageUrls } from "@/lib/content";
import { slugToUrl, urlToSlug } from "@/lib/routes";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

// The page can't render anything until it knows the URL, so a navigation that
// waits for it is expected rather than a problem to report.
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const page = await getPageByUrl(slugToUrl((await params).slug));
  if (!page?.heading) {
    return {};
  }
  return {
    title: page.heading,
    openGraph: { title: page.heading },
  };
}

export default async function CmsPage({ params }: PageProps) {
  const page = await getPageByUrl(slugToUrl((await params).slug));

  if (!page) {
    notFound();
  }

  // A hero that carries the name is the page's headline, so the page heading
  // would repeat it.
  const firstBlock = page.pageComponents?.[0]?.component?.[0];
  const heroHasName = firstBlock?._type === "heroPanel" && !!firstBlock.name;

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto pt-10 pb-6">
        {page.heading && !heroHasName && (
          <h1 className="mb-10 text-center text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-left">
            {page.heading}
          </h1>
        )}

        {page.pageComponents?.length ? (
          <DynamicComponentRenderer components={page.pageComponents} />
        ) : (
          <div className="prose max-w-none dark:prose-invert">
            <p className="text-zinc-600 dark:text-zinc-400">
              No content available for this page.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

// Prerender every CMS page at build time.
export async function generateStaticParams() {
  try {
    const urls = await getPageUrls();
    // Cache Components fails the build on an empty list, which a new dataset
    // would give. Prerender the home URL so it can still be deployed.
    return (urls.length ? urls : ["/"]).map((url) => ({
      slug: urlToSlug(url),
    }));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    // eslint-disable-next-line no-console
    console.error(
      "\n❌ Failed to generate static params for pages:\n",
      message,
    );
    // Pages will still render on demand; don't fail the build.
    return [];
  }
}
