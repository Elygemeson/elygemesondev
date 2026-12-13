import Image from 'next/image';
import Link from 'next/link';
import { ChipLink, TraceLink } from './components/Buttons';
import CircuitSteps from './components/CircuitSteps';
import ContactForm from './components/ContactForm';
import CountUp from './components/CountUp';
import Keyboard from './components/Keyboard';
import { ProjectCover } from './components/ProjectCard';
import { getProject } from './lib/projects';
import { jsonLd, site, whatsapp } from './lib/site';

const results = [
  { value: '+10.000', label: 'inscrições pagas na plataforma da Cronoar', slug: 'cronoar' },
  { value: '+50', label: 'corridas de rua atendidas pelo sistema', slug: 'cronoar' },
  { value: '2.354', label: 'inspeções de cisternas registradas na Paraíba', slug: 'pac-cisternas' },
  { value: '9.328', label: 'registros de perdas na colheita em apenas uma usina', slug: 'sga-agro' },
];

const needs = [
  {
    need: 'Minha equipe perde tempo com planilhas e papel',
    answer: 'Crio um sistema único para registrar, acompanhar e comunicar, com cada informação no seu lugar.',
    slug: 'pac-cisternas',
  },
  {
    need: 'Quero vender ou receber inscrições pela internet',
    answer: 'Desenvolvo o site e o painel de gestão juntos, para o cliente comprar e a equipe acompanhar.',
    slug: 'cronoar',
  },
  {
    need: 'Tenho dados, mas não consigo decidir com eles',
    answer: 'Transformo registros em dashboards e relatórios que mostram onde agir primeiro.',
    slug: 'sga-agro',
  },
  {
    need: 'Meus equipamentos não conversam com o sistema',
    answer: 'Programo a ligação entre leitores, computadores, banco de dados e site.',
    slug: 'cronoar-sensor',
  },
  {
    need: 'Quero lançar um sistema por assinatura',
    answer: 'Ajudo a transformar o conhecimento do seu setor em um produto que outras empresas usam.',
    slug: 'contimiza',
  },
  {
    need: 'Meu projeto precisa de direção técnica',
    answer: 'Como tech lead, defino o que cada parte deve fazer, conecto o time, testo e valido.',
    slug: 'rma',
  },
];

const steps = [
  {
    title: 'Conversa',
    text: 'Você me conta como a empresa trabalha hoje e o que está travando. Sem termos técnicos.',
  },
  {
    title: 'Requisitos',
    text: 'Eu organizo o processo, defino o que o sistema precisa fazer e o que pode esperar.',
  },
  {
    title: 'Construção',
    text: 'Desenho as telas, programo e testo com você, para corrigir o rumo enquanto é simples mudar.',
  },
  {
    title: 'Uso e evolução',
    text: 'O sistema entra na rotina da equipe e melhora com o que o dia a dia mostrar.',
  },
];

const education = [
  {
    title: 'Análise e Desenvolvimento de Sistemas',
    org: 'Centro Universitário de João Pessoa (UNIPÊ)',
    detail: 'Graduação, 2023 a 2025',
    logo: '/formacao/unipe.png',
  },
  {
    title: 'Manutenção e Suporte em Informática',
    org: 'ECIT João da Matta',
    detail: 'Curso técnico, 2020 a 2022',
    logo: '/formacao/ecit.png',
  },
  {
    title: 'Desenvolvedor Front-end',
    org: 'DevMedia',
    detail: 'Certificação',
    logo: '/formacao/devmedia.png',
  },
  {
    title: 'Desenvolvedor Python',
    org: 'Udemy',
    detail: 'Certificação',
    logo: '/formacao/udemy.png',
  },
  {
    title: 'Inglês',
    org: 'CNA',
    detail: 'Certificação de idioma',
    logo: '/formacao/cna.jpg',
  },
];

const faq = [
  {
    q: 'Como saber se a minha empresa precisa de um sistema próprio?',
    a: 'Alguns sinais são comuns: a mesma informação é digitada mais de uma vez, só uma pessoa sabe onde estão os dados, ou um relatório simples leva horas para ficar pronto. Se isso acontece aí, vale conversar.',
  },
  {
    q: 'Quanto custa um sistema sob medida?',
    a: 'Depende do que ele precisa fazer. Por isso começo entendendo o problema e separando o que é essencial do que pode ficar para depois. Com isso definido, você recebe uma proposta para avaliar.',
  },
  {
    q: 'Já tenho um sistema. Dá para melhorar o que existe?',
    a: 'Em muitos casos, sim. Posso rever a experiência de quem usa, criar novas telas e relatórios ou integrar o sistema a outras ferramentas. Na Cronoar, por exemplo, trabalhei em parceria com o desenvolvedor back-end.',
  },
  {
    q: 'Você trabalha só com sites?',
    a: 'Não. Desenvolvo sites, sistemas web, produtos por assinatura e programas para Windows em C#, inclusive conectados a equipamentos como leitores RFID.',
  },
  {
    q: 'Você atende empresas de qualquer lugar?',
    a: 'Sim. As conversas, as apresentações e as entregas são feitas online, então a distância não atrapalha o projeto. Basta me chamar no WhatsApp.',
  },
];

/** Projetos mostrados na página inicial. A lista completa fica em /projetos. */
const featured = ['cronoar', 'pac-cisternas', 'sga-agro'].flatMap((slug) => getProject(slug) ?? []);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        })}
      />

      <section className="wrap grid items-center gap-10 pb-16 pt-10 md:grid-cols-[1.35fr_1fr] md:gap-14 md:pb-20 md:pt-16">
        <div>
          <h1 className="text-[clamp(2.5rem,1.5rem+4.2vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            Sistemas sob medida para a sua empresa trabalhar melhor
          </h1>
          <p className="mt-6 max-w-[52ch] text-xl leading-normal text-soft">
            Sou Ely Gemeson. Entendo como o seu negócio funciona e desenvolvo o site, o sistema ou a automação que
            organiza a rotina e ajuda você a crescer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ChipLink href={whatsapp()}>Contar meu problema no WhatsApp</ChipLink>
            <TraceLink href="/projetos">Ver projetos</TraceLink>
          </div>
        </div>
        <Image
          src="/ely/ely-gemeson.webp"
          alt="Ely Gemeson, desenvolvedor de sistemas, sentado à mesa com um notebook"
          width={960}
          height={1280}
          priority
          quality={90}
          sizes="(min-width: 768px) 460px, 100vw"
          className="aspect-[4/5] w-full rounded-[10px] object-cover object-[50%_20%]"
        />
      </section>

      <section aria-label="Resultados" className="border-y border-line bg-sand">
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4">
          {results.map((r) => (
            <li key={r.value}>
              <Link href={`/projetos/${r.slug}`} className="group block">
                <span className="block text-[clamp(2rem,1.3rem+2.6vw,3.25rem)] font-semibold leading-none tracking-tight transition-colors group-hover:text-petrol">
                  <CountUp value={r.value} />
                </span>
                <span className="mt-3 block max-w-[24ch] leading-snug text-soft">{r.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="solucoes" className="wrap py-20 md:py-24">
        <div className="max-w-3xl">
          <h2 className="h2">Como posso ajudar a sua empresa?</h2>
          <p className="mt-4 text-lg text-soft">
            Procure abaixo a frase que você já disse. Para cada uma, há um projeto real que resolveu algo parecido.
          </p>
        </div>
        <ul className="mt-12 border-t border-line">
          {needs.map((n) => (
            <li key={n.need} className="border-b border-line">
              <Link
                href={`/projetos/${n.slug}`}
                className="group grid gap-2 py-7 md:grid-cols-[1.1fr_1.2fr_auto] md:items-baseline md:gap-10"
              >
                <span className="text-xl font-semibold leading-snug tracking-tight">{n.need}</span>
                <span className="text-soft">{n.answer}</span>
                <span className="link mt-1 justify-self-start md:mt-0 md:w-40">{getProject(n.slug)?.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg">
          Não encontrou o seu caso?{' '}
          <a
            href={whatsapp('Olá, Ely! Vi o seu site e quero contar um problema da minha empresa.')}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Me conte o que está acontecendo
          </a>
          .
        </p>
      </section>

      <section id="projetos" className="border-t border-line">
        <div className="wrap py-20 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="h2">Projetos reais, em setores diferentes</h2>
              <p className="mt-4 text-lg text-soft">Três exemplos do que já está ajudando equipes a trabalhar melhor.</p>
            </div>
            <TraceLink href="/projetos" className="shrink-0">
              Ver todos os projetos
            </TraceLink>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {featured.map((p) => (
              <Link key={p.slug} href={`/projetos/${p.slug}`} className="group block">
                <ProjectCover project={p} sizes="(min-width: 768px) 370px, 100vw" />
                <span className="mt-5 block text-soft">{p.name}</span>
                <h3 className="mt-1 text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-petrol">
                  {p.headline}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night text-paper">
        <div className="wrap grid gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="h2">Antes do código, eu escuto quem trabalha</h2>
            <p className="mt-4 max-w-[55ch] text-lg text-mist">
              Um sistema só dá retorno quando a equipe usa. Por isso o projeto começa pela rotina das pessoas, não pela
              tecnologia.
            </p>
            <Image
              src="/ely/reuniao-equipe.webp"
              alt="Ely Gemeson em reunião de trabalho com uma equipe ao redor da mesa"
              width={1034}
              height={648}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="mt-10 w-full rounded-[10px]"
            />
          </div>
          <CircuitSteps steps={steps} />
        </div>
      </section>

      <section id="sobre" className="wrap py-20 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="h2">Quem vai cuidar do seu projeto</h2>
          <div className="max-w-[62ch] space-y-5 text-lg">
            <p>
              Sou desenvolvedor de sistemas e tech lead, formado em Análise e Desenvolvimento de Sistemas. Trabalho com
              web, programas para Windows e integração com equipamentos.
            </p>
            <p className="text-soft">
              Gosto de entender o problema por completo antes de programar. Foi assim em projetos de cronometragem,
              governo, agronegócio e contabilidade: primeiro a rotina de quem usa, depois a solução mais adequada.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Tecnologias</h3>
            <div className="mt-6">
              <Keyboard />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Formação</h3>
            <ul className="mt-6 border-t border-line">
              {education.map((e) => (
                <li key={e.title} className="flex items-center gap-5 border-b border-line py-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-md border border-line bg-white p-1.5">
                    <Image src={e.logo} alt="" width={56} height={56} className="h-full w-full object-contain" />
                  </span>
                  <div className="leading-snug">
                    <p className="font-semibold">{e.title}</p>
                    <p className="mt-1 text-soft">
                      {e.org}. {e.detail}.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="duvidas" className="border-t border-line">
        <div className="wrap grid gap-10 py-20 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="h2">Perguntas de quem está pensando em contratar</h2>
          <div className="border-t border-line">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="max-w-[62ch] pb-6 text-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="border-t border-line bg-sand">
        <div className="wrap grid gap-14 py-20 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">Qual problema da sua empresa vamos resolver primeiro?</h2>
            <p className="mt-5 max-w-[50ch] text-lg text-soft">
              Conte em poucas linhas como funciona hoje e o que você gostaria que fosse diferente. Eu respondo com o que
              dá para fazer.
            </p>
            <ChipLink href={whatsapp()} className="mt-8 w-full sm:w-auto">
              Conversar no WhatsApp
            </ChipLink>
            <dl className="mt-10 grid gap-5">
              <div>
                <dt className="text-soft">WhatsApp</dt>
                <dd className="font-semibold">{site.phoneLabel}</dd>
              </div>
              <div>
                <dt className="text-soft">E-mail</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="link">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h3 className="mb-6 text-2xl font-semibold tracking-tight">Prefere escrever por e-mail?</h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
