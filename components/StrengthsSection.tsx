import {
  Activity,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";

import { SectionHeading } from "@/components/atoms/SectionHeading";
import { SpotlightCard } from "@/components/atoms/SpotlightCard";
import type { StrengthsSectionBlock } from "@/types/blocks";

import { AppLink } from "./AppLink";

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  users: Users,
  sparkles: Sparkles,
  layers: Layers,
  activity: Activity,
  shield: ShieldCheck,
  rocket: Rocket,
};

export const StrengthsSection = ({
  eyebrow,
  heading,
  items,
  linkLabel,
  linkUrl,
}: StrengthsSectionBlock) => {
  if (!items?.length) {
    return null;
  }

  return (
    <section>
      {heading && <SectionHeading eyebrow={eyebrow}>{heading}</SectionHeading>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => {
          const Icon = ICONS[item.icon ?? "layers"] ?? Layers;
          return (
            <SpotlightCard
              key={item._key ?? idx}
              className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-7 text-center md:items-start md:text-left"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-accent-vivid">
                <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
              </div>
              {item.title && (
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
              )}
              {item.description && (
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              )}
            </SpotlightCard>
          );
        })}
      </div>
      {linkLabel && linkUrl && (
        <div className="mt-8 text-center md:text-left">
          <AppLink href={linkUrl} variant="text">
            {linkLabel}
          </AppLink>
        </div>
      )}
    </section>
  );
};
