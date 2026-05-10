import { Users, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "./SectionHeader";

const people = [
  { name: "Layla A.", role: "CS · Year 2", skills: ["React", "UI/UX"], avatar: "LA", project: "AI Study Tool" },
  { name: "Omar K.", role: "Business · Year 3", skills: ["Marketing", "Strategy"], avatar: "OK", project: "Mobile App Startup" },
  { name: "Sara M.", role: "Design · Year 4", skills: ["Figma", "Branding"], avatar: "SM", project: "E-commerce Website" },
  { name: "Yusuf R.", role: "Engineering · Year 3", skills: ["Node.js", "DB"], avatar: "YR", project: "AI Study Tool" },
];

const projects = [
  { name: "AI Study Tool", category: "EdTech", members: 3, color: "from-blue-500 to-purple-500" },
  { name: "Mobile App Startup", category: "Consumer", members: 4, color: "from-purple-500 to-pink-500" },
  { name: "E-commerce Website", category: "Retail", members: 2, color: "from-cyan-500 to-blue-500" },
];

export function Networking() {
  return (
    <section id="network" className="py-40 relative bg-background">
      <div className="absolute inset-0 -z-10 bg-grid opacity-5" />
      <div className="absolute top-1/4 left-0 -z-10 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-1/4 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--primary-glow)]/6 blur-[100px] animate-drift" style={{ animationDelay: "-6s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Peer Networking & Collaboration"
          title={<>Don't just find jobs — <span className="gradient-text">build experience together</span>.</>}
          subtitle="Find teammates, join startup ideas, and build real portfolio projects with other students."
        />

        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_420px]">
          <div className="grid gap-6 sm:grid-cols-2">
            {people.map((p) => (
              <div key={p.name} className="rounded-3xl border border-border/60 glass p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-card hover-lift">
                <div className="flex items-center gap-4">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-[var(--gradient-primary)] font-semibold text-primary-foreground shadow-soft">{p.avatar}</div>
                  <div>
                    <div className="text-lg font-semibold text-foreground">{p.name}</div>
                    <div className="text-xs text-muted-foreground font-semibold mt-1">{p.role}</div>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.skills.map((s) => (
                    <span key={s} className="rounded-xl bg-accent/80 px-3 py-1.5 text-xs text-accent-foreground font-semibold">{s}</span>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground font-medium">Working on <span className="font-semibold text-foreground">{p.project}</span></span>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button size="sm" className="flex-1 bg-[var(--gradient-primary)] h-11 text-sm font-semibold hover-lift">
                    <Users className="mr-2 h-4 w-4" /> Join Team
                  </Button>
                  <Button size="sm" variant="outline" className="h-11 px-4 hover:bg-secondary/50 hover:border-border transition-all">
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-border/60 glass-strong p-8 shadow-card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-primary" /> Open student projects
              </div>
              <div className="mt-8 space-y-5">
                {projects.map((p) => (
                  <div key={p.name} className="rounded-2xl border border-border/60 p-5 transition-all duration-300 hover:bg-secondary/50 hover:border-border hover-lift">
                    <div className={`mb-4 h-28 rounded-xl bg-gradient-to-br ${p.color} opacity-80`} />
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-foreground">{p.name}</div>
                        <div className="text-xs text-muted-foreground mt-1">{p.category} · {p.members} members</div>
                      </div>
                      <Button size="sm" variant="outline" className="h-9 px-5 text-xs font-semibold hover:bg-secondary/50 hover:border-border transition-all">Join</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
