import { ogSize, renderOg } from '../../lib/og';
import { getProject } from '../../lib/projects';

export const alt = 'Projeto de Ely Gemeson';
export const size = ogSize;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return renderOg(project?.headline ?? 'Projetos', project ? `${project.name} · ${project.sector}` : '');
}
