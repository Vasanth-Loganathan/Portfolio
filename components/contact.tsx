import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { profile } from '@/lib/portfolio';
import ContactForm from './contact-form';
import { Panel } from './panel';

const links = [
  { href: `mailto:${profile.email}`, label: 'Email', sub: profile.email, icon: Mail },
  { href: profile.linkedin, label: 'LinkedIn', sub: 'in/vasanthloganathan', icon: Linkedin },
  { href: profile.github, label: 'GitHub', sub: 'Vasanth-Loganathan', icon: Github },
  { href: profile.twitter, label: 'X / Twitter', sub: profile.twitterHandle, icon: Twitter },
];

export default function Contact() {
  return (
    <Panel id="contact" title="Open a request" right={<span className="font-mono text-[11px] text-ok">POST /contact</span>}>
      <div className="space-y-5 p-4 md:p-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Hiring, collaborating, or curious about one of the services? Send a message and I&apos;ll reply by
          email.
        </p>

        <ContactForm />

        <ul className="grid gap-2 sm:grid-cols-2">
          {links.map(({ href, label, sub, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-md border border-border px-3 py-2.5 transition-colors hover:border-muted-foreground hover:bg-muted"
              >
                <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0">
                  <span className="block text-sm">{label}</span>
                  <span className="block truncate font-mono text-[11px] text-dim">{sub}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
