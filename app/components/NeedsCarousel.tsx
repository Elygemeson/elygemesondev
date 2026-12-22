'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

export type NeedCard = {
  need: string;
  answer: string;
  href: string;
  project: string;
  art: ReactNode;
  cover: { src: string; alt: string; width: number; height: number };
};

/** Velocidade da passagem automática, em pixels por segundo. */
const SPEED = 38;
/** Depois de um toque, clique ou rolagem, a passagem espera este tempo antes de voltar. */
const RESUME_AFTER = 4500;

const noSubscription = () => () => {};

/**
 * Frases de clientes em cards que passam sozinhos, em ciclo. Para ao passar o mouse, tocar,
 * focar ou usar as teclas, e tem botão de pausa. Com movimento reduzido, nada anda sozinho.
 */
export default function NeedsCarousel({ cards }: { cards: NeedCard[] }) {
  const n = cards.length;
  const track = useRef<HTMLUListElement>(null);
  const hold = useRef({ hover: false, focus: false, until: 0, wait: 0, user: false });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // As cópias para o ciclo só entram no navegador: o HTML e o Google veem cada frase uma vez.
  const loop = useSyncExternalStore(noSubscription, () => true, () => false);
  const still = useSyncExternalStore(
    noSubscription,
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => true,
  );

  const items = () => [...(track.current?.children ?? [])] as HTMLElement[];
  const offsetOf = (item: HTMLElement) => item.offsetLeft - items()[0].offsetLeft;
  /** Largura de uma volta completa: do primeiro card ao primeiro da cópia. */
  const lap = () => (loop && items()[n] ? offsetOf(items()[n]) : Infinity);
  const nearest = () => {
    const el = track.current!;
    return items().reduce(
      (best, item, i, all) =>
        Math.abs(offsetOf(item) - el.scrollLeft) < Math.abs(offsetOf(all[best]) - el.scrollLeft) ? i : best,
      0,
    );
  };
  /** Pede uma pausa; o ciclo de animação converte em horário no próximo quadro. */
  const pauseFor = (ms = RESUME_AFTER) => {
    hold.current.wait = ms;
  };

  // Card atual, para a trilha de progresso, e volta ao início do ciclo quando a rolagem manual termina.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let settle: ReturnType<typeof setTimeout>;
    const update = () => {
      frame = 0;
      setActive(nearest() % n);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
      clearTimeout(settle);
      settle = setTimeout(() => {
        if (!el.classList.contains('is-drifting') && el.scrollLeft >= lap()) el.scrollLeft -= lap();
      }, 160);
    };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
    // nearest e lap leem o DOM na hora; dependem só de haver cópias.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loop, n]);

  // Passagem automática, só enquanto a seção está na tela.
  useEffect(() => {
    const el = track.current;
    if (!el || !loop || still) return;
    let frame = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let visible = false;

    const tick = (now: number) => {
      const h = hold.current;
      if (h.wait) {
        h.until = now + h.wait;
        h.wait = 0;
      }
      const dt = Math.min(now - (last || now), 50);
      last = now;
      const drift = visible && !document.hidden && !h.hover && !h.focus && !h.user && now > h.until;
      el.classList.toggle('is-drifting', drift);
      if (drift) {
        pos += (SPEED * dt) / 1000;
        if (pos >= lap()) pos -= lap();
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(el);
    frame = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.classList.remove('is-drifting');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loop, still]);

  function goTo(index: number) {
    const el = track.current;
    const target = items()[index];
    if (!el || !target) return;
    pauseFor();
    el.classList.remove('is-drifting');
    el.scrollTo({ left: offsetOf(target), behavior: still ? 'auto' : 'smooth' });
  }

  function step(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    let index = nearest();
    // No primeiro card, salta para a cópia idêntica à direita: assim também há um card antes dele.
    if (dir === -1 && index === 0 && loop) {
      el.scrollLeft += lap();
      index = n;
    }
    goTo(Math.min(index + dir, items().length - 1));
  }

  /** Vai ao card escolhido na trilha, pelo caminho mais curto entre as cópias. */
  function jump(i: number) {
    const el = track.current;
    if (!el) return;
    const options = loop ? [i, i + n, i + 2 * n] : [i];
    goTo(options.reduce((a, b) => (Math.abs(offsetOf(items()[b]) - el.scrollLeft) < Math.abs(offsetOf(items()[a]) - el.scrollLeft) ? b : a)));
  }

  const copies = loop ? 3 : 1;

  return (
    <div>
      <ul
        ref={track}
        className="needs-track"
        aria-label="Problemas que já resolvi"
        onPointerEnter={(e) => e.pointerType === 'mouse' && (hold.current.hover = true)}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'mouse') return;
          hold.current.hover = false;
          pauseFor(900);
        }}
        onPointerDown={() => pauseFor()}
        onTouchMove={() => pauseFor()}
        onWheel={() => pauseFor()}
        onFocus={() => (hold.current.focus = true)}
        onBlur={() => (hold.current.focus = false)}
      >
        {Array.from({ length: copies }, (_, copy) =>
          cards.map((c, i) => (
            <li key={`${copy}-${c.need}`} className="needs-item" aria-hidden={copy > 0 || undefined}>
              <Link
                href={c.href}
                tabIndex={copy > 0 ? -1 : undefined}
                className="needs-card group"
                data-active={i === active || undefined}
              >
                <span className="needs-art">{c.art}</span>
                <span className="mt-6 block text-[1.45rem] font-semibold leading-[1.2] tracking-tight">
                  <span className="text-copper" aria-hidden="true">
                    “
                  </span>
                  {c.need}
                  <span className="text-copper" aria-hidden="true">
                    ”
                  </span>
                </span>
                <span className="mb-6 mt-3 block text-soft">{c.answer}</span>
                <span className="needs-shot">
                  <Image
                    src={c.cover.src}
                    alt={copy > 0 ? '' : c.cover.alt}
                    width={c.cover.width}
                    height={c.cover.height}
                    sizes="352px"
                    className="h-full w-full object-cover object-left-top"
                  />
                </span>
                <span className="needs-foot">
                  <span>
                    <span className="sr-only">Ver o projeto </span>
                    {c.project}
                  </span>
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </li>
          )),
        )}
      </ul>

      <div className="wrap mt-8 flex items-center justify-between gap-4">
        <ol className="needs-trace" aria-label="Escolher card">
          {cards.map((c, i) => (
            <li key={c.need}>
              <button
                type="button"
                onClick={() => jump(i)}
                aria-label={`Card ${i + 1} de ${n}: ${c.need}`}
                aria-current={i === active || undefined}
                data-lit={i <= active || undefined}
              />
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden tabular-nums text-soft sm:inline" aria-hidden="true">
            {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          {loop && !still && (
            <button
              type="button"
              className="key size-11 cursor-pointer sm:size-12"
              onClick={() => {
                hold.current.user = !paused;
                setPaused(!paused);
              }}
              aria-label={paused ? 'Continuar a passagem dos cards' : 'Pausar a passagem dos cards'}
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                <path d={paused ? 'M8 5.5v13l10.5-6.5Z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
              </svg>
            </button>
          )}
          {/* No celular as setas não cabem ao lado da trilha: ali a navegação é arrastando o dedo. */}
          <button
            type="button"
            className="key size-12 cursor-pointer text-xl max-[479px]:hidden"
            onClick={() => step(-1)}
            aria-label="Card anterior"
          >
            ‹
          </button>
          <button
            type="button"
            className="key size-12 cursor-pointer text-xl max-[479px]:hidden"
            onClick={() => step(1)}
            aria-label="Próximo card"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
