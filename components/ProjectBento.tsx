import { SectionHeading } from "@/components/atoms/SectionHeading";
import { SpotlightCard } from "@/components/atoms/SpotlightCard";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { ProjectFeature } from "@/components/molecules/ProjectFeature";
import type { ProjectBentoBlock } from "@/types/blocks";

// One column on phones, then up to three as space allows.
const TILE_COLUMNS: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
};

export const ProjectBento = ({ heading, projects }: ProjectBentoBlock) => {
  if (!projects || projects.length === 0) {
    return null;
  }

  const [featured, ...rest] = projects;

  return (
    <section>
      {heading && <SectionHeading eyebrow="Projects">{heading}</SectionHeading>}
      <div className="flex flex-col gap-5">
        {/* Large featured card */}
        <SpotlightCard className="overflow-hidden rounded-2xl border border-border">
          <ProjectFeature project={featured} layout="showcase" />
        </SpotlightCard>

        {/* Smaller tiles */}
        {rest.length > 0 && (
          <div
            className={`grid gap-5 ${TILE_COLUMNS[Math.min(rest.length, 3)]}`}
          >
            {rest.map((project, idx) => (
              <ProjectCard
                key={project._key ?? idx}
                project={project}
                compact
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
