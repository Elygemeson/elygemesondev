import { ogSize, renderOg } from './lib/og';

export const alt = 'Ely Gemeson, sistemas sob medida para empresas';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg('Sistemas sob medida para a sua empresa', 'Sites, sistemas web, SaaS e automação para empresas de qualquer lugar');
}
