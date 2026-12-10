import type { ComponentType } from "react";
import { Fragment } from "react";

import type {
  DynamicComponentBlock,
  DynamicComponentWithBuiltUrls,
  GridLayoutBlock,
} from "@/types/blocks";

import { AboutSection } from "./AboutSection";
import { Carousel } from "./Carousel";
import { ContactSection } from "./ContactSection";
import { CtaButton } from "./CtaButton";
import { CvDownload } from "./CvDownload";
import { ExperienceList } from "./ExperienceList";
import { FeatureAccordion } from "./FeatureAccordion";
import { FeaturedProjects } from "./FeaturedProjects";
import { Grid } from "./Grid";
import { HeroPanel } from "./HeroPanel";
import { ImageWithDescription } from "./ImageWithDescription";
import { NumberedSteps } from "./NumberedSteps";
import { PhotoCards } from "./PhotoCards";
import { ProjectBento } from "./ProjectBento";
import { ProjectShowcase } from "./ProjectShowcase";
import { ProjectSpotlight } from "./ProjectSpotlight";
import { ScrollReveal } from "./ScrollReveal";
import { SkillGroups } from "./SkillGroups";
import { SkillsBar } from "./SkillsBar";
import { SkillsGlobe } from "./SkillsGlobe";
import { StatsBanner } from "./StatsBanner";
import { StrengthsSection } from "./StrengthsSection";
import { SystemArchitecture } from "./SystemArchitecture";
import { TechStack } from "./TechStack";
import { TestimonialsSection } from "./TestimonialsSection";
import { TextSection } from "./TextSection";
import { Timeline } from "./Timeline";

type BlockType = DynamicComponentBlock["_type"];
type BlockOf<T extends BlockType> = Extract<
  DynamicComponentBlock,
  { _type: T }
>;

// A grid's cells are themselves page-builder sections.
const GridBlock = (block: GridLayoutBlock) => (
  <Grid
    {...block}
    renderItem={(item, idx) => (
      <DynamicComponentRenderer key={item._key ?? idx} components={[item]} />
    )}
  />
);

/**
 * Which component renders each Sanity block type. Every block component
 * takes its block's fields as props. Typed so that adding a block type to
 * the schema (and so to DynamicComponentBlock) fails to compile until it's
 * mapped here, and each component must accept its own block's shape.
 */
const BLOCK_COMPONENTS: { [T in BlockType]: ComponentType<BlockOf<T>> } = {
  aboutSection: AboutSection,
  carousel: Carousel,
  contactSection: ContactSection,
  ctaButton: CtaButton,
  cvDownload: CvDownload,
  experienceList: ExperienceList,
  featureAccordion: FeatureAccordion,
  featuredProjects: FeaturedProjects,
  gridLayout: GridBlock,
  heroPanel: HeroPanel,
  imageWithDescription: ImageWithDescription,
  numberedSteps: NumberedSteps,
  photoCards: PhotoCards,
  projectBento: ProjectBento,
  projectShowcase: ProjectShowcase,
  projectSpotlight: ProjectSpotlight,
  skillGroups: SkillGroups,
  skillsBar: SkillsBar,
  skillsGlobe: SkillsGlobe,
  statsBanner: StatsBanner,
  strengthsSection: StrengthsSection,
  systemArchitecture: SystemArchitecture,
  techStack: TechStack,
  testimonialsSection: TestimonialsSection,
  textSection: TextSection,
  timeline: Timeline,
};

const renderBlock = (block: DynamicComponentBlock) => {
  // TypeScript can't correlate the union's `_type` with the mapped entry, so
  // widen here; BLOCK_COMPONENTS' type guarantees the pairing is right.
  // Own-property check: CMS data could name something inherited from
  // Object.prototype ("constructor", "toString"), which must not resolve.
  const Component = (
    Object.hasOwn(BLOCK_COMPONENTS, block._type)
      ? BLOCK_COMPONENTS[block._type]
      : undefined
  ) as ComponentType<DynamicComponentBlock> | undefined;
  // Unknown types can still arrive from the CMS at runtime (e.g. a schema
  // change deployed before the site), so skip rather than crash.
  return Component ? <Component {...block} /> : null;
};

interface DynamicComponentRendererProps {
  components: DynamicComponentWithBuiltUrls[];
  /** Vertical spacing between sections. */
  className?: string;
}

export const DynamicComponentRenderer = ({
  components,
  className = "space-y-20 md:space-y-28",
}: DynamicComponentRendererProps) => {
  if (!components?.length) {
    return null;
  }

  return (
    <div className={className}>
      {components.map((section, index) => {
        // Studio validation allows exactly one block per section.
        const block = section.component?.[0];
        if (!block) {
          return null;
        }

        const content = renderBlock(block);
        // Unknown block type: skip the whole section, so it doesn't leave an
        // empty (but spaced) reveal wrapper behind.
        if (!content) {
          return null;
        }

        const key = block._key || index;

        // The first block is usually above the fold (and often the LCP
        // element), so render it straight away instead of revealing it.
        if (index === 0) {
          return <Fragment key={key}>{content}</Fragment>;
        }

        return (
          <ScrollReveal key={key} delay={Math.min(index * 80, 320)}>
            {content}
          </ScrollReveal>
        );
      })}
    </div>
  );
};
