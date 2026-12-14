/* Console building blocks shared by every section. */

export function Panel({
  id,
  title,
  right,
  children,
  className = '',
  panelRef,
}: {
  id?: string;
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  panelRef?: React.Ref<HTMLElement>;
}) {
  return (
    <section
      ref={panelRef}
      id={id}
      aria-label={title}
      className={`scroll-mt-28 rounded-lg border border-border bg-card lg:scroll-mt-20 ${className}`}
    >
      <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{title}</h2>
        {right}
      </header>
      {children}
    </section>
  );
}

export function StatusDot({ live }: { live: boolean }) {
  return live ? (
    <span className="status-ping inline-block h-2 w-2 shrink-0 rounded-full bg-ok text-ok" aria-hidden="true" />
  ) : (
    <span className="inline-block h-2 w-2 shrink-0 rounded-full border border-muted-foreground" aria-hidden="true" />
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
      {children}
    </span>
  );
}
