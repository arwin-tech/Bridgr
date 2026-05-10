import { Star } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const items = [
  { name: "Mariam H.", role: "Marketing student · AUS", quote: "This platform helped me land my first internship in 2 weeks. The AI roadmap is gold.", avatar: "MH" },
  { name: "Hassan T.", role: "CS student · UAEU", quote: "I built a real portfolio with peers I met on the network — three live projects.", avatar: "HT" },
  { name: "Noura S.", role: "Design student · Zayed U.", quote: "Micro-internships were a game changer. I earned while learning.", avatar: "NS" },
];

export function Testimonials() {
  return (
    <section className="py-40 relative section-subtle">
      <div className="absolute inset-0 -z-10 bg-grid opacity-8" />
      <div className="absolute top-1/3 left-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--primary-glow)]/6 blur-[100px] animate-drift" style={{ animationDelay: "-8s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Loved by students"
          title={<>Real stories. <span className="gradient-text">Real launches.</span></>}
        />
        <div className="mt-24 grid gap-8 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.name} className="rounded-3xl border border-border/60 glass-strong p-10 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-glow hover-lift">
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
              </div>
              <blockquote className="mt-6 text-lg leading-relaxed text-muted-foreground">"{t.quote}"</blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-border/60 pt-6">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[var(--gradient-primary)] font-semibold text-primary-foreground shadow-soft">{t.avatar}</div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
