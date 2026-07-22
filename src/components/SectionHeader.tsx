import type { ReactNode } from "react";

type SectionHeaderProps = {
  number: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
};

export function SectionHeader({ number, label, title, intro }: SectionHeaderProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-ink-muted">
        {number} · {label}
      </p>
      <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-ink-muted">{intro}</p> : null}
    </div>
  );
}
