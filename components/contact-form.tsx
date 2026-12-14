'use client';

import { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { profile } from '@/lib/portfolio';

type State =
  | { status: 'idle' }
  | { status: 'sending' }
  | { status: 'sent'; name: string }
  | { status: 'error'; message: string };

const field =
  'w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-dim transition-colors focus:border-ok focus:outline-none focus:ring-1 focus:ring-ok/30 disabled:opacity-50';
const label = 'mb-1.5 block font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground';

export default function ContactForm() {
  const [state, setState] = useState<State>({ status: 'idle' });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const payload = { name: data.name.trim(), email: data.email.trim(), message: data.message.trim() };

    setState({ status: 'sending' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Something went wrong');
      form.reset();
      setState({ status: 'sent', name: payload.name });
    } catch (err) {
      setState({ status: 'error', message: err instanceof Error ? err.message : 'Something went wrong' });
    }
  }

  if (state.status === 'sent') {
    return (
      <div className="rounded-md border border-ok/40 bg-ok/5 px-4 py-4 font-mono text-sm" role="status">
        <p className="text-ok">202 Accepted</p>
        <p className="mt-1 text-muted-foreground">
          Thanks, {state.name} — your message is in my inbox. I&apos;ll reply by email.
        </p>
        <button
          onClick={() => setState({ status: 'idle' })}
          className="mt-3 text-xs text-dim underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          send another
        </button>
      </div>
    );
  }

  const sending = state.status === 'sending';

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            Name
          </label>
          <input id="cf-name" name="name" required maxLength={100} autoComplete="name" disabled={sending} className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            disabled={sending}
            className={field}
          />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className={label}>
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          disabled={sending}
          placeholder="A role, a project, or a question about one of the services"
          className={`${field} resize-y`}
        />
      </div>

      {state.status === 'error' && (
        <p className="font-mono text-xs text-pending" role="alert">
          {state.message.replace(/\.$/, '')}. You can also email{' '}
          <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
            {profile.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {sending ? 'Sending…' : 'Send request'}
      </button>
    </form>
  );
}
