'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ReturnIcon } from './icons';

type Faq = { q: string; a: string };
type Message = { id: number; from: 'ely' | 'you'; text: string; whatsapp?: string };

const GREETING = 'Oi! Sou o Ely. Escolha uma das perguntas abaixo que eu respondo aqui mesmo.';
const CLOSING = 'Essas são as dúvidas mais comuns. Se a sua for outra, me chame no WhatsApp e conversamos.';
/** Tempo dos "três pontinhos" antes de cada resposta, proporcional ao tamanho do texto. */
const typingTime = (text: string) => Math.min(500 + text.length * 6, 1500);

/** Perguntas frequentes em forma de conversa: a pergunta tocada vira mensagem e a resposta chega em seguida. */
export default function FaqChat({ faq, whatsapp }: { faq: Faq[]; whatsapp: string }) {
  const log = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const nextId = useRef(1);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'ely', text: GREETING }]);
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);

  const pending = faq.filter((f) => !asked.includes(f.q));
  const add = (m: Omit<Message, 'id'>) => setMessages((list) => [...list, { ...m, id: nextId.current++ }]);

  // Mostra a última mensagem. No computador, rola só a janela do chat; no celular, onde o chat
  // não tem rolagem própria, a página desce apenas o necessário para a mensagem aparecer.
  useEffect(() => {
    const el = log.current;
    if (!el || messages.length === 1) return;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (getComputedStyle(el).overflowY === 'visible') {
      el.lastElementChild?.scrollIntoView({ block: 'nearest', behavior });
    } else {
      el.scrollTo({ top: el.scrollHeight, behavior });
    }
  }, [messages, typing]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function ask(f: Faq) {
    if (typing) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = pending.length === 1;
    add({ from: 'you', text: f.q });
    setAsked((list) => [...list, f.q]);
    setTyping(true);
    const answer = () => {
      add({ from: 'ely', text: f.a });
      if (!last) return setTyping(false);
      timers.current.push(
        setTimeout(() => {
          add({ from: 'ely', text: CLOSING, whatsapp });
          setTyping(false);
        }, still ? 0 : typingTime(CLOSING)),
      );
    };
    if (still) answer();
    else timers.current.push(setTimeout(answer, typingTime(f.a)));
  }

  function restart() {
    timers.current.forEach(clearTimeout);
    setTyping(false);
    setAsked([]);
    setMessages([{ id: 0, from: 'ely', text: GREETING }]);
  }

  return (
    <div className="chat">
      <div className="chat-bar">
        <Image src="/ely/ely-gemeson.webp" alt="" width={36} height={36} className="chat-avatar" />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-semibold">Ely Gemeson</p>
          <p className="truncate text-sm text-mist">Dúvidas de quem quer contratar</p>
        </div>
        {asked.length > 0 && (
          <button type="button" onClick={restart} className="key min-h-9 shrink-0 cursor-pointer px-3 text-sm">
            Limpar conversa
          </button>
        )}
      </div>

      <div ref={log} role="log" aria-label="Conversa" className="chat-log">
        {messages.map((m) => (
          <div key={m.id} className={`chat-row ${m.from === 'you' ? 'chat-row-you' : ''}`}>
            <p className={`chat-bubble ${m.from === 'you' ? 'chat-bubble-you' : ''}`}>
              <span className="sr-only">{m.from === 'you' ? 'Você: ' : 'Ely: '}</span>
              {m.text}
              {m.whatsapp && (
                <a href={m.whatsapp} target="_blank" rel="noopener noreferrer" className="chat-action">
                  Conversar no WhatsApp
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              )}
            </p>
          </div>
        ))}
        {typing && (
          <div className="chat-row" aria-hidden="true">
            <p className="chat-bubble chat-typing">
              <i />
              <i />
              <i />
            </p>
          </div>
        )}
      </div>

      {pending.length > 0 && (
        <div className="chat-options">
          <p className="mb-2.5 text-sm text-mist">{asked.length ? 'Outras perguntas' : 'Perguntas'}</p>
          <ul className="grid gap-2">
            {pending.map((f) => (
              <li key={f.q}>
                <button type="button" onClick={() => ask(f)} disabled={typing} className="chat-option">
                  <span>{f.q}</span>
                  <ReturnIcon className="size-4 shrink-0 text-copper-light" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Sem JavaScript, as respostas aparecem em lista simples. */}
      <noscript>
        <dl className="grid gap-4 p-5">
          {faq.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 text-mist">{f.a}</dd>
            </div>
          ))}
        </dl>
      </noscript>
    </div>
  );
}
