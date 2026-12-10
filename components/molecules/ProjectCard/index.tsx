import { PortableText } from "@portabletext/react";
import Image from "next/image";

import { RichText } from "@/components/atoms/RichText";
import { SpotlightCard } from "@/components/atoms/SpotlightCard";
import { ProjectLinks } from "@/components/molecules/ProjectLinks";
import { TagList } from "@/components/molecules/TagList";
import type { FeaturedProject } from "@/types/blocks";

interface ProjectCardProps {
  project: FeaturedProject;
  /** compact: tighter padding, a shorter description, smaller links */
  compact?: boolean;
  /** Widest column count of the surrounding grid, used to size the image */
  columns?: 2 | 3;
}

export const ProjectCard = ({
  project,
  compact = false,
  columns = 3,
}: ProjectCardProps) => (
  <SpotlightCard className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
    {project.image && (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
        <Image
          src={project.image}
          alt={project.title ?? "Project screenshot"}
          fill
          className="object-cover object-top"
          sizes={
            compact
              ? "(max-width: 640px) 100vw, 33vw"
              : columns === 2
                ? "(max-width: 640px) 100vw, (max-width: 1140px) 50vw, 560px"
                : "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
          }
        />
      </div>
    )}

    <div className={`flex flex-1 flex-col gap-3 ${compact ? "p-6" : "p-6"}`}>
      {project.title && (
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
      )}
      {project.description && project.description.length > 0 && (
        <RichText className={compact ? "line-clamp-3" : ""}>
          <PortableText value={project.description} />
        </RichText>
      )}
      <TagList tags={project.tags} compact={compact} limit={4} />
      <ProjectLinks
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
        moreInfoUrl={project.moreInfoUrl}
        size={compact ? "xs" : "sm"}
        className="mt-auto pt-2"
      />
    </div>
  </SpotlightCard>
);
