import { CheckCircle2, UserPlus, ListChecks, Send, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "./SectionHeader";

const steps = [
  { icon: UserPlus, title: "Create profile", desc: "No CV needed." },
  { icon: ListChecks, title: "Skill quiz", desc: "Get matched in 2 minutes." },
  { icon: Send, title: "Easy apply", desc: "1-click to beginner gigs." },
  { icon: TrendingUp, title: "Gain experience", desc: "Build your portfolio." },
];

export function NoExperience() {
  return (
    <section id="beginner" className="relative overflow-hidden py-40 section-navy">
      <div className="absolute inset-0 -z-10 bg-grid opacity-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-[800px] w-[800px] rounded-full bg-white/5 blur-[140px] animate-morph" />
      <div className="absolute bottom-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-white/8 blur-[120px] animate-drift" style={{ animationDelay: "-5s" }} />

      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-xl px-6 py-2.5 text-xs font-semibold border-white/20 text-white">
            "No Experience? No Problem" Mode
          </span>
          <h2 className="mt-12 text-5xl font-semibold md:text-7xl leading-[1.08] text-white">Built for students starting from zero.</h2>
          <p className="mt-8 text-xl text-white/80 md:text-2xl leading-relaxed">
            Everyone starts somewhere. Beginner internships, no-CV opportunities, and entry-level gigs — designed for first-time job seekers.
          </p>
        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={i} className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-card hover-lift">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 shadow-soft">
                <s.icon className="h-7 w-7 text-white" />
              </div>
              <div className="mt-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Step {i + 1}</div>
              <div className="mt-3 text-2xl font-semibold text-white">{s.title}</div>
              <div className="mt-2 text-lg text-white/80 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {["No CV needed", "Beginner internships", "Entry-level gigs", "Easy 1-click apply"].map((f) => (
            <div key={f} className="flex items-center gap-4 rounded-2xl bg-white/10 backdrop-blur-xl px-6 py-5 text-sm border-white/20 hover:bg-white/15 transition-colors hover-lift text-white">
              <CheckCircle2 className="h-6 w-6" /> {f}
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button size="lg" className="h-14 px-10 text-base font-semibold bg-white text-foreground hover:bg-white/90 shadow-glow hover-lift">Start with zero experience →</Button>
        </div>
      </div>
    </section>
  );
}
