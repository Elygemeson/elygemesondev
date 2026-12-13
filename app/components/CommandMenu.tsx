'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { site, whatsapp } from '../lib/site';
import { ChipIcon, CommandIcon, ConnectorIcon, LaptopIcon, ReturnIcon } from './icons';

export type MenuProject = { slug: string; name: string; sector: string };

const pages = [
  { label: 'Início', href: '/' },
  { label: 'Como ajudo', href: '/#solucoes' },
  { label: 'Todos os projetos', href: '/projetos' },
  { label: 'Sobre', hint: 'Tecnologias e formação', href: '/#sobre' },
  { label: 'Dúvidas', href: '/#duvidas' },
  { label: 'Contato', hint: 'Enviar mensagem por e-mail', href: '/#contato' },
];

const contacts = [
  { label: 'WhatsApp', hint: site.phoneLabel, href: whatsapp() },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
  { label: 'Instagram', href: site.instagram },
];

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const noSubscription = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

/** Menu rápido, aberto com ⌘K no Mac e Ctrl+K nos demais. */
export default function CommandMenu({ projects }: { projects: MenuProject[] }) {
  const router = useRouter();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const apple = useSyncExternalStore(noSubscription, isApple, () => false);

  const all = [
    ...pages.map((p) => ({ hint: '', ...p, group: 'Páginas', Icon: LaptopIcon })),
    ...projects.map((p) => ({
      label: p.name,
      hint: p.sector,
      href: `/projetos/${p.slug}`,
      group: 'Projetos',
      Icon: ChipIcon,
    })),
    ...contacts.map((c) => ({ hint: '', ...c, group: 'Contato', Icon: ConnectorIcon })),
  ];
  const items = all.filter((i) => plain(`${i.label} ${i.hint} ${i.group}`).includes(plain(query.trim())));

  function open() {
    if (dialog.current?.open) return;
    setQuery('');
    setActive(0);
    dialog.current?.showModal();
  }

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else open();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  function go(href: string) {
    dialog.current?.close();
    if (href.startsWith('/')) router.push(href);
    else window.open(href, '_blank', 'noopener,noreferrer');
  }

  function move(index: number) {
    setActive(index);
    document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: 'nearest' });
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.nativeEvent.isComposing || !items.length) return;
    if (e.key === 'ArrowDown') move((active + 1) % items.length);
    else if (e.key === 'ArrowUp') move((active - 1 + items.length) % items.length);
    else if (e.key === 'Enter') go(items[active].href);
    else return;
    e.preventDefault();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        aria-label="Abrir menu rápido"
        className="key hidden min-h-9 cursor-pointer gap-1 px-2.5 text-sm lg:inline-flex"
      >
        {apple ? <CommandIcon className="size-3.5" /> : 'Ctrl'}
        <span>K</span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu rápido"
        className="command mx-auto mt-[12dvh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-xl bg-night text-paper"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="flex items-center gap-3 border-b border-white/12 px-4">
          <CommandIcon className="size-5 text-copper-light" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={items.length ? `${id}-${active}` : undefined}
            aria-autocomplete="list"
            aria-label="Buscar no site"
            placeholder="Para onde você quer ir?"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            className="h-15 min-w-0 flex-1 bg-transparent text-lg outline-none! placeholder:text-mist"
          />
          <button
            type="button"
            aria-label="Fechar menu rápido"
            className="key min-h-8 cursor-pointer px-2.5 text-sm"
            onClick={() => dialog.current?.close()}
          >
            esc
          </button>
        </div>
        <div id={`${id}-list`} role="listbox" aria-label="Resultados" className="max-h-[min(26rem,60dvh)] scheme-dark overflow-y-auto p-2">
          {items.map((item, i) => (
            <div key={item.href} role="presentation">
              {item.group !== items[i - 1]?.group && (
                <p role="presentation" className="px-3 pb-1 pt-3 text-sm text-mist">
                  {item.group}
                </p>
              )}
              <div
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === active}
                onPointerMove={() => i !== active && setActive(i)}
                onClick={() => go(item.href)}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 ${i === active ? 'bg-white/12' : ''}`}
              >
                <item.Icon className={`size-5 ${i === active ? 'text-copper-light' : 'text-mist'}`} />
                <span className="font-medium">{item.label}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-mist">{item.hint}</span>
                {i === active && <ReturnIcon className="size-4 text-mist" />}
              </div>
            </div>
          ))}
        </div>
        <p role="status" className="px-5 pb-5 text-mist empty:hidden">
          {items.length ? '' : 'Nada encontrado. Tente o nome de um projeto ou “contato”.'}
        </p>
      </dialog>
    </>
  );
}
