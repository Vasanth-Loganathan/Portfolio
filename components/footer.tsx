import { ArrowUp } from 'lucide-react';
import { profile } from '@/lib/portfolio';

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 pb-2 font-mono text-[11px] text-dim">
      <p>
        © {new Date().getFullYear()} {profile.name} · built with Next.js · deployed on Vercel
      </p>
      <a href="#overview" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
        back to top <ArrowUp className="h-3 w-3" />
      </a>
    </footer>
  );
}
