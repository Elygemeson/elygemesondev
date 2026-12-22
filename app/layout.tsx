import type { Metadata, Viewport } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import Dock from './components/Dock';
import Footer from './components/Footer';
import Header from './components/Header';
import { projects } from './lib/projects';
import { jsonLd, site } from './lib/site';
import './globals.css';

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
});

const description =
  'Sistemas, sites e automações sob medida para empresas de qualquer lugar. Conte o problema do seu negócio e veja como resolver com tecnologia.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Sistemas sob medida para empresas | Ely Gemeson',
    template: '%s | Ely Gemeson',
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    url: '/',
    title: 'Sistemas sob medida para a sua empresa | Ely Gemeson',
    description,
  },
  twitter: { card: 'summary_large_image' },
  category: 'technology',
};

/** Refaz as páginas uma vez por dia, para o ano do rodapé virar sem precisar publicar de novo. */
export const revalidate = 86400;

/** viewportFit cover libera a área do gesto do iPhone para a Dock respeitar com safe-area. */
export const viewport: Viewport = { themeColor: '#f7f6f3', viewportFit: 'cover' };

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: ['Ely Gemeson Dev', 'elygemesondev'],
      inLanguage: 'pt-BR',
      publisher: { '@id': `${site.url}/#ely` },
    },
    {
      '@type': 'Person',
      '@id': `${site.url}/#ely`,
      name: site.name,
      alternateName: 'Ely Gemeson Dev',
      jobTitle: 'Desenvolvedor de sistemas e tech lead',
      url: site.url,
      image: `${site.url}/ely/ely-gemeson.webp`,
      sameAs: [site.linkedin, site.github, site.instagram],
      knowsAbout: [
        'Desenvolvimento de sistemas sob medida',
        'Análise de requisitos',
        'Experiência do usuário',
        'Automação de processos',
        'Integração com RFID',
        'SaaS',
        'C#',
        'Python',
        'Django',
        'React',
        'Next.js',
        'Vue.js',
      ],
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Centro Universitário de João Pessoa (UNIPÊ)' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#servico`,
      name: 'Ely Gemeson, sistemas sob medida para empresas',
      description,
      url: site.url,
      image: `${site.url}/ely/ely-gemeson.webp`,
      email: site.email,
      telephone: `+${site.phone}`,
      founder: { '@id': `${site.url}/#ely` },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'BR',
      },
      areaServed: [
        { '@type': 'Country', name: 'Brasil' },
        { '@type': 'Place', name: 'Atendimento online em qualquer lugar' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços',
        itemListElement: [
          'Desenvolvimento de sistemas sob medida',
          'Criação de sites e plataformas online',
          'Desenvolvimento de SaaS',
          'Dashboards e relatórios gerenciais',
          'Automação e integração com equipamentos',
          'Liderança técnica de projetos',
        ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
      },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={`${schibsted.variable} font-sans text-[1.0625rem] leading-relaxed antialiased`}>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Ir para o conteúdo
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
        <Header projects={projects.map(({ slug, name, sector }) => ({ slug, name, sector }))} />
        <main id="conteudo">{children}</main>
        <Footer />
        <Dock />
      </body>
    </html>
  );
}
