import Image from 'next/image';
import type { Project } from '../lib/projects';
import Macbook from './Macbook';

export function ProjectCover({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  return (
    <Macbook>
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        width={project.cover.width}
        height={project.cover.height}
        quality={90}
        sizes={sizes}
        priority={priority}
        className="aspect-[1.7] w-full object-cover object-left-top"
      />
    </Macbook>
  );
}

export function ProjectText({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div>
      <p className="text-soft">
        {project.name} · {project.sector}
      </p>
      <h2
        className={`mt-2 font-semibold leading-tight tracking-tight ${large ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}
      >
        {project.headline}
      </h2>
      <p className="mt-3 max-w-[62ch] text-soft">{project.summary}</p>
      <span className="link mt-4 inline-block">Ver o projeto</span>
    </div>
  );
}
