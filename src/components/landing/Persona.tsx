import { User, Frown, Target, Lightbulb, Heart, Quote, MapPin } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const blocks = [
  { icon: Target, title: "Goals", color: "from-blue-500 to-indigo-500", items: ["Land first internship", "Build a real portfolio", "Earn while studying", "Grow professional network"] },
  { icon: Frown, title: "Pain points", color: "from-rose-500 to-pink-500", items: ["Weak CV & LinkedIn", "No internship experience", "Doesn't know where to start", "Sees peers ahead of him"] },
  { icon: Lightbulb, title: "Behaviors", color: "from-amber-500 to-orange-500", items: ["Chronically online", "Watches career YouTube", "Searches LinkedIn daily", "Sends 50+ cold applications"] },
  { icon: Heart, title: "Motivations", color: "from-fuchsia-500 to-purple-500", items: ["Financial independence", "Family pride", "Career security", "Proving himself"] },
];

export function Persona() {
  return (
    <section id="persona" className="py-40 relative bg-background">
      <div className="absolute inset-0 -z-10 bg-grid opacity-5" />
      <div className="absolute top-1/4 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-1/4 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--primary-glow)]/6 blur-[100px] animate-drift" style={{ animationDelay: "-9s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Built for real students"
          title={<>Meet <span className="gradient-text">Rahman</span> — our primary persona.</>}
          subtitle="Synthesized from interviews and ethnographic research with UAE undergraduates."
        />

        <div className="mt-24 grid gap-12 lg:grid-cols-[420px_1fr]">
          <div className="rounded-3xl border border-border/60 glass-strong p-10 shadow-card relative overflow-hidden hover-lift transition-all duration-500">
            <div className="absolute inset-x-0 top-0 h-40 bg-[var(--gradient-primary)]" />
            <div className="relative">
              <div className="mx-auto mt-10 grid h-32 w-32 place-items-center rounded-full bg-card border-4 border-card shadow-glow">
                <div className="grid h-full w-full place-items-center rounded-full bg-[var(--gradient-primary)] text-primary-foreground">
                  <User className="h-14 w-14" />
                </div>
              </div>
              <div className="mt-8 text-center">
                <div className="text-3xl font-semibold text-foreground">Rahman</div>
                <div className="text-sm text-muted-foreground font-semibold mt-2">20 · BIT Student · Year 3</div>
                <div className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground font-medium"><MapPin className="h-4 w-4" /> Sharjah, UAE</div>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {["Hardworking", "Ambitious", "Online", "Curious"].map((t) => (
                  <span key={t} className="rounded-xl bg-accent/80 px-4 py-1.5 text-xs text-accent-foreground font-semibold">{t}</span>
                ))}
              </div>

              <div className="mt-10 rounded-2xl glass p-6 border-border/40">
                <Quote className="h-6 w-6 text-primary" />
                <p className="mt-4 text-base italic leading-relaxed text-muted-foreground">
                  "Everyone tells me I have time, but I see my peers already getting opportunities — and I don't even know where to start."
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {blocks.map((b) => (
              <div key={b.title} className="group rounded-3xl border border-border/60 glass p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-card hover-lift">
                <div className="flex items-center gap-4">
                  <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${b.color} text-white shadow-soft`}>                    <b.icon className="h-7 w-7" />
                  </div>
                  <div className="font-semibold text-foreground text-xl">{b.title}</div>
                </div>
                <ul className="mt-6 space-y-4 text-lg text-muted-foreground">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-4">
                      <span className="mt-2.5 h-2 w-2 flex-none rounded-full bg-primary" />{it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
