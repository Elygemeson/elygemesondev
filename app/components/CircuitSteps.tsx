'use client';

import { useEffect, useRef, useState } from 'react';

type Step = { title: string; text: string };

/** Etapas ligadas por uma trilha de circuito que se energiza conforme a página rola. */
export default function CircuitSteps({ steps }: { steps: Step[] }) {
  const list = useRef<HTMLOListElement>(null);
  const live = useRef<SVGPathElement>(null);
  const spark = useRef<SVGCircleElement>(null);
  const [path, setPath] = useState('');

  // A trilha é desenhada a partir da posição real dos contatos, para manter as dobras em 45°.
  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const draw = () => {
      const box = ol.getBoundingClientRect();
      const points = [...ol.querySelectorAll('[data-node]')].map((node) => {
        const r = node.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      setPath(
        points
          .map((p, i) => {
            if (i === 0) return `M${p.x} ${p.y}`;
            const prev = points[i - 1];
            const middle = (prev.y + p.y) / 2;
            const bend = Math.abs(p.x - prev.x) / 2;
            return `V${middle - bend}L${p.x} ${middle + bend}V${p.y}`;
          })
          .join(''),
      );
    };
    const observer = new ResizeObserver(draw);
    observer.observe(ol);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ol = list.current;
    const line = live.current;
    if (!ol || !line || !path) return;

    const nodes = [...ol.querySelectorAll<HTMLElement>('[data-node]')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const length = line.getTotalLength();
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = ol.getBoundingClientRect();
      const progress = still ? 1 : Math.min(Math.max((innerHeight * 0.68 - box.top) / box.height, 0), 1);
      const head = line.getPointAtLength(progress * length);
      line.style.strokeDashoffset = String(1 - progress);
      spark.current?.setAttribute('transform', `translate(${head.x} ${head.y})`);
      spark.current?.setAttribute('opacity', progress > 0 && progress < 1 ? '1' : '0');
      nodes.forEach((node) => {
        const r = node.getBoundingClientRect();
        const reached = progress > 0 && head.y >= r.top - box.top + r.height / 2 - 1;
        node.toggleAttribute('data-on', reached);
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [path]);

  return (
    <ol ref={list} className="relative grid gap-12 self-center lg:gap-14">
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
        <path d={path} stroke="#39415280" strokeWidth="10" />
        <path d={path} stroke="#475066" strokeWidth="2" />
        <path ref={live} d={path} className="circuit-live" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
        <circle ref={spark} r="4.5" className="circuit-spark" opacity="0" />
      </svg>
      {steps.map((s, i) => (
        <li key={s.title} className="relative grid grid-cols-[5.25rem_1fr]">
          <span data-node className={`circuit-node ${i % 2 ? 'ml-6' : ''}`} aria-hidden="true">
            {i + 1}
          </span>
          <div className="pt-1.5">
            <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 max-w-[52ch] text-mist">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
