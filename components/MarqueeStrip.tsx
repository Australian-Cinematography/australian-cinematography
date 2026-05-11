'use client';
import { useEffect, useState } from 'react';
import { getMarqueeWords } from '../lib/wordpress';
import { ET } from './UI';

export default function MarqueeStrip() {
  const [words, setWords] = useState<string[]>([]);
  
  useEffect(() => {
    getMarqueeWords().then(setWords);
  }, []);

  if (!words.length) return null;

  return (
    <section className="border-y border-white/10 bg-white/[0.02] py-5 overflow-hidden">
      <div className="whitespace-nowrap text-sm uppercase tracking-[0.42em] text-white/35 flex w-[200%] animate-marquee">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className="mr-8 flex">
            {words.map((word, j) => (
              <ET key={j} tag="span" className="mr-8 inline-block">{word}.</ET>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}
