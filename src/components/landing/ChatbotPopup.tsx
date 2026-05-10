import { useState } from "react";
import { MessageSquare, X, Sparkles, Send } from "lucide-react";

export function ChatbotPopup() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 overflow-hidden rounded-2xl border border-border bg-card shadow-glow animate-fade-up">
          <div className="flex items-center justify-between bg-[var(--gradient-primary)] px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4" /> Career AI</div>
            <button onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <div className="space-y-3 p-4 text-sm">
            <div className="rounded-2xl rounded-tl-sm bg-secondary p-3 text-secondary-foreground">
              Hi! I'm your career assistant. Want me to suggest internships matching your degree?
            </div>
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[var(--gradient-primary)] p-3 text-primary-foreground">
              Yes — I'm a 2nd-year business student.
            </div>
            <div className="rounded-2xl rounded-tl-sm bg-secondary p-3 text-secondary-foreground">
              Great! I found 7 matched opportunities and a 5-step roadmap. Want to see them?
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-border p-3">
            <input className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Ask anything…" />
            <button className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--gradient-primary)] text-primary-foreground"><Send className="h-4 w-4" /></button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="grid h-14 w-14 place-items-center rounded-full bg-[var(--gradient-primary)] text-primary-foreground shadow-glow transition-transform hover:scale-105"
        aria-label="Open AI assistant"
      >
        {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </button>
    </div>
  );
}
