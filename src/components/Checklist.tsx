import { Circle } from "lucide-react";

type ChecklistProps = {
  items: string[];
};

export function Checklist({ items }: ChecklistProps) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-lg border border-line px-5 py-4">
          <Circle
            className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="text-[15px] leading-relaxed text-ink">{item}</span>
        </li>
      ))}
    </ul>
  );
}
