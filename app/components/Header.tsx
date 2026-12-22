import Link from 'next/link';
import { whatsapp } from '../lib/site';
import { ChipLink } from './Buttons';
import CommandMenu, { type MenuProject } from './CommandMenu';

const links = [
  { href: '/#solucoes', label: 'Como ajudo' },
  { href: '/projetos', label: 'Projetos' },
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#duvidas', label: 'Dúvidas' },
];

/** No celular e no tablet a navegação fica na Dock; aqui sobram a marca e o contato. */
export default function Header({ projects }: { projects: MenuProject[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-2 min-[380px]:gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold leading-tight min-[380px]:gap-3 min-[380px]:whitespace-nowrap">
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

        <ChipLink href={whatsapp()} className="min-h-11 px-4 py-2 min-[380px]:px-5 lg:hidden">
          Conversar
        </ChipLink>
      </div>
    </header>
  );
}
