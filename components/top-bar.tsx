import CommandPalette from './command-palette';
import ThemeToggle from './theme-toggle';
import { StatusDot } from './panel';
import { profile } from '@/lib/portfolio';
import { sections } from './side-nav';

export default function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#overview" className="flex min-w-0 items-center gap-3 font-mono text-sm">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-accent text-xs font-bold text-accent-foreground">
            VL
          </span>
          <span className="truncate">vasanth-loganathan</span>
          <span className="hidden rounded border border-border px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground md:inline">
            prod
          </span>
        </a>

        <div className="flex items-center gap-2 md:gap-3">
          <span className="hidden items-center gap-2 font-mono text-xs text-muted-foreground sm:flex">
            <StatusDot live />
            <span className="text-ok">{profile.status}</span>
          </span>
          <CommandPalette />
          <ThemeToggle />
        </div>
      </div>

      {/* Section tabs — phones and tablets (the sidebar takes over on desktop) */}
      <nav aria-label="Sections" className="flex gap-1 overflow-x-auto border-t border-border px-3 py-1.5 lg:hidden">
        {sections.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="shrink-0 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
