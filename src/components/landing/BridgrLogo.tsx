export function BridgrLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span className={`relative grid place-items-center rounded-xl bg-[var(--gradient-primary)] text-primary-foreground shadow-glow ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17c3-6 6-6 9 0s6 6 9 0" />
        <circle cx="3" cy="17" r="1.6" fill="currentColor" />
        <circle cx="21" cy="17" r="1.6" fill="currentColor" />
      </svg>
    </span>
  );
}
