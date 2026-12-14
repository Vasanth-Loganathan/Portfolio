'use client';

import { useMemo, useState } from 'react';
import type { IconType } from 'react-icons';
import { FaAws, FaJava } from 'react-icons/fa';
import {
  SiC,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGitlab,
  SiJavascript,
  SiJira,
  SiKotlin,
  SiMicropython,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpentelemetry,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRaspberrypi,
  SiReact,
  SiScikitlearn,
  SiSplunk,
  SiSpring,
  SiSpringboot,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
} from 'react-icons/si';
import { stack, usageOf, type Usage } from '@/lib/portfolio';
import { Panel } from './panel';

const icons: Record<string, IconType> = {
  Java: FaJava,
  Python: SiPython,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Kotlin: SiKotlin,
  C: SiC,
  'Spring Boot': SiSpringboot,
  'Spring WebFlux': SiSpring,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  FastAPI: SiFastapi,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss,
  AWS: FaAws,
  Terraform: SiTerraform,
  GitLab: SiGitlab,
  OpenTelemetry: SiOpentelemetry,
  Splunk: SiSplunk,
  Pandas: SiPandas,
  'Scikit-learn': SiScikitlearn,
  Streamlit: SiStreamlit,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  MicroPython: SiMicropython,
  'Raspberry Pi Pico W': SiRaspberrypi,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  Jira: SiJira,
};

function ToolIcon({ name }: { name: string }) {
  const Icon = icons[name];
  if (Icon) return <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  // No brand mark available — a two-letter badge keeps the row aligned
  return (
    <span
      className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] border border-current text-[7px] font-bold leading-none"
      aria-hidden="true"
    >
      {name.replace(/[^A-Za-z]/g, '').slice(0, 2)}
    </span>
  );
}

const kindStyle: Record<Usage['kind'], string> = {
  internship: 'text-ok',
  project: 'text-foreground',
  repo: 'text-muted-foreground',
};

export default function Stack() {
  const usage = useMemo(
    () => new Map(stack.flatMap(({ items }) => items).map((t) => [t, usageOf(t)] as const)),
    [],
  );
  const total = usage.size;
  const traced = [...usage.values()].filter((u) => u.length).length;
  const [selected, setSelected] = useState('Java');
  const hits = usage.get(selected) ?? [];

  return (
    <Panel
      id="stack"
      title="Stack"
      right={
        <span className="font-mono text-[11px] text-dim">
          {total} tools · {traced} traced to work
        </span>
      }
    >
      <div className="grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-3">
        {stack.map(({ group, items }) => (
          <div key={group} className="bg-card px-4 py-3.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">{group}</p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {items.map((item) => {
                const n = usage.get(item)!.length;
                const active = item === selected;
                const base =
                  'inline-flex items-center gap-1.5 rounded border px-2 py-1 font-mono text-[11px] transition-colors';
                return (
                  <li key={item}>
                    {n ? (
                      <button
                        onClick={() => setSelected(item)}
                        aria-pressed={active}
                        className={`${base} ${
                          active
                            ? 'border-ok bg-ok/10 text-ok'
                            : 'border-border text-foreground hover:border-muted-foreground'
                        }`}
                      >
                        <ToolIcon name={item} />
                        {item}
                        <span className={`tabular-nums ${active ? 'text-ok' : 'text-dim'}`}>{n}</span>
                      </button>
                    ) : (
                      <span className={`${base} border-border text-muted-foreground`}>
                        <ToolIcon name={item} />
                        {item}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Trace: where the selected tool was actually used */}
      <div className="border-t border-border px-4 py-3.5 font-mono text-xs" aria-live="polite">
        <p className="text-dim">
          <span className="text-ok">$</span> trace <span className="text-foreground">&quot;{selected}&quot;</span>{' '}
          — {hits.length} {hits.length === 1 ? 'match' : 'matches'}
        </p>
        <ul key={selected} className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
          {hits.map((u, i) => (
            <li key={u.label} className="reveal" style={{ '--d': `${i * 60}ms` } as React.CSSProperties}>
              <a
                href={u.href}
                {...(u.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group inline-flex items-baseline gap-2"
              >
                <span className="text-[10px] uppercase tracking-wider text-dim">{u.kind}</span>
                <span className={`${kindStyle[u.kind]} underline-offset-4 group-hover:underline`}>{u.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 text-[11px] text-dim">Select a tool with a count to see where it was used.</p>
      </div>
    </Panel>
  );
}
