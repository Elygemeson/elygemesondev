'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  /** Endereço ou nome mostrado na barra da janela. Sem ele, a tela ocupa tudo. */
  bar?: string;
};

/** Moldura de notebook em CSS. Começa fechada e abre uma vez, quando boa parte dela está visível. */
export default function Macbook({ children, bar }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.open = '';
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="mac">
      <span className="mac-lid">
        <span className="mac-screen">
          {bar && (
            <span className="mac-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{bar}</span>
            </span>
          )}
          {children}
        </span>
      </span>
      <span className="mac-base" aria-hidden="true" />
    </span>
  );
}
