import { featuredRepoNames, hiddenRepoNames, profile, repos as fallback, type Repo } from './portfolio';

type GitHubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

const user = profile.github.split('/').pop();

/**
 * Public, non-fork repositories that are not featured as services or hidden,
 * newest push first. Re-fetched at most once a day; falls back to the copy in
 * lib/portfolio.ts if GitHub is unreachable or rate-limits the build.
 */
export async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const data = (await res.json()) as GitHubRepo[];
    const known = new Map(fallback.map((r) => [r.name, r]));

    const list = data
      .filter((r) => !r.fork && !r.archived && !featuredRepoNames.has(r.name.toLowerCase()) && !hiddenRepoNames.has(r.name.toLowerCase()))
      .map<Repo>((r) => ({
        name: r.name,
        // Keep a hand-written description (e.g. "This site.") when GitHub has none
        description: r.description ?? known.get(r.name)?.description ?? null,
        language: r.language,
        url: r.html_url,
        pushedAt: r.pushed_at,
        homepage: r.homepage || null,
      }));
    return list.length ? list : fallback;
  } catch {
    return fallback;
  }
}
