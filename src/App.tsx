import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";
import { SectionHeader } from "./components/SectionHeader";
import { PolicyChangeList } from "./components/PolicyChangeList";
import { KeyDeadlines } from "./components/KeyDeadlines";
import { Checklist } from "./components/Checklist";
import { CTAButton } from "./components/CTAButton";
import { calendlyUrl, readinessChecklist, sources } from "./content";

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <Hero />

      <section id="policy" className="border-b border-line px-6 py-20">
        <SectionHeader
          number="01"
          label={sources.executiveOrder.title}
          title="A new executive order tightens what contractors must be able to show."
        />
        <div className="mx-auto mt-12 max-w-4xl">
          <PolicyChangeList />
        </div>
      </section>

      <section id="deadlines" className="border-b border-line px-6 py-20">
        <SectionHeader
          number="02"
          label="Key Deadlines"
          title="What's already in effect, and what changes next."
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <KeyDeadlines />
        </div>
      </section>

      <section id="checklist" className="border-b border-line px-6 py-20">
        <SectionHeader
          number="03"
          label="Readiness Checklist"
          title="Find out where you stand before a contracting decision does."
        />
        <div className="mx-auto mt-12 max-w-2xl">
          <Checklist items={readinessChecklist} />
          <div className="mt-8 flex justify-center">
            <CTAButton href="#contact">Run a readiness screen</CTAButton>
          </div>
        </div>
      </section>

      <section id="contact" className="border-b border-line px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-ink-muted">
            04 · Start
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
            Start mapping your critical minerals.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            See how the Supply Chain Map, Mitigation Plan Builder, and Evidence Room apply to your
            programs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CTAButton href={calendlyUrl} external>
              Book a readiness review
            </CTAButton>
            <CTAButton href="#checklist" variant="secondary">
              See the readiness checklist
            </CTAButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
