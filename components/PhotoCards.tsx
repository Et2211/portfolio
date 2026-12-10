import Image from "next/image";

import { SectionHeading } from "@/components/atoms/SectionHeading";
import type { PhotoCardsBlock } from "@/types/blocks";

export const PhotoCards = ({
  eyebrow,
  heading,
  intro,
  items,
}: PhotoCardsBlock) => {
  if (!items?.length) {
    return null;
  }

  return (
    <section>
      {heading && <SectionHeading eyebrow={eyebrow}>{heading}</SectionHeading>}
      {intro && (
        <p className="-mt-4 mb-8 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground md:text-left">
          {intro}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => (
          <article
            key={item._key ?? idx}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
          >
            {item.image && (
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-border">
                <Image
                  src={item.image}
                  alt={item.title ?? ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
            )}
            <div className="flex flex-col gap-2 p-6 text-center md:text-left">
              {item.title && (
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
              )}
              {item.description && (
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
