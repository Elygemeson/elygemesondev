import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChipLink, PlugLink } from '../../components/Buttons';
import CountUp from '../../components/CountUp';
import FlowArt from '../../components/FlowArt';
import Gallery from '../../components/Gallery';
import Macbook from '../../components/Macbook';
import ProjectFlow from '../../components/ProjectFlow';
import { getProject, projects } from '../../lib/projects';
import { jsonLd, site, whatsapp } from '../../lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/projetos/${project.slug}`;
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: site.name,
      url,
      title: project.seoTitle,
      description: project.seoDescription,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const contact = whatsapp(`Olá, Ely! Vi o projeto ${project.name} no seu site e quero algo assim para a minha empresa.`);

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: site.url },
                { '@type': 'ListItem', position: 2, name: 'Projetos', item: `${site.url}/projetos` },
                { '@type': 'ListItem', position: 3, name: project.name, item: `${site.url}/projetos/${project.slug}` },
              ],
            },
            {
              '@type': 'CreativeWork',
              name: project.seoTitle,
              description: project.seoDescription,
              url: `${site.url}/projetos/${project.slug}`,
              image: `${site.url}${project.cover.src}`,
              inLanguage: 'pt-BR',
              creator: { '@id': `${site.url}/#ely` },
            },
          ],
        })}
      />

      <header className="wrap pt-8 md:pt-12">
        <Link href="/projetos" className="link inline-block py-1">
          Todos os projetos
        </Link>
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-14">
          <div>
            <p className="text-lg text-soft">
              {project.name} · {project.sector}
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,1.5rem+2.1vw,3.2rem)] font-semibold leading-[1.07] tracking-[-0.03em]">
              {project.headline}
            </h1>
            <p className="mt-5 max-w-[55ch] text-lg text-soft">{project.summary}</p>
            {project.link ? (
              <PlugLink href={project.link} className="mt-6">
                Visitar o site
              </PlugLink>
            ) : (
              <p className="mt-5 border-l-2 border-petrol pl-4">{project.access}</p>
            )}
          </div>
          <Macbook
            key={project.slug}
            bar={project.link ? new URL(project.link).hostname.replace('www.', '') : undefined}
          >
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              priority
              quality={90}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-auto w-full"
            />
          </Macbook>
        </div>
      </header>

      <div className="wrap">
        <dl className="mt-12 grid gap-8 border-y border-line py-12 sm:grid-cols-3 md:mt-16">
          {project.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[26ch] leading-snug text-soft">{s.label}</dt>
              <dd className="text-4xl font-semibold leading-none tracking-tight lg:text-5xl">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h2 className="h2">O problema</h2>
          <div className="mt-5 max-w-[62ch] space-y-4 text-lg text-soft">
            {project.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <dl className="grid content-start gap-6 lg:pt-3">
          <div>
            <dt className="font-semibold">Meu papel</dt>
            <dd className="mt-1 text-soft">{project.role}</dd>
          </div>
          <div>
            <dt className="font-semibold">O que envolve</dt>
            <dd className="mt-1 text-soft">{project.stack.join(', ')}</dd>
          </div>
        </dl>
      </section>

      <section className="bg-night text-paper">
        <div className="wrap py-16 md:py-24">
          <h2 className="h2">{project.flow.title}</h2>
          <div className="mt-12">
            <ProjectFlow
              key={project.slug}
              stops={project.flow.stops.map(({ art, ...stop }) => ({ ...stop, art: <FlowArt name={art} /> }))}
            />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand">
        <div className="wrap py-16 md:py-24">
          <h2 className="h2">O que foi construído</h2>
          <div className="mt-10 grid gap-x-16 md:grid-cols-2">
            {project.solution.map((s) => (
              <div key={s.title} className="border-t border-[#c9c5ba] py-7">
                <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-[55ch] text-soft">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <h2 className="h2">Telas do sistema</h2>
        <div className="mt-10">
          <Gallery shots={[project.cover, ...project.shots]} />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-5 py-16 md:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="h2">O resultado</h2>
          <p className="max-w-[40ch] text-2xl leading-snug tracking-tight">{project.outcome}</p>
        </div>
      </section>

      <section className="border-t border-line bg-sand">
        <div className="wrap flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="h2">Sua empresa precisa de algo parecido?</h2>
            <p className="mt-4 text-lg text-soft">
              Conte como funciona hoje. Eu digo o que dá para resolver e por onde começar.
            </p>
          </div>
          <ChipLink href={contact} className="shrink-0">
            Conversar no WhatsApp
          </ChipLink>
        </div>
      </section>

      <nav aria-label="Próximo projeto" className="border-t border-line">
        <Link href={`/projetos/${next.slug}`} className="group wrap block py-12">
          <span className="text-soft">Próximo projeto</span>
          <span className="mt-1 block text-2xl font-semibold tracking-tight transition-colors group-hover:text-petrol">
            {next.name}: {next.headline}
          </span>
        </Link>
      </nav>
    </article>
  );
}
