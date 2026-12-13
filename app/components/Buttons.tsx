import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = { href: string; children: ReactNode; className?: string };

const external = { target: '_blank', rel: 'noopener noreferrer' };

/** WhatsApp: um chip cujos pinos acendem. */
export function ChipLink({ href, children, className = '' }: Props) {
  return (
    <a href={href} {...external} className={`btn btn-chip ${className}`}>
      {children}
    </a>
  );
}

/** Navegação para projetos: a trilha percorre a borda e, ao fechar o circuito, acende o contato. */
export function TraceLink({ href, children, className = '' }: Props) {
  return (
    <Link href={href} className={`btn btn-trace ${className}`}>
      <svg className="btn-trace-line" aria-hidden="true">
        <rect pathLength="1" rx="6" />
      </svg>
      <span className="btn-trace-pad" aria-hidden="true" />
      {children}
    </Link>
  );
}

/** Site externo: o conector encosta na entrada e a luz passa de âmbar para verde, como no MagSafe. */
export function PlugLink({ href, children, className = '' }: Props) {
  return (
    <a href={href} {...external} className={`btn-plug ${className}`}>
      <span className="btn-plug-body">
        <span className="btn-plug-led" aria-hidden="true" />
        {children}
      </span>
      <span className="btn-plug-socket" aria-hidden="true" />
    </a>
  );
}
