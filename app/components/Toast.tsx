'use client';

import { useEffect } from 'react';

/** Aviso de confirmação. A região fica sempre na página para o leitor de tela anunciar a mensagem. */
export default function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 7000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-[calc(6.5rem+env(safe-area-inset-bottom))] z-50 flex justify-center sm:inset-x-auto sm:right-6 lg:bottom-6"
    >
      {message && (
        <div className="toast pointer-events-auto flex w-full max-w-md items-center gap-4 rounded-[10px] bg-ink py-3 pl-5 pr-3 text-paper shadow-lg">
          <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <p className="flex-1 leading-snug">{message}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md transition-colors hover:bg-petrol focus-visible:outline-paper"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
