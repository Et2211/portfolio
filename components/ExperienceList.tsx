import { SectionHeading } from "@/components/atoms/SectionHeading";
import type { ExperienceListBlock } from "@/types/blocks";

import { AppLink } from "./AppLink";

export const ExperienceList = ({
  eyebrow,
  heading,
  intro,
  variant = "compact",
  items,
  linkLabel,
  linkUrl,
}: ExperienceListBlock) => {
  if (!items?.length) {
    return null;
  }
  const detailed = variant === "detailed";

  return (
    <section>
      {heading && <SectionHeading eyebrow={eyebrow}>{heading}</SectionHeading>}
      {intro && (
        <p className="-mt-4 mb-8 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground md:text-left">
          {intro}
        </p>
      )}
      <div className="border-b border-border">
        {items.map((item, idx) => (
          <div
            key={item._key ?? idx}
            className={`grid gap-4 border-t border-border text-center md:grid-cols-[240px_1fr] md:gap-12 md:text-left ${detailed ? "py-10" : "py-7"}`}
          >
            <div className="flex flex-col gap-1">
              {item.company && (
                <h3 className="text-lg font-semibold text-foreground">
                  {item.company}
                </h3>
              )}
              {item.period && (
                <p className="text-sm text-muted-foreground">{item.period}</p>
              )}
              {detailed && item.roles && item.roles.length > 0 && (
                <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground md:text-left">
                  {item.roles.map((role, roleIdx) => (
                    <li key={roleIdx}>{role}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              {!detailed && item.roles && item.roles.length > 0 && (
                <p className="font-medium text-foreground">{item.roles[0]}</p>
              )}
              {item.summary && (
                <p
                  className={`leading-relaxed text-muted-foreground ${detailed ? "text-[17px]" : "text-[15px]"}`}
                >
                  {item.summary}
                </p>
              )}
              {detailed && item.highlights && item.highlights.length > 0 && (
                <ul className="flex list-disc flex-col gap-3.5 pl-5 text-left text-base leading-relaxed text-foreground marker:text-muted-foreground">
                  {item.highlights.map((highlight, hIdx) => (
                    <li key={highlight._key ?? hIdx}>
                      {highlight.label && (
                        <strong className="font-semibold">
                          {highlight.label}.{" "}
                        </strong>
                      )}
                      {highlight.text}
                    </li>
                  ))}
                </ul>
              )}
              {detailed && item.tech && (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.tech}
                </p>
              )}
            </div>
          </div>
        ))}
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
