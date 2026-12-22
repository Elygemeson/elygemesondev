'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ComponentType } from 'react';
import { ChatIcon, HomeIcon, LaptopIcon, MailIcon, PersonIcon, QuestionIcon } from './icons';

type Item = { id: string; href: string; label: string; Icon: ComponentType<{ className?: string }> };

const items: Item[] = [
  { id: 'inicio', href: '/', label: 'Início', Icon: HomeIcon },
  { id: 'solucoes', href: '/#solucoes', label: 'Soluções', Icon: ChatIcon },
  { id: 'projetos', href: '/projetos', label: 'Projetos', Icon: LaptopIcon },
  { id: 'sobre', href: '/#sobre', label: 'Sobre', Icon: PersonIcon },
  { id: 'duvidas', href: '/#duvidas', label: 'Dúvidas', Icon: QuestionIcon },
];
const contact: Item = { id: 'contato', href: '/#contato', label: 'Contato', Icon: MailIcon };

/** Seções da página inicial que acendem o ponto do item correspondente. */
const sections = ['solucoes', 'projetos', 'sobre', 'duvidas', 'contato'];

/** Alcance da lupa, em pixels, e quanto o ícone sob o dedo cresce. */
const REACH = 90;
const GROW = 0.32;

/** Navegação do celular e do tablet no estilo do Dock do macOS. */
export default function Dock() {
  const pathname = usePathname();
  const dock = useRef<HTMLElement>(null);
  const [section, setSection] = useState('inicio');
  const [hidden, setHidden] = useState(false);
  const [bouncing, setBouncing] = useState('');

  const home = pathname === '/';
  const current = home ? section : pathname.startsWith('/projetos') ? 'projetos' : '';

  // Na página inicial, o ponto acompanha a seção que ocupa o meio da tela.
  useEffect(() => {
    if (!home) return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        setSection(sections.findLast((id) => visible.has(id)) ?? 'inicio');
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [home]);

  // Some ao rolar para baixo, para não cobrir a leitura; volta ao subir ou no fim da página.
  useEffect(() => {
    let last = scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = scrollY;
      const atEnd = innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (atEnd || y < 120 || y < last - 6) setHidden(false);
      // Só segura a Dock aberta para quem navega pelo teclado; depois de um toque ou clique ela volta a sumir.
      else if (y > last + 6 && !dock.current?.querySelector(':focus-visible')) setHidden(true);
      last = y;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  /** Lupa: cada ícone cresce conforme a distância do dedo ou do cursor. */
  function magnify(x: number | null) {
    dock.current?.querySelectorAll<HTMLElement>('.dock-tile').forEach((tile) => {
      const r = tile.getBoundingClientRect();
      const d = x === null ? REACH : Math.abs(x - (r.left + r.width / 2));
      tile.style.setProperty('--grow', String(1 + GROW * Math.max(0, 1 - d / REACH)));
    });
  }

  const link = ({ id, href, label, Icon }: Item) => (
    <li key={id}>
      <Link
        href={href}
        className="dock-item"
        aria-current={current === id ? (home ? 'location' : 'page') : undefined}
        data-bounce={bouncing === id || undefined}
        onClick={() => setBouncing(id)}
        onAnimationEnd={() => setBouncing('')}
      >
        <span className="dock-tile">
          <Icon className="size-[55%]" />
        </span>
        <span className="dock-label">{label}</span>
      </Link>
    </li>
  );

  return (
    <nav
      ref={dock}
      aria-label="Atalhos"
      className="dock lg:hidden"
      data-hidden={hidden || undefined}
      onPointerMove={(e) => magnify(e.clientX)}
      onPointerLeave={() => magnify(null)}
      onPointerUp={() => magnify(null)}
      onPointerCancel={() => magnify(null)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHidden(false)}
    >
      <ul>
        {items.map(link)}
        <li className="dock-divider" aria-hidden="true" />
        {link(contact)}
      </ul>
    </nav>
  );
}
