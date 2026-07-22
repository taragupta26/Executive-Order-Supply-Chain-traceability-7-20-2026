import { policyOverview, sources } from "../content";
import { SourceLink } from "./SourceLink";

export function PolicyChangeList() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        {policyOverview.map((change) => (
          <div key={change.number} className="bg-paper p-6 sm:p-7">
            <span className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-ink-muted">
              {change.number}
            </span>
            <h3 className="mt-3 font-display text-xl font-semibold text-ink">{change.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{change.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <SourceLink label={sources.executiveOrder.label} url={sources.executiveOrder.url} />
      </div>
    </div>
  );
}
