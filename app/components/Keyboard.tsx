import type { ComponentType, CSSProperties } from 'react';
import {
  siDjango,
  siGithub,
  siHtml5,
  siCss,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons';
import KeyboardTyping from './KeyboardTyping';
import {
  ChipIcon,
  ClipboardIcon,
  CommandIcon,
  CSharpIcon,
  LaptopIcon,
  PeopleIcon,
  TrackpadIcon,
  WindowIcon,
} from './icons';

type Key = {
  label: string;
  /** Nome completo para leitores de tela, quando o da tecla é abreviado. */
  full?: string;
  /** Cor que a logo ganha ao acender. Marcas escuras usam um tom claro para aparecer no teclado. */
  color: string;
  logo: SimpleIcon | ComponentType<{ className?: string }>;
};

const brand = (logo: SimpleIcon, label = logo.title, color = `#${logo.hex}`): Key => ({ label, color, logo });

const rows: { group: string; Icon: ComponentType<{ className?: string }>; keys: Key[] }[] = [
  {
    group: 'Sites e interfaces',
    Icon: LaptopIcon,
    keys: [
      brand(siReact),
      brand(siNextdotjs, 'Next.js', '#ffffff'),
      brand(siVuedotjs),
      brand(siTypescript, 'TypeScript', '#4d94e0'),
      brand(siJavascript),
      { ...brand(siTailwindcss, 'Tailwind'), full: 'Tailwind CSS' },
      brand(siHtml5, 'HTML'),
      brand(siCss, 'CSS', '#a877e0'),
    ],
  },
  {
    group: 'Sistemas e APIs',
    Icon: CommandIcon,
    keys: [
      { label: 'C#', color: '#b77fd6', logo: CSharpIcon },
      brand(siPython, 'Python', '#4b8bbe'),
      brand(siDjango, 'Django', '#44b78b'),
      brand(siNodedotjs),
    ],
  },
  {
    group: 'Equipamentos',
    Icon: ChipIcon,
    keys: [
      { label: 'Windows', full: 'Programas para Windows', color: '#4cc2ff', logo: WindowIcon },
      { label: 'RFID', full: 'Leitores RFID', color: 'var(--color-copper-light)', logo: ChipIcon },
    ],
  },
  {
    group: 'Projeto e equipe',
    Icon: TrackpadIcon,
    keys: [
      { label: 'Requisitos', full: 'Análise de requisitos', color: 'var(--color-copper-light)', logo: ClipboardIcon },
      { label: 'UX', full: 'Experiência do usuário', color: 'var(--color-copper-light)', logo: TrackpadIcon },
      { label: 'Liderança', full: 'Liderança técnica', color: 'var(--color-copper-light)', logo: PeopleIcon },
      brand(siGithub, 'GitHub', '#ffffff'),
    ],
  },
];

function Logo({ logo }: { logo: Key['logo'] }) {
  if ('path' in logo) {
    return (
      <svg viewBox="0 0 24 24" className="keyboard-logo" fill="currentColor" aria-hidden="true">
        <path d={logo.path} />
      </svg>
    );
  }
  const Drawn = logo;
  return <Drawn className="keyboard-logo" />;
}

/** Tecnologias como as teclas de um notebook, cada uma com a sua logo. */
export default function Keyboard() {
  let index = 0;
  return (
    <KeyboardTyping>
      {rows.map(({ group, Icon, keys }) => (
        <div key={group}>
          <dt className="flex items-center gap-2.5 text-mist">
            <Icon className="size-5 text-copper-light" />
            {group}
          </dt>
          <dd className="mt-3">
            <ul className="keyboard-keys">
              {keys.map((k) => (
                <li
                  key={k.label}
                  className="key keyboard-key"
                  style={{ '--brand': k.color, '--i': index++ } as CSSProperties}
                >
                  <Logo logo={k.logo} />
                  <span aria-hidden={k.full ? true : undefined}>{k.label}</span>
                  {k.full && <span className="sr-only">{k.full}</span>}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </KeyboardTyping>
  );
}
