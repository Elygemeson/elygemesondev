import { site, whatsapp } from '../lib/site';

const links = [
  { href: whatsapp(), label: 'WhatsApp' },
  { href: site.linkedin, label: 'LinkedIn' },
  { href: site.instagram, label: 'Instagram' },
  { href: site.github, label: 'GitHub' },
];

export default function Footer() {
  const year = new Date().toLocaleDateString('pt-BR', { year: 'numeric', timeZone: 'America/Fortaleza' });

  return (
    <footer className="border-t border-line pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-soft">
          © {year} Ely Gemeson. Atendimento online para qualquer lugar.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-soft hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
