import { keyDeadlines } from "../content";

export function KeyDeadlines() {
  return (
    <ol className="space-y-px overflow-hidden rounded-lg border border-line bg-line">
      {keyDeadlines.map((item) => (
        <li key={item.date} className="grid grid-cols-1 gap-2 bg-paper p-6 sm:grid-cols-[160px_1fr] sm:gap-6 sm:p-7">
          <span className="font-mono text-[13px] uppercase tracking-[0.1em] text-ink-muted">
            {item.date}
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
            <p className="mt-1 text-[14.5px] leading-relaxed text-ink-muted">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
