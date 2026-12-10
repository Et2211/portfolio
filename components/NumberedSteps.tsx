import { Eyebrow } from "@/components/atoms/Eyebrow";
import type { NumberedStepsBlock } from "@/types/blocks";

export const NumberedSteps = ({ eyebrow, items }: NumberedStepsBlock) => {
  if (!items?.length) {
    return null;
  }

  return (
    <section className="grid gap-4 text-center md:grid-cols-[240px_1fr] md:gap-12 md:text-left">
      <div>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}</div>
      <ol className="max-w-3xl border-b border-border">
        {items.map((item, idx) => (
          <li
            key={item._key ?? idx}
            className="flex gap-5 border-t border-border py-5 text-left"
          >
            <span className="w-8 flex-shrink-0 font-mono text-sm text-muted-foreground">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-1">
              {item.title && (
                <h3 className="font-semibold text-foreground">{item.title}</h3>
              )}
              {item.description && (
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
