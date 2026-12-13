export const site = {
  url: 'https://elygemesondev.com.br',
  name: 'Ely Gemeson',
  email: 'elygemeson@gmail.com',
  phoneLabel: '(83) 9375-6946',
  phone: '558393756946',
  instagram: 'https://www.instagram.com/elygemeson_dev/',
  linkedin: 'https://www.linkedin.com/in/ely-gemeson-amancio-pereira-224732248/',
  github: 'https://github.com/Elygemeson',
};

export function whatsapp(
  message = 'Olá, Ely! Vi o seu site e quero conversar sobre um projeto para a minha empresa.',
) {
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}

/** Escapa "<" para o JSON-LD não conseguir fechar a tag script. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
