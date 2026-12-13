import { ogSize, renderOg } from '../lib/og';

export const alt = 'Projetos de Ely Gemeson';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg('Projetos reais, em setores diferentes', 'Esporte, governo, agronegócio e contabilidade');
}
