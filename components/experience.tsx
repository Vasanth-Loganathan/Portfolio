import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { experience, type Role } from '@/lib/portfolio';
import { Chip, Panel } from './panel';

const tone: Record<Role['status']['tone'], string> = {
  ok: 'border-ok/40 text-ok',
  pending: 'border-pending/40 text-pending',
  muted: 'border-border text-muted-foreground',
};

export default function Experience() {
  return (
    <Panel
      id="experience"
      title="Experience"
      right={<span className="font-mono text-[11px] text-dim">{experience.length} entries</span>}
    >
      <ol>
        {experience.map((role) => {
          const Icon = role.kind === 'education' ? GraduationCap : Briefcase;
          return (
            <li key={role.id} className="border-b border-border px-4 py-5 last:border-b-0 md:px-5">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div className="flex min-w-0 gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-border bg-background text-muted-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold leading-snug">{role.title}</h3>
                    <p className="text-sm text-muted-foreground">{role.org}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-11 sm:pl-0">
                  <span className="font-mono text-xs text-dim">{role.when}</span>
                  <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tone[role.status.tone]}`}>
                    {role.status.label}
                  </span>
                </div>
              </div>

              {role.highlight && (
                <p className="mt-4 ml-11 inline-flex items-center gap-2 rounded-md border border-ok/30 bg-ok/10 px-3 py-1.5 text-sm font-medium text-ok">
                  <Award className="h-4 w-4" /> {role.highlight}
                </p>
              )}

              {role.points.length > 0 && (
                <ul className="mt-4 ml-11 space-y-2.5">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ok" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {role.tech.length > 0 && (
                <div className="mt-4 ml-11 flex flex-wrap gap-1.5">
                  {role.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
