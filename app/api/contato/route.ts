import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  const body: Record<string, unknown> | null = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return fail('Não foi possível ler os dados enviados.', 400);
  }

  // Campo invisível para pessoas: se veio preenchido, é robô.
  if (text(body.site, 200)) {
    return NextResponse.json({ message: 'Mensagem enviada.' });
  }

  const nome = text(body.nome, 120).replace(/[\r\n]+/g, ' ');
  const empresa = text(body.empresa, 120);
  const email = text(body.email, 200);
  const mensagem = text(body.mensagem, 5000);

  if (!nome || !email || !mensagem) {
    return fail('Preencha nome, e-mail e mensagem.', 400);
  }
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return fail('Confira o e-mail informado.', 400);
  }

  const { EMAIL_FROM, EMAIL_APP_PASSWORD, EMAIL_TO } = process.env;
  if (!EMAIL_FROM || !EMAIL_APP_PASSWORD) {
    console.error('Formulário de contato: EMAIL_FROM ou EMAIL_APP_PASSWORD não configurado.');
    return fail('O envio por e-mail está indisponível agora. Fale comigo pelo WhatsApp.', 503);
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: EMAIL_FROM, pass: EMAIL_APP_PASSWORD },
    });

    await transporter.sendMail({
      from: EMAIL_FROM,
      to: EMAIL_TO || EMAIL_FROM,
      replyTo: email,
      subject: `Contato pelo site: ${nome}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#1c1c1a">
          <h2>Novo contato pelo site</h2>
          <p><strong>Nome:</strong> ${escapeHtml(nome)}</p>
          ${empresa ? `<p><strong>Empresa:</strong> ${escapeHtml(empresa)}</p>` : ''}
          <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
          <p><strong>Mensagem:</strong></p>
          <p style="white-space:pre-wrap;background:#f7f6f3;padding:16px;border-radius:6px">${escapeHtml(mensagem)}</p>
        </div>`,
    });

    return NextResponse.json({ message: 'Mensagem enviada.' });
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error);
    return fail('Não consegui enviar sua mensagem. Tente de novo ou fale pelo WhatsApp.', 500);
  }
}
