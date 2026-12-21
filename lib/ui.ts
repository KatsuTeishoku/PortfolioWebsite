const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 font-display text-sm font-semibold tracking-wide transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export const buttonPrimary = `action-primary ${buttonBase} bg-accent text-background shadow-[0_8px_24px_-12px_var(--accent)] hover:-translate-y-0.5 hover:brightness-110`;

export const buttonSecondary = `action-secondary ${buttonBase} border border-hairline bg-card/60 text-foreground hover:-translate-y-0.5 hover:border-accent hover:text-accent`;

export const buttonGhost = `action-ghost ${buttonBase} px-3 text-muted hover:text-accent`;

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
