import { Frown, Search, Compass, UserPlus, Sparkles, Briefcase, Users, Trophy } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const steps = [
  { icon: Frown, title: "Feels confused", desc: "Doesn't know where to start.", mood: "😟" },
  { icon: Search, title: "Searches endlessly", desc: "LinkedIn, Indeed, Bayt, repeat.", mood: "🔎" },
  { icon: Compass, title: "Discovers Bridgr", desc: "Sees a peer recommendation.", mood: "✨" },
  { icon: UserPlus, title: "Builds profile", desc: "No CV needed — just skills & goals.", mood: "📝" },
  { icon: Sparkles, title: "Gets AI roadmap", desc: "Visual path from student to role.", mood: "🧭" },
  { icon: Briefcase, title: "Completes micro-internship", desc: "Earns AED 600, ships real work.", mood: "💼" },
  { icon: Users, title: "Joins a team", desc: "Builds startup project with peers.", mood: "🤝" },
  { icon: Trophy, title: "Lands internship", desc: "Hired before graduation.", mood: "🏆" },
];

export function CustomerJourney() {
  return (
    <section id="journey" className="py-40 relative bg-background">
      <div className="absolute inset-0 -z-10 bg-grid opacity-5" />
      <div className="absolute top-1/3 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--primary-glow)]/6 blur-[100px] animate-drift" style={{ animationDelay: "-11s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Customer Journey"
          title={<>From confused student to <span className="gradient-text">hired</span> — visualised.</>}
          subtitle="The 8-step Bridgr journey, mapped from real student behaviour."
        />

        <div className="relative mt-24">
          {/* Desktop horizontal */}
          <div className="hidden lg:block relative">
            <div className="absolute top-16 left-0 right-0 h-1.5 rounded-full bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
            <div className="grid grid-cols-8 gap-6">
              {steps.map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center animate-fade-up" style={{ animationDelay: `${i * 120}ms` }}>
                  <div className="relative grid h-32 w-32 place-items-center">
                    <div className="absolute inset-0 rounded-full bg-[var(--gradient-primary)] opacity-10 blur-xl" />
                    <div className="relative grid h-28 w-28 place-items-center rounded-full border border-border/60 glass shadow-card hover-lift transition-all duration-300">
                      <s.icon className="h-9 w-9 text-primary" />
                    </div>
                    <span className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-[var(--gradient-primary)] text-[11px] font-bold text-primary-foreground shadow-soft">{i + 1}</span>
                  </div>
                  <div className="mt-6 text-sm font-semibold text-foreground">{s.title}</div>
                  <div className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile vertical */}
          <ol className="lg:hidden relative space-y-6 border-l-2 border-dashed border-border/60 pl-10">
            {steps.map((s, i) => (
              <li key={i} className="relative">
                <div className="absolute -left-[50px] grid h-14 w-14 place-items-center rounded-full bg-[var(--gradient-primary)] text-primary-foreground shadow-glow">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="rounded-2xl border border-border/60 glass p-6 shadow-soft hover:border-border transition-colors hover-lift">
                  <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Step {i + 1}</div>
                  <div className="mt-2 font-semibold text-foreground text-lg">{s.title}</div>
                  <div className="mt-2 text-lg text-muted-foreground leading-relaxed">{s.desc}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
