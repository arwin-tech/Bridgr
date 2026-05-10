import { Brain, Heart, Ear, Eye, MessageCircle, Hand, User } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const cells = [
  { icon: Brain, label: "Thinks", tone: "from-blue-500 to-indigo-500", items: ["Am I falling behind?", "Will I find a job after graduation?", "Maybe my degree isn't enough."] },
  { icon: Heart, label: "Feels", tone: "from-rose-500 to-pink-500", items: ["Anxious about the future", "Frustrated by rejections", "Hopeful when peers succeed"] },
  { icon: Ear, label: "Hears", tone: "from-amber-500 to-orange-500", items: ["You need experience to get experience.", "Just network — but how?", "AI is replacing junior roles."] },
  { icon: Eye, label: "Sees", tone: "from-emerald-500 to-teal-500", items: ["Classmates posting offers on LinkedIn", "Endless irrelevant job ads", "Confusing career paths"] },
  { icon: MessageCircle, label: "Says", tone: "from-fuchsia-500 to-purple-500", items: ["I'll apply once my CV is ready.", "I just need one chance.", "Where do beginners even start?"] },
  { icon: Hand, label: "Does", tone: "from-cyan-500 to-blue-500", items: ["Refreshes LinkedIn daily", "Watches career advice on TikTok", "Asks family for connections"] },
];

export function EmpathyMap() {
  return (
    <section id="empathy" className="relative py-40 section-subtle">
      <div className="absolute inset-0 -z-10 bg-grid opacity-8" />
      <div className="absolute top-1/4 left-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--primary-glow)]/6 blur-[100px] animate-drift" style={{ animationDelay: "-10s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Empathy Analysis"
          title={<>Inside <span className="gradient-text">Rahman's</span> world.</>}
          subtitle="An empathy map built from in-depth student interviews — what he thinks, feels, hears, sees, says, and does."
        />

        <div className="relative mt-24">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:block">
            <div className="grid h-40 w-40 place-items-center rounded-full bg-[var(--gradient-primary)] text-primary-foreground shadow-glow">
              <div className="text-center">
                <User className="mx-auto h-9 w-9" />
                <div className="mt-3 text-xs font-semibold">Rahman</div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {cells.map((c) => (
              <div key={c.label} className="rounded-3xl border border-border/60 glass p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-card hover-lift">
                <div className="flex items-center gap-4">
                  <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${c.tone} text-white shadow-soft`}>
                    <c.icon className="h-7 w-7" />
                  </div>
                  <div className="font-semibold uppercase tracking-widest text-sm text-foreground">{c.label}</div>
                </div>
                <ul className="mt-6 space-y-4 text-lg text-muted-foreground">
                  {c.items.map((it) => (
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
