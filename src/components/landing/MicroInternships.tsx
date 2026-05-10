import { useState } from "react";
import { Clock, Coins, ArrowRight, MapPin, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./SectionHeader";

const tasks = [
  { logo: "BS", company: "Bloom Studio", task: "Design 5 Instagram posts", category: "Design", skills: ["Canva", "Design"], duration: "1 week", pay: "AED 600", level: "Beginner", remote: true },
  { logo: "RC", company: "Reach Co.", task: "Competitor research report", category: "Marketing", skills: ["Research", "Excel"], duration: "5 days", pay: "AED 450", level: "Beginner", remote: true },
  { logo: "VL", company: "Vibe Labs", task: "Manage social for 2 weeks", category: "Marketing", skills: ["Social"], duration: "2 weeks", pay: "AED 1,200", level: "Intermediate", remote: false },
  { logo: "QT", company: "QuickTest", task: "Website usability testing", category: "IT", skills: ["UX", "QA"], duration: "3 days", pay: "AED 300", level: "Beginner", remote: true },
  { logo: "DX", company: "DataX", task: "Data analysis · 1,000 rows", category: "IT", skills: ["Excel", "Data"], duration: "4 days", pay: "AED 350", level: "Beginner", remote: true },
  { logo: "PN", company: "Pine Agency", task: "Write 4 blog articles", category: "Marketing", skills: ["Writing", "SEO"], duration: "1 week", pay: "AED 800", level: "Intermediate", remote: true },
  { logo: "NV", company: "NovaTech", task: "Build landing page section", category: "Engineering", skills: ["React", "CSS"], duration: "1 week", pay: "AED 950", level: "Intermediate", remote: true },
  { logo: "FX", company: "Falcon X", task: "Pitch deck design", category: "Business", skills: ["Slides", "Story"], duration: "5 days", pay: "AED 700", level: "Beginner", remote: false },
];

const filters = ["All", "Business", "IT", "Marketing", "Design", "Engineering"] as const;

export function MicroInternships() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = active === "All" ? tasks : tasks.filter((t) => t.category === active);

  return (
    <section id="micro" className="relative py-40 bg-background">
      <div className="absolute inset-0 -z-10 bg-grid opacity-5" />
      <div className="absolute top-1/3 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--primary-glow)]/6 blur-[100px] animate-drift" style={{ animationDelay: "-8s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Micro-Internships"
          title={<>Get experience <span className="gradient-text">before you get hired.</span></>}
          subtitle="Short-term, paid tasks from real UAE companies. Apply instantly — no CV gatekeeping."
        />

        <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 hover-lift ${
                active === f
                  ? "bg-[var(--gradient-primary)] text-primary-foreground shadow-glow border-transparent"
                  : "border border-border/60 glass text-muted-foreground hover:text-foreground hover:bg-secondary/50 hover:border-border"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((t, i) => (
            <div key={i} className="group relative flex flex-col rounded-3xl border border-border/60 glass-strong p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--gradient-primary)] text-sm font-bold text-primary-foreground shadow-soft">{t.logo}</div>
                  <div>
                    <div className="text-xs text-muted-foreground font-semibold">{t.company}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-[10px] px-2.5 py-1 font-medium border-border/60"><BarChart3 className="h-2.5 w-2.5 mr-1" />{t.level}</Badge>
                      <Badge variant="secondary" className="text-[10px] px-2.5 py-1 font-medium border-border/60"><MapPin className="h-2.5 w-2.5 mr-1" />{t.remote ? "Remote" : "On-site"}</Badge>
                    </div>
                  </div>
                </div>
                <span className="rounded-xl bg-primary/10 px-3 py-1.5 text-[10px] font-semibold text-primary border-primary/20">{t.category}</span>
              </div>

              <h3 className="mt-6 text-xl font-semibold leading-snug text-foreground">{t.task}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {t.skills.map((s) => (
                  <span key={s} className="rounded-xl bg-accent/80 px-3 py-1.5 text-xs text-accent-foreground font-semibold">{s}</span>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-border/60 pt-5 text-sm">
                <span className="inline-flex items-center gap-2 text-muted-foreground font-medium"><Clock className="h-4 w-4" />{t.duration}</span>
                <span className="inline-flex items-center gap-2 font-semibold text-primary"><Coins className="h-4 w-4" />{t.pay}</span>
              </div>

              <Button className="mt-6 w-full bg-[var(--gradient-primary)] hover:opacity-95 h-12 text-sm font-semibold hover-lift">
                Apply Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
