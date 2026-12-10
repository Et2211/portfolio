import { Eyebrow } from "@/components/atoms/Eyebrow";
import type { SkillGroupsBlock } from "@/types/blocks";

export const SkillGroups = ({ groups }: SkillGroupsBlock) => {
  if (!groups?.length) {
    return null;
  }

  return (
    <section className="grid gap-10 rounded-2xl border border-border bg-card p-8 sm:grid-cols-2 lg:grid-cols-3 lg:p-10">
      {groups.map((group, idx) => (
        <div
          key={group._key ?? idx}
          className="flex flex-col gap-3 text-center sm:text-left"
        >
          {group.label && <Eyebrow>{group.label}</Eyebrow>}
          {group.items && group.items.length > 0 && (
            <p className="text-base leading-loose text-foreground">
              {group.items.join(", ")}
            </p>
          )}
        </div>
      ))}
    </section>
  );
};
