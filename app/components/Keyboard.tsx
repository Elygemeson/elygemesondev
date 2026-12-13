import { ChipIcon, CommandIcon, LaptopIcon, TrackpadIcon } from './icons';

const rows = [
  {
    group: 'Sites e interfaces',
    Icon: LaptopIcon,
    keys: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  { group: 'Sistemas e APIs', Icon: CommandIcon, keys: ['C#', 'Python', 'Django', 'Node.js'] },
  { group: 'Equipamentos', Icon: ChipIcon, keys: ['Programas para Windows', 'Leitores RFID'] },
  {
    group: 'Projeto e equipe',
    Icon: TrackpadIcon,
    keys: ['Requisitos', 'Experiência do usuário', 'Liderança técnica', 'GitHub'],
  },
];

/** Tecnologias apresentadas como as teclas de um notebook. */
export default function Keyboard() {
  return (
    <dl className="keyboard">
      {rows.map(({ group, Icon, keys }) => (
        <div key={group}>
          <dt className="flex items-center gap-2.5 text-mist">
            <Icon className="size-5 text-copper-light" />
            {group}
          </dt>
          <dd className="mt-3">
            <ul className="flex flex-wrap gap-2">
              {keys.map((k) => (
                <li key={k} className="key keyboard-key">
                  {k}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
