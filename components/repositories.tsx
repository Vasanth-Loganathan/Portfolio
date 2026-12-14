import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { getRepos } from '@/lib/github';
import { profile } from '@/lib/portfolio';
import { Panel } from './panel';

// GitHub's own language colours, for the dot next to each repo
const languageColor: Record<string, string> = {
  Python: '#3572A5',
  Kotlin: '#A97BFF',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  HTML: '#E34C26',
  C: '#555555',
  Java: '#B07219',
  'Jupyter Notebook': '#DA5B0B',
};

const month = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export default async function Repositories() {
  const repos = await getRepos();

  return (
    <Panel
      id="repos"
      title="Repositories"
      right={
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-dim transition-colors hover:text-foreground"
        >
          {repos.length} more · github
          <ArrowUpRight className="h-3 w-3" />
        </a>
      }
    >
      <div className="hidden grid-cols-[220px_1fr_150px_80px] gap-4 border-b border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-dim md:grid">
        <span>Name</span>
        <span>Description</span>
        <span>Language</span>
        <span className="text-right">Pushed</span>
      </div>
      <ul>
        {repos.map((r) => (
          <li key={r.name} className="border-b border-border last:border-b-0">
            <div className="group relative grid gap-1 px-4 py-3 transition-colors hover:bg-muted md:grid-cols-[220px_1fr_150px_80px] md:items-center md:gap-4">
              <span className="flex min-w-0 items-center gap-2">
                {/* Stretched link: the whole row opens the repo */}
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate font-mono text-sm after:absolute after:inset-0 group-hover:text-ok"
                >
                  {r.name}
                </a>
                {r.homepage && (
                  <a
                    href={r.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${r.name} live site`}
                    title="Live site"
                    className="relative z-10 text-dim transition-colors hover:text-ok"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </span>
              <span className={`text-sm ${r.description ? 'text-muted-foreground' : 'font-mono text-xs text-dim'}`}>
                {r.description ?? '—'}
              </span>
              <span className="flex items-center gap-4 md:contents">
                <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  {r.language && (
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: languageColor[r.language] ?? 'var(--dim)' }}
                      aria-hidden="true"
                    />
                  )}
                  {r.language ?? '—'}
                </span>
                <span className="font-mono text-xs text-dim md:text-right">{month(r.pushedAt)}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
