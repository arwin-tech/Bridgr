import { useEffect, useState } from "react";
import { Bell, Search, Menu, Moon, Sun, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BridgrLogo } from "./BridgrLogo";

const links = [
  { label: "Micro-Internships", href: "#micro" },
  { label: "AI Roadmap", href: "#ai" },
  { label: "Network", href: "#network" },
  { label: "Beginners", href: "#beginner" },
  { label: "Journey", href: "#journey" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-500 ${scrolled ? "border-b border-border/60 glass-strong shadow-soft" : "bg-background/0"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 md:px-6">
        <a href="#" className="flex items-center gap-3 font-semibold">
          <BridgrLogo className="h-10 w-10" />
          <span className="text-xl tracking-tight text-foreground">Bridgr</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-xl px-5 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground hover:bg-secondary/50">{l.label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search opportunities…" className="h-11 w-64 pl-11 bg-secondary/50 border-border/60 focus:bg-background focus:border-border/80 transition-all" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark((d) => !d)}
            className="grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-background/80 backdrop-blur-sm transition-all duration-300 hover:bg-secondary/50 hover:border-border hover:scale-105"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button className="relative grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-background/80 backdrop-blur-sm transition-all duration-300 hover:bg-secondary/50 hover:border-border hover:scale-105">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-primary animate-pulse-ring" />
          </button>
          <button className="hidden sm:flex items-center gap-3 rounded-full border border-border/60 bg-background/80 backdrop-blur-sm pl-1 pr-4 py-1.5 text-sm font-medium transition-all duration-300 hover:bg-secondary/50 hover:border-border hover:scale-105">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--gradient-primary)] text-[11px] font-semibold text-primary-foreground shadow-soft">RH</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>
          <Button size="sm" className="hidden sm:inline-flex bg-[var(--gradient-primary)] shadow-glow hover:opacity-95 h-11 px-6 text-sm font-semibold hover-lift">
            Get Started
          </Button>
          <button onClick={() => setOpen(!open)} className="md:hidden grid h-11 w-11 place-items-center rounded-xl border border-border/60 bg-background/80 backdrop-blur-sm transition-all duration-300 hover:bg-secondary/50" aria-label="Menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/60 glass-strong animate-fade-in">
          <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col gap-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-5 py-3.5 text-sm font-medium hover:bg-secondary/50 transition-colors">{l.label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
