import { PortableText } from "@portabletext/react";

import { Eyebrow } from "@/components/atoms/Eyebrow";
import type { TextSectionBlock } from "@/types/blocks";

export const TextSection = ({ eyebrow, body }: TextSectionBlock) => {
  if (!body?.length) {
    return null;
  }

  return (
    <section className="grid gap-4 text-center md:grid-cols-[240px_1fr] md:gap-12 md:text-left">
      <div>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}</div>
      <div className="mx-auto max-w-2xl space-y-4 text-lg leading-relaxed text-foreground md:mx-0 [&_a]:text-accent-vivid [&_a]:underline-offset-4 hover:[&_a]:underline">
        <PortableText value={body} />
      </div>
    </section>
  );
};
