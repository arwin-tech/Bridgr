import { Bell, Briefcase, Bookmark, Users, Sparkles, TrendingUp } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const skills = [
  { name: "Marketing", value: 72 },
  { name: "Communication", value: 88 },
  { name: "Excel", value: 54 },
  { name: "Design", value: 40 },
];

export function Dashboard() {
  return (
    <section className="py-40 relative section-indigo">
      <div className="absolute inset-0 -z-10 bg-grid opacity-10" />
      <div className="absolute top-1/4 left-0 -z-10 h-[600px] w-[600px] rounded-full bg-white/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-white/8 blur-[100px] animate-drift" style={{ animationDelay: "-12s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Your dashboard"
          title={<>Everything you need, <span className="text-white">in one place</span>.</>}
          subtitle="Track recommendations, applications, collaborations, and skill growth."
          light
        />

        <div className="mt-24 overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-card hover-lift transition-all duration-500">
          <div className="flex items-center justify-between border-b border-white/20 px-8 py-5 bg-white/10">
            <div className="flex items-center gap-3 text-sm font-semibold">
              <span className="h-3.5 w-3.5 rounded-full bg-rose-400" />
              <span className="h-3.5 w-3.5 rounded-full bg-amber-400" />
              <span className="h-3.5 w-3.5 rounded-full bg-emerald-400" />
              <span className="ml-5 text-white/70">student.careerlaunch.ae</span>
            </div>
            <Bell className="h-5 w-5 text-white/70" />
          </div>

          <div className="grid gap-8 p-10 lg:grid-cols-3">
            {/* Recommended */}
            <div className="lg:col-span-2 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm p-8">
              <div className="flex items-center justify-between">
                <div className="font-semibold flex items-center gap-3 text-white text-lg"><Sparkles className="h-5 w-5 text-white" /> Recommended for you</div>
                <span className="text-xs text-white/70 font-semibold">5 new</span>
              </div>
              <div className="mt-6 space-y-5">
                {[
                  { c: "Bloom Studio", t: "Marketing Intern", pay: "AED 2,500/mo", match: 96 },
                  { c: "DataX", t: "Junior Data Analyst", pay: "AED 1,800/mo", match: 88 },
                  { c: "Vibe Labs", t: "Social Media Assistant", pay: "AED 1,200/mo", match: 82 },
                ].map((r) => (
                  <div key={r.t} className="flex items-center justify-between rounded-2xl border border-white/20 p-5 transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover-lift">
                    <div className="flex items-center gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-white text-xs font-bold text-foreground shadow-soft">{r.c.slice(0, 2)}</div>
                      <div>
                        <div className="text-sm font-semibold text-white">{r.t}</div>
                        <div className="text-xs text-white/70 mt-1">{r.c} · {r.pay}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-white">{r.match}%</div>
                      <div className="text-[10px] text-white/60">match</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm p-8">
              <div className="font-semibold flex items-center gap-3 text-white text-lg"><TrendingUp className="h-5 w-5 text-white" /> Skill progress</div>
              <div className="mt-6 space-y-5">
                {skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{s.name}</span>
                      <span className="text-white/70">{s.value}%</span>
                    </div>
                    <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full bg-white" style={{ width: `${s.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini cards */}
            <MiniCard icon={Briefcase} label="Applications" value="12" sub="3 in review" />
            <MiniCard icon={Bookmark} label="Saved" value="8" sub="2 deadline soon" />
            <MiniCard icon={Users} label="Collab invites" value="4" sub="From 3 students" />
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniCard({ icon: Icon, label, value, sub }: { icon: any; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 hover:border-white/30 transition-all duration-300 hover-lift">
      <Icon className="h-6 w-6 text-white" />
      <div className="mt-5 text-4xl font-semibold text-white">{value}</div>
      <div className="text-sm font-semibold text-white mt-2">{label}</div>
      <div className="text-xs text-white/70 mt-1">{sub}</div>
    </div>
  );
}
