import { Badge } from "@/components/atoms/Badge";
import { cn } from "@/lib/utils";

/** A wrapping row of tag badges; renders nothing when there are no tags. */
export const TagList = ({
  tags,
  compact = false,
  onDark = false,
  limit,
  className,
}: {
  tags?: string[];
  compact?: boolean;
  /** On a card that is dark in both themes. */
  onDark?: boolean;
  /** Show only the first few tags. */
  limit?: number;
  className?: string;
}) => {
  if (!tags?.length) {
    return null;
  }
  const shown = limit ? tags.slice(0, limit) : tags;
  return (
    <div
      className={cn("flex flex-wrap", compact ? "gap-1" : "gap-1.5", className)}
    >
      {shown.map((tag, idx) => (
        <Badge key={`${idx}-${tag}`} variant="tag" onDark={onDark}>
          {tag}
        </Badge>
      ))}
    </div>
  );
};
