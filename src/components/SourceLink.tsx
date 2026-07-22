import { ArrowUpRight } from "lucide-react";

type SourceLinkProps = {
  label: string;
  url: string;
  className?: string;
};

export function SourceLink({ label, url, className = "" }: SourceLinkProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink ${className}`}
    >
      {label}
      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
