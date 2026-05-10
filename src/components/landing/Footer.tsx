import { Twitter, Instagram, Linkedin, Github, Mail } from "lucide-react";
import { BridgrLogo } from "./BridgrLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 relative section-navy">
      <div className="absolute inset-0 -z-10 bg-grid opacity-10" />
      <div className="absolute top-0 left-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-white/5 blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-[350px] w-[350px] rounded-full bg-white/8 blur-[80px]" />
      
      <div className="mx-auto grid max-w-7xl gap-16 px-4 py-24 md:grid-cols-5 md:px-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 font-semibold">
            <BridgrLogo />
            <span className="text-xl text-white">Bridgr</span>
          </div>
          <p className="mt-6 max-w-sm text-lg text-white/70 leading-relaxed">
            Bridging students to real-world opportunities. Built for the next generation of UAE talent.
          </p>
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-3 max-w-sm">
            <Mail className="ml-2 h-5 w-5 text-white/70" />
            <input className="flex-1 bg-transparent px-3 py-2 text-sm outline-none text-white placeholder:text-white/50" placeholder="you@university.ae" />
            <button className="rounded-xl bg-white px-5 py-2 text-xs font-semibold text-foreground shadow-soft hover:bg-white/90 transition-opacity hover-lift">Subscribe</button>
          </div>
          <div className="mt-8 flex gap-3">
            {[Twitter, Instagram, Linkedin, Github].map((I, i) => (
              <a key={i} href="#" className="grid h-11 w-11 place-items-center rounded-xl border border-white/20 bg-white/10 transition-all duration-300 hover:bg-white/20 text-white hover:scale-105">
                <I className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        {[
          { title: "Company", links: ["About", "Careers", "Contact", "Press"] },
          { title: "Platform", links: ["Internships", "Micro-Internships", "AI Roadmap", "Network"] },
          { title: "Legal", links: ["Privacy Policy", "Terms", "Cookies"] },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-sm font-semibold text-white">{col.title}</div>
            <ul className="mt-6 space-y-4 text-sm text-white/70">
              {col.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-8 px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60 max-w-7xl mx-auto md:px-6">
        <div>© {new Date().getFullYear()} Bridgr · Made in the UAE for students.</div>
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-glow" /> All systems operational
        </div>
      </div>
    </footer>
  );
}
