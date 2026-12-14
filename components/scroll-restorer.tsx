'use client';

import { useEffect } from 'react';

/**
 * Starts a fresh visit at the top of the page, while still honouring
 * links to a section (e.g. /#projects) and back/forward navigation.
 * Placed in layout.tsx to run once on every page load.
 */
export default function ScrollRestorer() {
  useEffect(() => {
    // A deep link to a section — let the browser scroll to it.
    if (window.location.hash) return;

    // Back/forward — let the browser restore where the visitor was.
    const [nav] = performance.getEntriesByType(
      'navigation'
    ) as PerformanceNavigationTiming[];
    if (nav?.type === 'back_forward') return;

    // Defer to ensure all child components (including chat init) have run first
    const id = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' } as ScrollToOptions);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return null;
}
