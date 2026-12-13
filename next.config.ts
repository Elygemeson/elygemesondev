import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
  },
  async redirects() {
    // Projetos que saíram do portfólio: preserva links antigos e o que o Google já indexou.
    return ['confinar', 'paa', 'gerador-relatorios'].map((slug) => ({
      source: `/projetos/${slug}`,
      destination: '/projetos',
      permanent: true,
    }));
  },
};

export default nextConfig;
