'use client';

import { useRef, useState } from 'react';
import { Check, ExternalLink, Github } from 'lucide-react';
import { services } from '@/lib/portfolio';
import { Chip, Panel, StatusDot } from './panel';

export default function Services() {
  const [selectedId, setSelectedId] = useState(services[0].id);
  const selected = services.find((s) => s.id === selectedId) ?? services[0];
  const detailRef = useRef<HTMLElement>(null);

  // Below the side-by-side layout the detail sits under the list, so bring it
  // into view — otherwise a tap only changes the highlight.
  const select = (id: string) => {
    setSelectedId(id);
    if (window.matchMedia('(max-width: 1535px)').matches) {
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  };

  return (
    <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <Panel
        id="services"
        title="Services"
        right={<span className="font-mono text-[11px] text-dim">{services.length} total · select one</span>}
      >
        <div className="hidden grid-cols-[1fr_120px_190px] gap-4 border-b border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-dim md:grid 2xl:grid-cols-[1fr_170px]">
          <span>Name</span>
          <span className="2xl:hidden">Type</span>
          <span>Key metric</span>
        </div>
        <ul>
          {services.map((s) => {
            const active = s.id === selected.id;
            return (
              <li key={s.id} className="border-b border-border last:border-b-0">
                <button
                  onClick={() => select(s.id)}
                  aria-pressed={active}
                  className={`grid w-full gap-1 px-4 py-3 text-left transition-colors md:grid-cols-[1fr_120px_190px] md:items-center md:gap-4 2xl:grid-cols-[1fr_170px] ${
                    active ? 'bg-muted shadow-[inset_2px_0_0_var(--ok)]' : 'hover:bg-muted'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <StatusDot live={Boolean(s.live)} />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{s.title}</span>
                      <span className="block font-mono text-xs text-dim">
                        {s.slug}
                        {s.live ? ' · live' : ' · source'}
                        {s.team ? ' · team' : ''}
                      </span>
                    </span>
                  </span>
                  <span className="pl-5 text-xs text-muted-foreground md:pl-0 2xl:hidden">{s.kind}</span>
                  <span className="pl-5 font-mono text-xs md:pl-0">{s.headline}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel
        panelRef={detailRef}
        title={`Service · ${selected.slug}`}
        right={
          <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <StatusDot live={Boolean(selected.live)} />
            {selected.live ? 'live' : 'source available'}
          </span>
        }
      >
        {/* Keyed so the entry animation replays on each selection */}
        <div key={selected.id} className="p-5" aria-live="polite">
          <div className="reveal">
            <h3 className="text-xl font-semibold tracking-tight">{selected.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{selected.summary}</p>
            {selected.team && <p className="mt-2 font-mono text-xs text-pending">team project</p>}
          </div>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Pipeline</p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-2">
            {selected.pipeline.map(([stage, detail], i) => (
              <li
                key={stage}
                className="reveal flex items-start gap-3 rounded-md border border-border bg-background px-3 py-2.5"
                style={{ '--d': `${120 + i * 90}ms` } as React.CSSProperties}
              >
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ok/15 text-ok">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] text-dim">
                    {String(i + 1).padStart(2, '0')} · {stage}
                  </span>
                  <span className="block text-sm">{detail}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid grid-cols-3 divide-x divide-border rounded-md border border-border">
            {selected.stats.map(([k, v], i) => (
              <div key={k} className="reveal min-w-0 px-3 py-3" style={{ '--d': `${300 + i * 80}ms` } as React.CSSProperties}>
                <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-dim">{k}</p>
                <p className="mt-1 break-words text-sm font-semibold md:text-base">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {selected.stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {selected.live && (
              <a
                href={selected.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-4 w-4" /> Open live
              </a>
            )}
            <a
              href={selected.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2 text-sm transition-colors hover:border-muted-foreground"
            >
              <Github className="h-4 w-4" /> Source
            </a>
          </div>
        </div>
      </Panel>
    </div>
  );
}
