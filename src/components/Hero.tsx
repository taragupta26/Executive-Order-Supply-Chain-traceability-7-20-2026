import { Suspense, lazy } from "react";
import { hero } from "../content";
import { CTAButton } from "./CTAButton";

const EarthGlobe = lazy(() => import("./EarthGlobe").then((m) => ({ default: m.EarthGlobe })));

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-ink-muted">
            {hero.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ink-muted">{hero.sub}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <CTAButton href="#contact">{hero.ctaPrimary}</CTAButton>
            <CTAButton href="#checklist" variant="secondary">
              {hero.ctaSecondary}
            </CTAButton>
          </div>

          <p className="mt-6 text-[13px] text-ink-muted">{hero.trustNote}</p>
        </div>

        <div className="relative h-[320px] sm:h-[420px] md:h-[480px]">
          <div
            className="absolute inset-0"
            style={{
              maskImage: "radial-gradient(circle at center, black 60%, transparent 85%)",
              WebkitMaskImage: "radial-gradient(circle at center, black 60%, transparent 85%)",
            }}
          >
            <Suspense fallback={null}>
              <EarthGlobe />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
