import { Briefcase, Network, Sparkles, ArrowRight, AlertTriangle } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const pairs = [
  {
    problem: { title: "No experience before internships", desc: "Companies want experience, but students can't get it without internships — a frustrating loop." },
    solution: { icon: Briefcase, title: "Micro-internships", desc: "Real, paid 1–2 week tasks that give students portfolio-ready experience instantly." },
  },
  {
    problem: { title: "No networking opportunities", desc: "Students rarely meet recruiters, founders, or peers building things — networks decide careers." },
    solution: { icon: Network, title: "Peer collaboration hub", desc: "Find teammates, join student startups, and ship projects together — build social capital." },
  },
  {
    problem: { title: "Too many irrelevant job listings", desc: "Generic boards spam students with senior roles. Searching becomes overwhelming and demoralizing." },
    solution: { icon: Sparkles, title: "AI-powered filtering", desc: "Smart matching surfaces only opportunities aligned with your degree, skills, and goals." },
  },
];

export function ProblemSolution() {
  return (
    <section id="problems" className="py-40 relative section-subtle">
      <div className="absolute inset-0 -z-10 bg-grid opacity-8" />
      <div className="absolute top-20 left-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-primary/6 blur-[100px] animate-drift" />
      <div className="absolute bottom-20 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-[var(--primary-glow)]/8 blur-[80px] animate-drift" style={{ animationDelay: "-5s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Identified Problems"
          title={<>Three real barriers. <span className="gradient-text">Three precise solutions.</span></>}
          subtitle="From student interviews and ethnographic research across UAE universities."
        />

        <div className="mt-24 space-y-10">
          {pairs.map((p, i) => (
            <div key={i} className="grid gap-8 lg:grid-cols-[1fr_auto_1fr] items-stretch group">
              <div className="rounded-3xl border border-border/60 glass p-8 shadow-soft hover:shadow-card hover-lift transition-all duration-500">
                <div className="flex items-center gap-2 text-rose-500 text-xs font-semibold uppercase tracking-wider">
                  <AlertTriangle className="h-4 w-4" /> Problem {i + 1}
                </div>
                <div className="mt-5 text-2xl font-semibold text-foreground leading-snug">{p.problem.title}</div>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{p.problem.desc}</p>
              </div>
              <div className="hidden lg:grid place-items-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[var(--gradient-primary)] text-primary-foreground shadow-glow hover-scale transition-transform">
                  <ArrowRight className="h-6 w-6" />
                </div>
              </div>
              <div className="rounded-3xl border border-primary/30 glass-strong p-8 shadow-card relative overflow-hidden group hover:shadow-glow hover-lift transition-all duration-500">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[var(--gradient-primary)] opacity-15 blur-3xl group-hover:opacity-25 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider">
                    <Sparkles className="h-4 w-4" /> Bridgr solution
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-xl bg-[var(--gradient-primary)] text-primary-foreground shadow-soft">
                      <p.solution.icon className="h-7 w-7" />
                    </div>
                    <div className="text-2xl font-semibold text-foreground leading-snug">{p.solution.title}</div>
                  </div>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{p.solution.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
