'use client';

import { useEffect, useState } from 'react';

interface TextScrambleProps {
  text: string;
  duration?: number;
  onComplete?: () => void;
}

export default function TextScramble({ text, duration = 1200, onComplete }: TextScrambleProps) {
  // Start with the real text so the server-rendered HTML (what search engines
  // and no-JS visitors see) contains it; the scramble runs after hydration.
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
    let currentIteration = 0;
    const iterations = Math.ceil(duration / 30);
    const charsPerIteration = text.length / iterations;

    const scramble = () => {
      let result = '';
      for (let i = 0; i < text.length; i++) {
        if (i < currentIteration * charsPerIteration) {
          result += text[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setDisplayText(result);
      currentIteration++;

      if (currentIteration > iterations) {
        setDisplayText(text);
        clearInterval(scrambleInterval);
        onComplete?.();
      }
    };

    const scrambleInterval = setInterval(scramble, 30);

    return () => clearInterval(scrambleInterval);
  }, [text, duration, onComplete]);

  return <span>{displayText}</span>;
}
