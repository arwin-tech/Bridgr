import { useState } from "react";
import { Sparkles, GraduationCap, Briefcase, Award, Rocket, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "./SectionHeader";

const steps = [
  { icon: GraduationCap, title: "You today", detail: "Business student, year 3", tag: "Now" },
  { icon: Award, title: "Skills to learn", detail: "Google Ads, Meta Business, Analytics", tag: "1–3 months" },
  { icon: Briefcase, title: "Marketing Intern", detail: "Apply to 5 matched internships", tag: "3–6 months" },
  { icon: Sparkles, title: "Digital Marketing Specialist", detail: "Get HubSpot certified", tag: "Year 1" },
  { icon: Rocket, title: "Brand Manager", detail: "Lead campaigns, build a portfolio", tag: "Year 3+" },
];

export function AIRoadmap() {
  const [generated, setGenerated] = useState(true);
  return (
    <section id="ai" className="relative py-40 section-indigo">
      <div className="absolute inset-0 -z-10 bg-grid opacity-10" />
      <div className="absolute top-1/3 left-0 -z-10 h-[600px] w-[600px] rounded-full bg-white/5 blur-[120px] animate-drift" />
      <div className="absolute bottom-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-white/8 blur-[100px] animate-drift" style={{ animationDelay: "-7s" }} />
      
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="AI Career Path Generator"
          title={<>From confused student to <span className="text-white">clear career path</span> in minutes.</>}
          subtitle="Tell the AI about you. Get a visual roadmap of skills, internships, certifications, and future roles."
          light
        />

        <div className="mt-24 grid gap-12 lg:grid-cols-[420px_1fr]">
          <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-10 shadow-card hover-lift transition-all duration-500">
            <div className="flex items-center gap-3 text-sm font-semibold text-white">
              <Wand2 className="h-5 w-5 text-white" /> Generate roadmap
            </div>
            <div className="mt-8 space-y-6">
              <div>
                <Label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Degree</Label>
                <Input defaultValue="Business Administration" className="mt-3 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-white/40 h-12 transition-all" />
              </div>
              <div>
                <Label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Interests</Label>
                <Input defaultValue="Marketing, content, brands" className="mt-3 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-white/40 h-12 transition-all" />
              </div>
              <div>
                <Label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Skills</Label>
                <Input defaultValue="Canva, basic Excel, writing" className="mt-3 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-white/40 h-12 transition-all" />
              </div>
              <Button onClick={() => setGenerated(true)} className="w-full bg-white text-foreground hover:bg-white/90 h-14 text-sm font-semibold hover-lift shadow-glow">
                <Sparkles className="mr-2 h-5 w-5" /> Generate Roadmap
              </Button>
              <p className="text-xs text-white/60 text-center font-medium">Powered by AI · Personalized to UAE market</p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-10 shadow-card md:p-12 hover-lift transition-all duration-500">
            <div className="mb-10 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-white/70 font-semibold">Your roadmap</div>
                <div className="text-2xl font-semibold text-white mt-2">Business → Brand Manager</div>
              </div>
              <span className="rounded-full bg-white/20 px-5 py-2 text-xs font-semibold text-white border-white/30">{generated ? "Ready" : "Draft"}</span>
            </div>

            <ol className="relative space-y-8 border-l-2 border-dashed border-white/30 pl-10">
              {steps.map((s, i) => (
                <li key={i} className="relative animate-fade-up" style={{ animationDelay: `${i * 120}ms` }}>
                  <div className="absolute -left-[50px] grid h-14 w-14 place-items-center rounded-full bg-white text-foreground shadow-glow">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-6 hover:border-white/30 transition-all duration-300 hover-lift">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-semibold text-white text-xl">{s.title}</div>
                      <span className="rounded-xl bg-white/20 px-4 py-1.5 text-[11px] text-white font-semibold">{s.tag}</span>
                    </div>
                    <div className="mt-3 text-lg text-white/80 leading-relaxed">{s.detail}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
