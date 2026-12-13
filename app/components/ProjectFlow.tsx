'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type Stop = { title: string; text: string; art: ReactNode };

/** Intervalo, em ms, entre uma parada e a seguinte. */
const PACE = 1350;

/** Caminho da informação no projeto. Toca uma vez ao aparecer e pode ser repetido. */
export default function ProjectFlow({ stops }: { stops: Stop[] }) {
  const last = stops.length - 1;
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  // Começa completo: sem JavaScript ou com movimento reduzido, o desenho já está pronto.
  const [reached, setReached] = useState(last);

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout);
    setReached(-1);
    timers.current = Array.from({ length: last + 1 }, (_, i) => setTimeout(() => setReached(i), 250 + i * PACE));
  }, [last]);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setReached(-1);
          return;
        }
        observer.disconnect();
        play();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.current.forEach(clearTimeout);
    };
  }, [play]);

  return (
    <div ref={root}>
      <ol className="flow" style={{ '--stops': stops.length } as CSSProperties}>
        {stops.map((s, i) => (
          <li key={s.title} data-on={reached >= i || undefined} data-sent={reached > i || undefined}>
            {s.art}
            {i < last && <span className="flow-wire" aria-hidden="true" />}
            <div className="flow-text">
              <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 max-w-[30ch] text-mist">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <button type="button" onClick={play} className="key mt-12 min-h-11 cursor-pointer px-5 motion-reduce:hidden">
        Ver o caminho de novo
      </button>
    </div>
  );
}
