'use client';

import Link from 'next/link';
import { useState } from 'react';
import { whatsapp } from '../lib/site';
import { ChipLink } from './Buttons';
import CommandMenu, { type MenuProject } from './CommandMenu';

const links = [
  { href: '/#solucoes', label: 'Como ajudo' },
  { href: '/projetos', label: 'Projetos' },
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#duvidas', label: 'Dúvidas' },
];

export default function Header({ projects }: { projects: MenuProject[] }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="wrap flex h-18 items-center justify-between gap-2 min-[380px]:gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold leading-tight min-[380px]:gap-3 min-[380px]:whitespace-nowrap" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 64 64" className="size-9" aria-hidden="true">
            <rect width="64" height="64" rx="13" fill="#1c1c1a" />
            <path
              d="M28 19H13.5V45H28M13.5 32H26M51 19H36.5V45H48V32H42"
              fill="none"
              stroke="#f7f6f3"
              strokeWidth="6"
            />
          </svg>
          Ely Gemeson
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-soft transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
          <CommandMenu projects={projects} />
          <ChipLink href={whatsapp()}>Falar no WhatsApp</ChipLink>
        </nav>

        <div className="-mr-2.5 flex items-center gap-2 lg:hidden">
          <ChipLink href={whatsapp()} className="min-h-11 px-4 py-2 min-[380px]:px-5">
            Conversar
          </ChipLink>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-md"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu"
        hidden={!open}
        className="border-t border-line lg:hidden"
      >
        <div className="wrap flex flex-col py-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-3 text-lg" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
