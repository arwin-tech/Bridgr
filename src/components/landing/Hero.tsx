import { ArrowRight, Sparkles, Briefcase, Building2, Users, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-students.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center section-navy">
      {/* Subtle overlay for text readability */}
      <div className="absolute inset-0 -z-5 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
      
      {/* Softer background effects */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-10" />
      
      {/* Reduced opacity orbs for better contrast */}
      <div className="absolute -top-60 -right-40 -z-10 h-[800px] w-[800px] rounded-full bg-white/5 blur-[120px] animate-drift" />
      <div className="absolute -bottom-60 -left-40 -z-10 h-[700px] w-[700px] rounded-full bg-white/8 blur-[100px] animate-drift" style={{ animationDelay: "-10s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] rounded-full bg-white/5 blur-[140px] animate-morph" />

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-4 py-32 md:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-fade-up">
          {/* Badge with dark glass effect for contrast */}
          <div className="inline-flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-xl px-5 py-2 text-xs font-semibold tracking-wide border border-white/20">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
            <span className="text-white">Built for UAE university students</span>
            <span className="text-white/70">· Dubai · Sharjah · Abu Dhabi</span>
          </div>
          
          {/* Headline with high contrast */}
          <h1 className="mt-12 text-5xl font-semibold tracking-tight leading-[1.08] md:text-7xl text-balance text-white">
            Launch Your Career <span className="text-white/90">Before Graduation</span>
          </h1>
          
          {/* Subtitle with improved readability */}
          <p className="mt-8 max-w-xl text-xl text-white/80 leading-relaxed text-balance font-normal">
            Find internships, build connections, gain experience, and discover your career path with Bridgr.
          </p>

          {/* CTA buttons with high contrast */}
          <div className="mt-12 flex flex-wrap gap-4">
            <Button size="lg" className="bg-white text-foreground hover:bg-white/90 h-14 px-10 text-base font-semibold hover-lift shadow-glow">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-base font-semibold border-white/30 text-white bg-white/10 hover:bg-white/20 hover:border-white/40 transition-all backdrop-blur-sm">
              Explore Internships
            </Button>
          </div>

          {/* Social proof with better contrast */}
          <div className="mt-16 flex items-center gap-6 text-sm">
            <div className="flex -space-x-4">
              {["L","O","S","Y","R"].map((c, i) => (
                <span key={i} className="grid h-10 w-10 place-items-center rounded-full bg-white text-[11px] font-semibold text-foreground ring-4 ring-white/20 shadow-soft">{c}</span>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-white font-semibold text-base">2,400+</span>
              <span className="text-white/70 text-xs">students joined this month</span>
            </div>
          </div>

          {/* Stats with high contrast */}
          <div className="mt-16 grid grid-cols-3 gap-12 max-w-xl">
            {[
              { icon: Users, label: "Students", value: "50K+" },
              { icon: Briefcase, label: "Opportunities", value: "1,200+" },
              { icon: Building2, label: "Companies", value: "300+" },
            ].map((s) => (
              <div key={s.label} className="space-y-2">
                <s.icon className="h-7 w-7 text-white/90" />
                <div className="text-4xl font-semibold tracking-tight text-white">{s.value}</div>
                <div className="text-sm text-white/70 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero image with dark glassmorphism */}
        <div className="relative animate-fade-up [animation-delay:200ms]">
          <div className="relative rounded-[2.5rem] border border-white/20 bg-white/10 backdrop-blur-xl p-5 shadow-glow hover-lift transition-all duration-500">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
            <img
              src={heroImg}
              alt="UAE university students collaborating on Bridgr"
              width={1280}
              height={1024}
              className="h-auto w-full rounded-[2rem] shadow-float"
            />
            <div className="absolute -bottom-6 left-10 right-10 h-20 rounded-3xl bg-white/20 blur-[80px] opacity-40 -z-10" />
          </div>
          
          {/* Floating cards with dark glass */}
          <FloatingCard className="absolute -left-8 top-20 animate-float shadow-card" icon={<Briefcase className="h-4 w-4" />} title="New Internship" subtitle="Marketing Intern · Dubai" />
          <FloatingCard className="absolute -right-8 bottom-24 animate-float [animation-delay:2s] shadow-card" icon={<Zap className="h-4 w-4" />} title="AI Roadmap Ready" subtitle="3 next steps suggested" />
          <FloatingCard className="absolute -right-6 top-40 hidden lg:flex animate-float [animation-delay:3.5s] shadow-card" icon={<ShieldCheck className="h-4 w-4" />} title="Verified Company" subtitle="Trusted UAE employer" />
        </div>
      </div>
    </section>
  );
}

function FloatingCard({ className, icon, title, subtitle }: { className?: string; icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className={`flex items-center gap-4 rounded-2xl bg-white/15 backdrop-blur-xl p-5 pr-7 shadow-float border border-white/20 hover-glow transition-all duration-300 ${className ?? ""}`}>
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-white text-foreground shadow-soft">{icon}</div>
      <div>
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="text-xs text-white/70 mt-1">{subtitle}</div>
      </div>
    </div>
  );
}
