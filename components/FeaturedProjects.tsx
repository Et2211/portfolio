import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import type { FeaturedProjectsBlock } from "@/types/blocks";

export const FeaturedProjects = ({
  heading,
  projects,
}: FeaturedProjectsBlock) => {
  if (!projects || projects.length === 0) {
    return null;
  }

  // Two or four projects pair up, so no card is left alone on a row.
  const columns = projects.length === 2 || projects.length === 4 ? 2 : 3;

  return (
    <section className="py-4">
      {heading && <SectionHeading>{heading}</SectionHeading>}
      <div
        className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
      >
        {projects.map((project, idx) => (
          <ProjectCard
            key={project._key ?? idx}
            project={project}
            columns={columns}
          />
        ))}
      </div>
    </section>
  );
};
