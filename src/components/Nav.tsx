import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "../content";
import { CTAButton } from "./CTAButton";

export function Nav() {
  const [open, setOpen] = useState(false);
  const links = nav.filter((item) => !item.primary);
  const primary = nav.find((item) => item.primary);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-[13px] uppercase tracking-[0.2em] text-ink">
          Map Collective
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          {primary ? (
            <CTAButton href={primary.href} className="px-5 py-2.5 text-[13.5px]">
              {primary.label}
            </CTAButton>
          ) : null}
        </div>

        <button
          type="button"
          className="text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-line px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-[15px] text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
