import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export function VoiceGroup({
  name,
  summary,
  ids,
  selected,
  onToggle,
  children,
}: {
  name: string;
  summary: string;
  ids: string[];
  selected: Set<string>;
  onToggle: (ids: string[]) => void;
  children: () => ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const count = ids.filter((id) => selected.has(id)).length;
  return (
    <section>
      <div className="flex items-center rounded border border-border bg-surface-container-low transition-colors hover:bg-surface-container/60">
        {ids.length > 0 && (
          <input
            type="checkbox"
            aria-label={`全选 ${name}`}
            ref={(el) => {
              if (el) el.indeterminate = count > 0 && count < ids.length;
            }}
            checked={count === ids.length}
            onChange={() => onToggle(ids)}
            className="ml-3 size-4 shrink-0 cursor-pointer accent-primary"
          />
        )}
        {/* Disable global button:active scale(0.98) so clicking the left chevron on a full-width header cannot shrink the button away from the pointer before mouseup. */}
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
          className={`flex min-w-0 flex-1 items-center gap-2 py-2 pr-3 text-left text-sm active:transform-none ${
            ids.length > 0 ? 'pl-2' : 'pl-3'
          }`}
        >
          {expanded ? (
            <ChevronDown className="size-4 shrink-0" />
          ) : (
            <ChevronRight className="size-4 shrink-0" />
          )}
          <span className="truncate font-semibold" title={name}>
            {name}
          </span>
          <span className="ml-auto shrink-0 text-xs text-muted-foreground">{summary}</span>
          {count > 0 && <span className="shrink-0 text-xs text-primary">已选 {count}</span>}
        </button>
      </div>
      {expanded && <div className="py-2">{children()}</div>}
    </section>
  );
}
