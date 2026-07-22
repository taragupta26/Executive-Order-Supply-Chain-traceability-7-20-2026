import { sources } from "../content";
import { SourceLink } from "./SourceLink";
import { Disclaimer } from "./Disclaimer";

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-ink">
            Map Collective
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <SourceLink label={sources.executiveOrder.label} url={sources.executiveOrder.url} />
          </div>
        </div>

        <div className="mt-8 border-t border-line pt-8">
          <Disclaimer />
        </div>

        <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          © 2026 Map Collective
        </p>
      </div>
    </footer>
  );
}
