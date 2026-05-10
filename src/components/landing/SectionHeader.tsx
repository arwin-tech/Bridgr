import type { ReactNode } from "react";

export function SectionHeader({ eyebrow, title, subtitle, center = true, light = false }: { eyebrow?: string; title: ReactNode; subtitle?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      {eyebrow && (
        <span className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide border ${light ? 'bg-white/10 border-white/20 text-white' : 'glass-strong text-primary border-primary/15'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-8 text-5xl font-semibold tracking-tight md:text-6xl leading-[1.08] ${light ? 'text-white' : 'text-foreground'}`}>{title}</h2>
      {subtitle && <p className={`mt-6 text-xl md:text-2xl leading-relaxed font-normal max-w-2xl mx-auto ${light ? 'text-white/80' : 'text-muted-foreground'}`}>{subtitle}</p>}
    </div>
  );
}
