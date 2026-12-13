'use client';

import { useCallback, useState, type FormEvent } from 'react';
import { ReturnIcon } from './icons';
import Toast from './Toast';

type Status = { kind: 'idle' | 'loading' | 'error'; message?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [toast, setToast] = useState('');
  const closeToast = useCallback(() => setToast(''), []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ kind: 'loading' });
    setToast('');

    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      form.reset();
      setStatus({ kind: 'idle' });
      setToast('Mensagem enviada. Respondo no e-mail que você informou.');
    } catch (error) {
      const message =
        error instanceof Error && !(error instanceof TypeError) && !(error instanceof SyntaxError)
          ? error.message
          : '';
      setStatus({
        kind: 'error',
        message: message || 'Não consegui enviar sua mensagem. Tente de novo ou fale pelo WhatsApp.',
      });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 font-medium">
        Nome
        <input className="field" name="nome" autoComplete="name" maxLength={120} required />
      </label>
      <label className="grid gap-2 font-medium">
        <span>
          Empresa <span className="font-normal text-soft">(opcional)</span>
        </span>
        <input className="field" name="empresa" autoComplete="organization" maxLength={120} />
      </label>
      <label className="grid gap-2 font-medium sm:col-span-2">
        E-mail
        <input className="field" type="email" name="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="grid gap-2 font-medium sm:col-span-2">
        O que você precisa resolver?
        <textarea className="field resize-y" name="mensagem" rows={5} maxLength={5000} required />
      </label>
      <label className="hidden" aria-hidden="true">
        Não preencha
        <input name="site" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="key key-send w-full sm:w-auto" disabled={status.kind === 'loading'}>
          {status.kind === 'loading' ? 'Enviando…' : 'Enviar mensagem'}
          <ReturnIcon className="size-5 text-copper-light" />
        </button>
        <p
          role="alert"
          className="mt-4 font-medium text-[#9b2c1f] empty:hidden"
        >
          {status.message}
        </p>
      </div>
      <Toast message={toast} onClose={closeToast} />
    </form>
  );
}
