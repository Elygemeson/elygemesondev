import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Imagem mostrada quando o link é compartilhado no WhatsApp, LinkedIn etc. */
export async function renderOg(title: string, subtitle: string) {
  const photo = await readFile(join(process.cwd(), 'public/ely/og.jpg'), 'base64');

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f7f6f3', color: '#1c1c1a' }}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '64px 56px 64px 64px',
          }}
        >
          <div style={{ display: 'flex', fontSize: 30 }}>Ely Gemeson</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 60, lineHeight: 1.1, letterSpacing: -2 }}>{title}</div>
            <div style={{ fontSize: 28, lineHeight: 1.4, marginTop: 26, color: '#5c5a54' }}>{subtitle}</div>
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#1f4b47' }}>elygemesondev.com.br</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} alt="" width={472} height={630} />
      </div>
    ),
    ogSize,
  );
}
