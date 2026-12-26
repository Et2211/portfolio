import type {
  SanityReference,
  SanityKeyedReference,
  SanityAsset,
  SanityImage,
  SanityFile,
  SanityGeoPoint,
  SanityBlock,
  SanityDocument,
  SanityImageCrop,
  SanityImageHotspot,
  SanityKeyed,
  SanityImageAsset,
  SanityImageMetadata,
  SanityImageDimensions,
  SanityImagePalette,
  SanityImagePaletteSwatch,
} from "sanity-codegen";

export type {
  SanityReference,
  SanityKeyedReference,
  SanityAsset,
  SanityImage,
  SanityFile,
  SanityGeoPoint,
  SanityBlock,
  SanityDocument,
  SanityImageCrop,
  SanityImageHotspot,
  SanityKeyed,
  SanityImageAsset,
  SanityImageMetadata,
  SanityImageDimensions,
  SanityImagePalette,
  SanityImagePaletteSwatch,
};

/**
 * Navigation
 *
 *
 */
export interface Navigation extends SanityDocument {
  _type: "navigation";

  /**
   * Nav Groups — `array`
   *
   *
   */
  navGroups?: Array<SanityKeyed<NavGroup>>;
}

/**
 * Page
 *
 *
 */
export interface Page extends SanityDocument {
  _type: "page";

  /**
   * Heading — `string`
   *
   *
   */
  heading?: string;

  /**
   * URL — `string`
   *
   *
   */
  url?: string;

  /**
   * Page Components — `array`
   *
   *
   */
  pageComponents?: Array<SanityKeyed<DynamicComponent>>;
}

/**
 * Footer
 *
 *
 */
export interface Footer extends SanityDocument {
  _type: "footer";

  /**
   * Components — `array`
   *
   * Components rendered in the site footer on every page.
   */
  components?: Array<SanityKeyed<DynamicComponent>>;
}

/**
 * Site Settings
 *
 *
 */
export interface SiteSettings extends SanityDocument {
  _type: "siteSettings";

  /**
   * Brand Name — `string`
   *
   * Shown top left in the navigation bar.
   */
  brandName?: string;

  /**
   * Site Title — `string`
   *
   * Browser tab title. Pages show as "Page heading | Site title".
   */
  siteTitle?: string;

  /**
   * Description — `text`
   *
   * Used by search engines and link previews.
   */
  description?: string;
}

export type NavGroup = {
  _type: "navGroup";
  /**
   * Nav Header — `string`
   *
   *
   */
  navHeader?: string;

  /**
   * Nav List — `array`
   *
   *
   */
  navList?: Array<SanityKeyed<NavItem>>;
};

export type NavItem = {
  _type: "navItem";
  /**
   * Nav Title — `string`
   *
   *
   */
  navTitle?: string;

  /**
   * Page — `reference`
   *
   *
   */
  page?: SanityReference<Page>;

  /**
   * External URL — `url`
   *
   * Optional: Use for external links. Leave blank for internal pages.
   */
  externalUrl?: string;
};

export type Timeline = {
  _type: "timeline";
  /**
   * Heading — `string`
   *
   * For identifying this timeline in the CMS.
   */
  heading?: string;

  /**
   * Items — `array`
   *
   *
   */
  items?: Array<SanityKeyed<TimelineItem>>;
};

export type TimelineItem = {
  _type: "timelineItem";
  /**
   * Title — `string`
   *
   *
   */
  title?: string;

  /**
   * Image — `image`
   *
   *
   */
  image?: {
    _type: "image";
    asset: SanityReference<SanityImageAsset>;
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
  };

  /**
   * Description — `array`
   *
   *
   */
  description?: Array<SanityKeyed<SanityBlock>>;

  /**
   * Start Date — `date`
   *
   *
   */
  startDate?: string;

  /**
   * Finish Date — `date`
   *
   *
   */
  finishDate?: string;
};

export type ImageWithDescription = {
  _type: "imageWithDescription";
  /**
   * Heading — `string`
   *
   * For identifying this image block in the CMS.
   */
  heading?: string;

  /**
   * Icon (simple-icons key) — `string`
   *
   * Use a simple-icons key instead of an image, e.g. "react", "typescript", "nodedotjs". See https://simpleicons.org/. Leave blank to use an image.
   */
  icon?: string;

  /**
   * Image — `image`
   *
   * Upload an image. Ignored if an Icon key is set.
   */
  image?: {
    _type: "image";
    asset: SanityReference<SanityImageAsset>;
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
  };

  /**
   * Description — `array`
   *
   * A short description below the image.
   */
  description?: Array<SanityKeyed<SanityBlock>>;

  /**
   * Text Position — `string`
   *
   * Position of the text relative to the image.
   */
  textPosition?: "above" | "below" | "before" | "after";
};

export type DynamicComponent = {
  _type: "dynamicComponent";
  /**
   * Heading — `string`
   *
   * For identifying this dynamic component in the CMS.
   */
  heading?: string;

  /**
   * Component — `array`
   *
   *
   */
  component?: Array<
    | SanityKeyed<Timeline>
    | SanityKeyed<ImageWithDescription>
    | SanityKeyed<Carousel>
    | SanityKeyed<SystemArchitecture>
    | SanityKeyed<HeroPanel>
    | SanityKeyed<SkillsBar>
    | SanityKeyed<FeaturedProjects>
    | SanityKeyed<StatsBanner>
    | SanityKeyed<AboutSection>
    | SanityKeyed<TestimonialsSection>
    | SanityKeyed<ContactSection>
    | SanityKeyed<TechStack>
    | SanityKeyed<FeatureAccordion>
    | SanityKeyed<GridLayout>
    | SanityKeyed<SkillsGlobe>
    | SanityKeyed<CtaButton>
    | SanityKeyed<ProjectSpotlight>
    | SanityKeyed<ProjectBento>
    | SanityKeyed<CvDownload>
    | SanityKeyed<ProjectShowcase>
    | SanityKeyed<PhotoCards>
    | SanityKeyed<StrengthsSection>
    | SanityKeyed<ExperienceList>
    | SanityKeyed<SkillGroups>
    | SanityKeyed<TextSection>
    | SanityKeyed<NumberedSteps>
  >;
};

export type Carousel = {
  _type: "carousel";
  /**
   * Heading — `string`
   *
   * For identifying this carousel in the CMS.
   */
  heading?: string;

  /**
   * Carousel Items — `array`
   *
   *
   */
  items?: Array<SanityKeyed<ImageWithDescription> | SanityKeyed<Timeline>>;

  /**
   * Show Navigation Dots — `boolean`
   *
   *
   */
  showDots?: boolean;

  /**
   * Autoplay — `boolean`
   *
   *
   */
  autoplay?: boolean;

  /**
   * Autoplay Interval (ms) — `number`
   *
   *
   */
  interval?: number;
};

export type SystemArchitecture = {
  _type: "systemArchitecture";
  /**
   * Heading — `string`
   *
   * For identifying this component in the CMS.
   */
  heading?: string;

  /**
   * Primary Flow Legend Label — `string`
   *
   * Label shown in the legend for the primary (blue animated) edge. E.g. "CMS data flow" or "Primary flow (B2B onboarding)".
   */
  primaryFlowLabel?: string;

  /**
   * Nodes — `array`
   *
   * The system components to display as nodes.
   */
  nodes?: Array<SanityKeyed<ArchNode>>;

  /**
   * Edges — `array`
   *
   * Connections between nodes.
   */
  edges?: Array<SanityKeyed<ArchEdge>>;
};

export type ArchNode = {
  _type: "archNode";
  /**
   * Node ID — `string`
   *
   * Unique identifier (e.g. "nextjs-frontend"). Used to connect edges.
   */
  nodeId?: string;

  /**
   * Label — `string`
   *
   * Display name on the node.
   */
  label?: string;

  /**
   * Tier — `string`
   *
   * Controls vertical positioning in the diagram.
   */
  tier?:
    | "frontend"
    | "bff"
    | "services"
    | "data"
    | "content"
    | "infra"
    | "observability";

  /**
   * Description — `text`
   *
   * Shown in the detail panel when clicking the node.
   */
  description?: string;

  /**
   * Tech Used — `array`
   *
   * List of technologies (e.g. "Next.js", "TypeScript").
   */
  techUsed?: Array<SanityKeyed<string>>;
};

export type ArchEdge = {
  _type: "archEdge";
  /**
   * Edge ID — `string`
   *
   * Unique identifier for this connection.
   */
  edgeId?: string;

  /**
   * Source Node ID — `string`
   *
   * The nodeId of the source node.
   */
  sourceId?: string;

  /**
   * Target Node ID — `string`
   *
   * The nodeId of the target node.
   */
  targetId?: string;

  /**
   * Edge Label — `string`
   *
   * Optional label shown on the connection arrow.
   */
  label?: string;

  /**
   * Variant — `string`
   *
   * Visual style: default (grey), primary (blue animated — main request flow), error (red dashed — failure/fallback path).
   */
  variant?: "default" | "primary" | "error";
};

export type HeroPanel = {
  _type: "heroPanel";
  /**
   * Name — `string`
   *
   * Shown as the page headline. When set, the page heading above the hero is hidden.
   */
  name?: string;

  /**
   * Eyebrow — `string`
   *
   * Small label above the name, e.g. "Senior Software Engineer · Bristol, UK".
   */
  eyebrow?: string;

  /**
   * Availability Note — `string`
   *
   * Optional status chip, e.g. "Open to new opportunities". Leave blank to hide it.
   */
  availability?: string;

  /**
   * Role / Title — `string`
   *
   * e.g. "Senior Software Engineer"
   */
  role?: string;

  /**
   * Tagline — `text`
   *
   * A short sentence summarising what you do.
   */
  tagline?: string;

  /**
   * Photo — `image`
   *
   *
   */
  photo?: {
    _type: "image";
    asset: SanityReference<SanityImageAsset>;
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
  };

  /**
   * Image Position — `string`
   *
   * Which side the photo appears on (desktop layout).
   */
  imagePosition?: "left" | "right";

  /**
   * CTA Button Label — `string`
   *
   * e.g. "View my work"
   */
  ctaLabel?: string;

  /**
   * CTA Button URL — `string`
   *
   * Relative path or absolute URL the CTA button links to.
   */
  ctaUrl?: string;

  /**
   * Second Button Label — `string`
   *
   * Optional second button, e.g. "Download CV".
   */
  secondaryCtaLabel?: string;

  /**
   * Second Button URL — `string`
   *
   * Leave blank to use the CV file from the footer.
   */
  secondaryCtaUrl?: string;

  /**
   * Meta Line — `string`
   *
   * Small line under the buttons, e.g. "Over 8 years across defence, digital health and ecommerce".
   */
  meta?: string;
};

export type SkillsBar = {
  _type: "skillsBar";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Skills — `array`
   *
   *
   */
  skills?: Array<SanityKeyed<SkillItem>>;
};

export type SkillItem = {
  _type: "skillItem";
  /**
   * Name — `string`
   *
   *
   */
  name?: string;

  /**
   * Category — `string`
   *
   * Optional grouping label, e.g. "Frontend", "Infrastructure".
   */
  category?: string;
};

export type SkillsGlobe = {
  _type: "skillsGlobe";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Rotation Speed — `number`
   *
   * Globe rotation speed. Default is 0.3. Higher = faster.
   */
  rotationSpeed?: number;

  /**
   * Skills — `array`
   *
   *
   */
  skills?: Array<SanityKeyed<SkillGlobeItem>>;
};

export type SkillGlobeItem = {
  _type: "skillGlobeItem";
  /**
   * Name — `string`
   *
   * Display name, e.g. "React"
   */
  name?: string;

  /**
   * Icon Key — `string`
   *
   * simple-icons key, e.g. "react", "typescript", "nodedotjs". See https://simpleicons.org/
   */
  icon?: string;

  /**
   * URL (optional) — `url`
   *
   * Link to open when this skill is clicked.
   */
  url?: string;

  /**
   * Description — `text`
   *
   * Short description shown in the detail panel when this skill is clicked.
   */
  description?: string;
};

export type FeaturedProjects = {
  _type: "featuredProjects";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Projects — `array`
   *
   *
   */
  projects?: Array<SanityKeyed<FeaturedProject>>;
};

export type FeaturedProject = {
  _type: "featuredProject";
  /**
   * Title — `string`
   *
   *
   */
  title?: string;

  /**
   * Description — `array`
   *
   *
   */
  description?: Array<SanityKeyed<SanityBlock>>;

  /**
   * Screenshot / Thumbnail — `image`
   *
   *
   */
  image?: {
    _type: "image";
    asset: SanityReference<SanityImageAsset>;
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
  };

  /**
   * Tags — `array`
   *
   * e.g. "Next.js", "TypeScript", "Kubernetes"
   */
  tags?: Array<SanityKeyed<string>>;

  /**
   * Live URL — `string`
   *
   *
   */
  liveUrl?: string;

  /**
   * GitHub URL — `string`
   *
   *
   */
  githubUrl?: string;

  /**
   * Demo Video — `file`
   *
   * A short silent loop of the app (a few MB at most). Used by the Project Showcase; the screenshot is its poster.
   */
  video?: { _type: "file"; asset: SanityReference<any> };

  /**
   * Spotlight Seconds — `number`
   *
   * Overrides the showcase default for this project. Leave blank to use the default.
   */
  spotlightSeconds?: number;

  /**
   * Featured Visual — `string`
   *
   * Only used when this is the featured (first) project in a Project Bento.
   */
  visual?: "image" | "trackMap";

  /**
   * More Info URL — `string`
   *
   * Link to a detailed project page (e.g. /projects/portfolio)
   */
  moreInfoUrl?: string;
};

export type ProjectSpotlight = {
  _type: "projectSpotlight";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Projects — `array`
   *
   * Projects to cycle through. Use prev/next arrows on the frontend.
   */
  projects?: Array<SanityKeyed<FeaturedProject>>;
};

export type ProjectBento = {
  _type: "projectBento";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Projects — `array`
   *
   * First project is featured large. Remaining projects appear as smaller tiles.
   */
  projects?: Array<SanityKeyed<FeaturedProject>>;
};

export type StatsBanner = {
  _type: "statsBanner";
  /**
   * Stats — `array`
   *
   *
   */
  stats?: Array<SanityKeyed<StatItem>>;
};

export type StatItem = {
  _type: "statItem";
  /**
   * Value — `string`
   *
   * e.g. "8+" or "3"
   */
  value?: string;

  /**
   * Label — `string`
   *
   * e.g. "Years experience"
   */
  label?: string;
};

export type AboutSection = {
  _type: "aboutSection";
  /**
   * Photo — `image`
   *
   *
   */
  photo?: {
    _type: "image";
    asset: SanityReference<SanityImageAsset>;
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
  };

  /**
   * Bio — `array`
   *
   * Rich text bio.
   */
  bio?: Array<SanityKeyed<SanityBlock>>;

  /**
   * Links — `array`
   *
   * External profile links shown below the bio.
   */
  links?: Array<SanityKeyed<AboutLink>>;
};

export type AboutLink = {
  _type: "aboutLink";
  /**
   * Label — `string`
   *
   * e.g. "GitHub", "LinkedIn", "Download CV"
   */
  label?: string;

  /**
   * URL — `string`
   *
   *
   */
  url?: string;
};

export type TestimonialsSection = {
  _type: "testimonialsSection";
  /**
   * Heading — `string`
   *
   *
   */
  heading?: string;

  /**
   * Testimonials — `array`
   *
   *
   */
  testimonials?: Array<SanityKeyed<TestimonialItem>>;
};

export type TestimonialItem = {
  _type: "testimonialItem";
  /**
   * Quote — `text`
   *
   *
   */
  quote?: string;

  /**
   * Author — `string`
   *
   *
   */
  author?: string;

  /**
   * Role — `string`
   *
   * Author's job title.
   */
  role?: string;

  /**
   * Company — `string`
   *
   *
   */
  company?: string;
};

export type ContactSection = {
  _type: "contactSection";
  /**
   * Heading — `string`
   *
   *
   */
  heading?: string;

  /**
   * Intro — `array`
   *
   * Short intro text above the contact links.
   */
  intro?: Array<SanityKeyed<SanityBlock>>;

  /**
   * Email — `string`
   *
   *
   */
  email?: string;

  /**
   * GitHub URL — `string`
   *
   *
   */
  githubUrl?: string;

  /**
   * LinkedIn URL — `string`
   *
   *
   */
  linkedinUrl?: string;
};

export type TechStack = {
  _type: "techStack";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Groups — `array`
   *
   *
   */
  groups?: Array<SanityKeyed<TechStackGroup>>;
};

export type TechStackGroup = {
  _type: "techStackGroup";
  /**
   * Group Name — `string`
   *
   * e.g. "Frontend", "CMS", "Infrastructure"
   */
  groupName?: string;

  /**
   * Description — `text`
   *
   * Optional: explain why this group of tech was chosen.
   */
  description?: string;

  /**
   * Items — `array`
   *
   * List of technologies in this group.
   */
  items?: Array<SanityKeyed<string>>;
};

export type FeatureAccordion = {
  _type: "featureAccordion";
  /**
   * Heading — `string`
   *
   * For identifying this component in the CMS.
   */
  heading?: string;

  /**
   * Items — `array`
   *
   *
   */
  items?: Array<SanityKeyed<FeatureItem>>;
};

export type FeatureItem = {
  _type: "featureItem";
  /**
   * Title — `string`
   *
   *
   */
  title?: string;

  /**
   * Summary — `string`
   *
   * One-line description shown in the collapsed state.
   */
  summary?: string;

  /**
   * Detail — `text`
   *
   * Expanded detail shown when the item is clicked open.
   */
  detail?: string;

  /**
   * Image — `image`
   *
   * Optional image displayed below the detail text.
   */
  image?: {
    _type: "image";
    asset: SanityReference<SanityImageAsset>;
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
  };
};

export type GridLayout = {
  _type: "gridLayout";
  /**
   * Columns — `number`
   *
   * Number of columns in the grid.
   */
  cols?: number;

  /**
   * Items — `array`
   *
   * Components to fill the grid cells, left-to-right then top-to-bottom.
   */
  items?: Array<SanityKeyed<DynamicComponent>>;
};

export type CtaButton = {
  _type: "ctaButton";
  /**
   * Label — `string`
   *
   *
   */
  label?: string;

  /**
   * URL — `url`
   *
   *
   */
  url?: string;

  /**
   * Variant — `string`
   *
   *
   */
  variant?: "primary" | "secondary";
};

export type CvDownload = {
  _type: "cvDownload";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Button Label — `string`
   *
   *
   */
  label?: string;

  /**
   * CV File — `file`
   *
   * Upload a PDF of your CV.
   */
  file?: { _type: "file"; asset: SanityReference<any> };
};

export type ProjectShowcase = {
  _type: "projectShowcase";
  /**
   * Heading — `string`
   *
   *
   */
  heading?: string;

  /**
   * Seconds per project — `number`
   *
   * How long each project stays in the spotlight before the next one. A project can override this.
   */
  defaultSeconds?: number;

  /**
   * Where the other projects sit — `string`
   *
   * The projects not in the spotlight sit behind it like a deck of cards.
   */
  stackDirection?: "side" | "top";

  /**
   * Projects — `array`
   *
   * Shown one at a time, in order. A video, if set, plays in place of the screenshot (the screenshot is its poster).
   */
  projects?: Array<SanityKeyed<FeaturedProject>>;
};

export type PhotoCards = {
  _type: "photoCards";
  /**
   * Eyebrow — `string`
   *
   *
   */
  eyebrow?: string;

  /**
   * Heading — `string`
   *
   *
   */
  heading?: string;

  /**
   * Intro — `text`
   *
   *
   */
  intro?: string;

  /**
   * Cards — `array`
   *
   * Works best with four.
   */
  items?: Array<SanityKeyed<PhotoCardItem>>;
};

export type PhotoCardItem = {
  _type: "photoCardItem";
  /**
   * Photo — `image`
   *
   *
   */
  image?: {
    _type: "image";
    asset: SanityReference<SanityImageAsset>;
    crop?: SanityImageCrop;
    hotspot?: SanityImageHotspot;
  };

  /**
   * Title — `string`
   *
   *
   */
  title?: string;

  /**
   * Description — `text`
   *
   *
   */
  description?: string;
};

export type StrengthsSection = {
  _type: "strengthsSection";
  /**
   * Eyebrow — `string`
   *
   * Small label above the heading, e.g. "Strengths".
   */
  eyebrow?: string;

  /**
   * Heading — `string`
   *
   *
   */
  heading?: string;

  /**
   * Strengths — `array`
   *
   * Works best with four.
   */
  items?: Array<SanityKeyed<StrengthItem>>;

  /**
   * Link Label — `string`
   *
   *
   */
  linkLabel?: string;

  /**
   * Link URL — `string`
   *
   *
   */
  linkUrl?: string;
};

export type StrengthItem = {
  _type: "strengthItem";
  /**
   * Icon — `string`
   *
   *
   */
  icon?: "users" | "sparkles" | "layers" | "activity" | "shield" | "rocket";

  /**
   * Title — `string`
   *
   *
   */
  title?: string;

  /**
   * Description — `text`
   *
   *
   */
  description?: string;
};

export type ExperienceList = {
  _type: "experienceList";
  /**
   * Eyebrow — `string`
   *
   *
   */
  eyebrow?: string;

  /**
   * Heading — `string`
   *
   *
   */
  heading?: string;

  /**
   * Intro — `text`
   *
   *
   */
  intro?: string;

  /**
   * Layout — `string`
   *
   *
   */
  variant?: "compact" | "detailed";

  /**
   * Items — `array`
   *
   *
   */
  items?: Array<SanityKeyed<ExperienceItem>>;

  /**
   * Link Label — `string`
   *
   *
   */
  linkLabel?: string;

  /**
   * Link URL — `string`
   *
   *
   */
  linkUrl?: string;
};

export type ExperienceItem = {
  _type: "experienceItem";
  /**
   * Company — `string`
   *
   *
   */
  company?: string;

  /**
   * Period — `string`
   *
   * e.g. "Jun 2023 to present".
   */
  period?: string;

  /**
   * Roles — `array`
   *
   * One line per role, e.g. "Senior Software Engineer, Aug 2026 to present".
   */
  roles?: Array<SanityKeyed<string>>;

  /**
   * Summary — `text`
   *
   *
   */
  summary?: string;

  /**
   * Highlights — `array`
   *
   * Shown on the detailed layout only.
   */
  highlights?: Array<SanityKeyed<ExperienceHighlight>>;

  /**
   * Tech — `string`
   *
   * A single line of technologies.
   */
  tech?: string;
};

export type ExperienceHighlight = {
  _type: "experienceHighlight";
  /**
   * Label — `string`
   *
   * Short lead-in, e.g. "Platform rebuild".
   */
  label?: string;

  /**
   * Text — `text`
   *
   *
   */
  text?: string;
};

export type SkillGroups = {
  _type: "skillGroups";
  /**
   * Heading — `string`
   *
   * For identifying this block in the CMS.
   */
  heading?: string;

  /**
   * Groups — `array`
   *
   *
   */
  groups?: Array<SanityKeyed<SkillGroup>>;
};

export type SkillGroup = {
  _type: "skillGroup";
  /**
   * Label — `string`
   *
   * e.g. "Languages and frameworks".
   */
  label?: string;

  /**
   * Skills — `array`
   *
   *
   */
  items?: Array<SanityKeyed<string>>;
};

export type TextSection = {
  _type: "textSection";
  /**
   * Eyebrow — `string`
   *
   * Small label shown beside the text.
   */
  eyebrow?: string;

  /**
   * Body — `array`
   *
   *
   */
  body?: Array<SanityKeyed<SanityBlock>>;
};

export type NumberedSteps = {
  _type: "numberedSteps";
  /**
   * Eyebrow — `string`
   *
   * Small label shown beside the steps.
   */
  eyebrow?: string;

  /**
   * Steps — `array`
   *
   *
   */
  items?: Array<SanityKeyed<StepItem>>;
};

export type StepItem = {
  _type: "stepItem";
  /**
   * Title — `string`
   *
   *
   */
  title?: string;

  /**
   * Description — `text`
   *
   *
   */
  description?: string;
};

export type Documents = Navigation | Page | Footer | SiteSettings;
