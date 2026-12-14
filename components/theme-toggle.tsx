'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

// true on the client, false during server render — avoids a hydration
// mismatch, since the saved theme is only known in the browser.
const noopSubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  // Same-size placeholder so the navbar doesn't shift once the icon appears
  if (!mounted) return <span className="block w-[38px] h-[38px]" aria-hidden="true" />;

  const isDark = resolvedTheme !== 'light';
  const label = `Switch to ${isDark ? 'light' : 'dark'} mode`;

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2 rounded-lg border border-border hover:bg-card transition-colors"
      title={label}
      aria-label={label}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-accent" />
      ) : (
        <Moon className="w-5 h-5 text-accent" />
      )}
    </button>
  );
}
