'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { Shot } from '../lib/projects';

/** Telas do projeto. Clicar abre a imagem ampliada em um dialog nativo. */
export default function Gallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Shot | null>(null);

  return (
    <>
      <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-2">
        {shots.map((s) => {
          const portrait = s.height > s.width;
          return (
            <figure key={s.src} className="reveal">
              <button
                type="button"
                className={`group block w-full cursor-zoom-in ${portrait ? 'max-w-64' : ''}`}
                aria-label={`Ampliar: ${s.caption}`}
                onClick={() => {
                  setCurrent(s);
                  dialog.current?.showModal();
                }}
              >
                <span className="shot">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    quality={90}
                    sizes={portrait ? '256px' : '(min-width: 768px) 560px, 100vw'}
                    className="h-auto w-full"
                  />
                </span>
              </button>
              <figcaption className="mt-3 text-soft">{s.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        aria-label={current?.caption}
        className="m-auto outline-none! max-h-[94dvh] max-w-[96vw] overflow-auto rounded-lg bg-paper p-3"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {current && (
          <>
            <div className="mb-3 flex items-center justify-between gap-4 pl-1">
              <p className="font-medium">{current.caption}</p>
              <button
                type="button"
                aria-label="Fechar imagem"
                className="key mb-1 mr-1 min-h-11 cursor-pointer px-4"
                onClick={() => dialog.current?.close()}
              >
                esc
              </button>
            </div>
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              quality={90}
              sizes="96vw"
              className="h-auto max-h-[80dvh] w-auto max-w-full rounded"
            />
          </>
        )}
      </dialog>
    </>
  );
}
