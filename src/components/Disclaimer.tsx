import { disclaimer } from "../content";

export function Disclaimer() {
  return (
    <p className="mx-auto max-w-2xl text-center text-[13px] leading-relaxed text-ink-muted">
      {disclaimer}
    </p>
  );
}
