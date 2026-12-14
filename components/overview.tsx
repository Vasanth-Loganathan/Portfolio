'use client';

import { Download, Eye, Mail } from 'lucide-react';
import { viewResume, downloadResume } from '@/lib/resume';
import { kpis, profile } from '@/lib/portfolio';

export default function Overview() {
  return (
    <section id="overview" aria-label="Overview" className="scroll-mt-28 lg:scroll-mt-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <p className="font-mono text-xs text-dim">Overview</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">{profile.name}</h1>
          <p className="mt-1 font-mono text-sm text-ok">
            {profile.role} <span className="text-dim">·</span>{' '}
            <span className="text-muted-foreground">{profile.focus}</span>
          </p>
          <p className="mt-3 max-w-xl text-muted-foreground">{profile.tagline}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={viewResume}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-2 text-sm transition-colors hover:border-muted-foreground"
          >
            <Eye className="h-4 w-4" /> Resume
          </button>
          <button
            onClick={downloadResume}
            aria-label="Download resume"
            title="Download resume"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:border-muted-foreground"
          >
            <Download className="h-4 w-4" />
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" /> Contact
          </a>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map(({ label, value, sub }, i) => (
          <div
            key={label}
            className="reveal rounded-lg border border-border bg-card p-4"
            style={{ '--d': `${80 + i * 70}ms` } as React.CSSProperties}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums md:text-3xl">{value}</p>
            <p className="mt-1 truncate text-xs text-dim">{sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
