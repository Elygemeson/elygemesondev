'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Quando o teclado aparece, as teclas são "digitadas" uma a uma, piscando na cor de cada marca. */
export default function KeyboardTyping({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.typing = '';
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <dl ref={ref} className="keyboard">
      {children}
    </dl>
  );
}
