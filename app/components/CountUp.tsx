'use client';

import { useEffect, useRef } from 'react';

const DURATION = 1400;

/** Conta até o valor quando ele aparece na tela. O HTML já sai com o número final. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const target = Number(value.replace(/\D/g, ''));
    if (!el || target < 10 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const prefix = value.startsWith('+') ? '+' : '';
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
          const n = Math.round(target * (1 - (1 - t) ** 4));
          el.textContent = t < 1 ? prefix + String(n).replace(/\B(?=(\d{3})+$)/g, '.') : value;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
    </>
  );
}
