import type { Metadata } from 'next';
import Link from 'next/link';
import { ChipLink } from '../components/Buttons';
import { ProjectCover, ProjectText } from '../components/ProjectCard';
import { projects } from '../lib/projects';
import { jsonLd, site, whatsapp } from '../lib/site';

const title = 'Projetos: sistemas, SaaS e automação';
const description =
  'Conheça sistemas desenvolvidos para esporte, governo, agronegócio e contabilidade, com o problema, a solução e o resultado de cada projeto.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projetos' },
  openGraph: { type: 'website', locale: 'pt_BR', siteName: site.name, url: '/projetos', title, description },
};

export default function ProjectsPage() {
  const [featured, ...rest] = projects;
  const middle = rest.slice(0, -1);
  const last = rest[rest.length - 1];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Projetos de Ely Gemeson',
          itemListElement: projects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.name,
            url: `${site.url}/projetos/${p.slug}`,
          })),
        })}
      />

      <div className="wrap pb-20 pt-12 md:pb-24 md:pt-16">
        <header className="max-w-3xl">
          <h1 className="text-[clamp(2.2rem,1.5rem+3vw,3.75rem)] font-semibold leading-[1.07] tracking-[-0.03em]">
            Projetos reais, em setores diferentes
          </h1>
          <p className="mt-5 text-lg text-soft">
            Esporte, governo, agronegócio e contabilidade. Escolha um projeto para ver o problema, o que foi construído e
            o resultado.
          </p>
        </header>

        <Link
          href={`/projetos/${featured.slug}`}
          className="group mt-12 grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12"
        >
          <ProjectCover project={featured} sizes="(min-width: 1024px) 700px, 100vw" priority />
          <ProjectText project={featured} large />
        </Link>

        <div className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {middle.map((p) => (
            <Link key={p.slug} href={`/projetos/${p.slug}`} className="group grid content-start gap-6">
              <ProjectCover project={p} sizes="(min-width: 768px) 560px, 100vw" />
              <ProjectText project={p} />
            </Link>
          ))}
        </div>

        <Link
          href={`/projetos/${last.slug}`}
          className="group mt-20 grid items-center gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12"
        >
          <div className="lg:order-last">
            <ProjectCover project={last} sizes="(min-width: 1024px) 700px, 100vw" />
          </div>
          <ProjectText project={last} large />
        </Link>
      </div>

      <section className="border-t border-line bg-sand">
        <div className="wrap flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="h2">O próximo projeto pode ser o seu</h2>
            <p className="mt-4 text-lg text-soft">Conte o que está travando na sua empresa e vamos ver como resolver.</p>
          </div>
          <ChipLink href={whatsapp()} className="shrink-0">
            Conversar no WhatsApp
          </ChipLink>
        </div>
      </section>
    </>
  );
}
