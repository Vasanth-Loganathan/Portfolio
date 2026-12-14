import { Activity, Briefcase, FolderGit2, Layers, LayoutDashboard, Mail, Server } from 'lucide-react';
import { services } from '@/lib/portfolio';

export const sections = [
  { href: '#overview', label: 'Overview', icon: LayoutDashboard },
  { href: '#experience', label: 'Experience', icon: Briefcase },
  { href: '#services', label: 'Services', icon: Server, count: services.length },
  { href: '#repos', label: 'Repositories', icon: FolderGit2 },
  { href: '#stack', label: 'Stack', icon: Layers },
  { href: '#activity', label: 'Activity log', icon: Activity },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export default function SideNav() {
  return (
    <aside className="sticky top-[57px] hidden h-[calc(100vh-57px)] w-56 shrink-0 border-r border-border px-3 py-6 lg:block">
      <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Workspace</p>
      <nav aria-label="Sections" className="space-y-0.5">
        {sections.map(({ href, label, icon: Icon, count }) => (
          <a
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Icon className="h-4 w-4" />
            <span className="flex-1">{label}</span>
            {count && <span className="font-mono text-xs text-dim">{count}</span>}
          </a>
        ))}
      </nav>
      <div className="mt-8 border-t border-border px-3 pt-6 font-mono text-[11px] leading-relaxed text-dim">
        region: in-south-1
        <br />
        base: Coimbatore, IN
        <br />
        <span className="mt-3 inline-block">⌘K / Ctrl+K — commands</span>
      </div>
    </aside>
  );
}
