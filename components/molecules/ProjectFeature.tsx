import { PortableText } from "@portabletext/react";
import Image from "next/image";

import { RichText } from "@/components/atoms/RichText";
import { ProjectLinks } from "@/components/molecules/ProjectLinks";
import { TagList } from "@/components/molecules/TagList";
import { TrackMapVisual } from "@/components/molecules/TrackMapVisual";
import type { FeaturedProject } from "@/types/blocks";

// Class names are spelled out in full so Tailwind can find them.
const LAYOUTS = {
  /** Side by side from `sm`. */
  compact: {
    row: "sm:flex-row",
    image: "sm:aspect-auto sm:min-h-[260px] sm:w-1/2",
    sizes: "(max-width: 640px) 100vw, 50vw",
    body: "gap-3 p-6",
    title: "text-lg",
  },
  /** Side by side from `lg` (ProjectSpotlight). */
  spacious: {
    row: "lg:flex-row",
    image: "lg:aspect-auto lg:min-h-[300px] lg:w-1/2",
    sizes: "(max-width: 1024px) 100vw, 50vw",
    body: "gap-4 p-6 lg:p-8",
    title: "text-xl",
  },
};

/**
 * The large featured card: always dark, text beside a visual (a screenshot,
 * or the animated track map). ProjectBento's first project.
 */
const Showcase = ({ project }: { project: FeaturedProject }) => (
  <div className="flex flex-col bg-[#0e1116] text-zinc-100 lg:flex-row">
    <div className="flex flex-1 flex-col justify-center gap-5 p-8 lg:p-12">
      <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
        Featured{project.liveUrl ? " · Live" : ""}
      </p>
      {project.title && (
        <h3 className="text-3xl font-semibold tracking-tight">
          {project.title}
        </h3>
      )}
      {project.description && project.description.length > 0 && (
        <div className="space-y-3 text-base leading-relaxed text-zinc-300">
          <PortableText value={project.description} />
        </div>
      )}
      <TagList tags={project.tags} onDark limit={4} />
      <ProjectLinks
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
        moreInfoUrl={project.moreInfoUrl}
        onDark
        className="mt-2"
      />
    </div>
    <div className="flex items-center justify-center bg-[#141821] p-6 lg:w-1/2 lg:p-8">
      {project.visual === "trackMap" ? (
        <TrackMapVisual />
      ) : (
        project.image && (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10">
            <Image
              src={project.image}
              alt={project.title ?? "Project screenshot"}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        )
      )}
    </div>
  </div>
);

/** A project's image beside its title, tags, description and links. */
export const ProjectFeature = ({
  project,
  layout,
}: {
  project: FeaturedProject;
  layout: keyof typeof LAYOUTS | "showcase";
}) => {
  if (layout === "showcase") {
    return <Showcase project={project} />;
  }
  const styles = LAYOUTS[layout];

  return (
    <div className={`flex flex-col ${styles.row}`}>
      {project.image && (
        <div className={`relative aspect-video w-full ${styles.image}`}>
          <Image
            src={project.image}
            alt={project.title ?? "Project screenshot"}
            fill
            className="object-cover object-top"
            sizes={styles.sizes}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col ${styles.body}`}>
        {project.title && (
          <h3 className={`${styles.title} font-semibold text-foreground`}>
            {project.title}
          </h3>
        )}
        <TagList tags={project.tags} />
        {project.description && project.description.length > 0 && (
          <RichText>
            <PortableText value={project.description} />
          </RichText>
        )}
        <ProjectLinks
          liveUrl={project.liveUrl}
          githubUrl={project.githubUrl}
          moreInfoUrl={project.moreInfoUrl}
          className="mt-auto"
        />
      </div>
    </div>
  );
};
