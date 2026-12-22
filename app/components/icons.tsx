import type { ReactNode } from 'react';

type Props = { className?: string };

/** Família de ícones de linha do site: grade de 24, traço de 1.6 e cantos como os do MacBook. */
function Icon({ className = 'size-6', children }: Props & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const LaptopIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M4.5 16V6.5A1.5 1.5 0 0 1 6 5h12a1.5 1.5 0 0 1 1.5 1.5V16" />
    <path d="M10.5 5v1.2h3V5" />
    <path d="M2 16h20v.8a2.2 2.2 0 0 1-2.2 2.2H4.2A2.2 2.2 0 0 1 2 16.8Z" />
  </Icon>
);

export const TrackpadIcon = (p: Props) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <circle cx="12" cy="12" r="1.6" />
    <path d="M8.6 12a3.4 3.4 0 0 1 3.4-3.4M15.4 12a3.4 3.4 0 0 1-3.4 3.4" />
  </Icon>
);

export const CommandIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M9 9h6v6H9zM9 9V6.5A2.5 2.5 0 1 0 6.5 9H9ZM15 9h2.5A2.5 2.5 0 1 0 15 6.5V9ZM15 15v2.5a2.5 2.5 0 1 0 2.5-2.5H15ZM9 15H6.5A2.5 2.5 0 1 0 9 17.5V15Z" />
  </Icon>
);

export const ConnectorIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M2 12h5" />
    <rect x="7" y="7" width="7" height="10" rx="2" />
    <path d="M14 9.5h2.5M14 12h2.5M14 14.5h2.5" />
    <path d="M21 6v12" />
  </Icon>
);

export const ChipIcon = (p: Props) => (
  <Icon {...p}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <rect x="10" y="10" width="4" height="4" rx=".6" />
    <path d="M9.5 6V3M14.5 6V3M9.5 21v-3M14.5 21v-3M6 9.5H3M6 14.5H3M21 9.5h-3M21 14.5h-3" />
  </Icon>
);

export const ReturnIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M19 6v5a3 3 0 0 1-3 3H5M9 10l-4 4 4 4" />
  </Icon>
);

export const HomeIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1Z" />
  </Icon>
);

export const ChatIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M5 5h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
    <path d="M17 9h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2v3l-4-3h-3" />
  </Icon>
);

export const PersonIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </Icon>
);

export const QuestionIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6M12 17h.01" />
  </Icon>
);

export const MailIcon = (p: Props) => (
  <Icon {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </Icon>
);

/**
 * C#: o pacote de logos não traz marcas da Microsoft, então este é um desenho próprio.
 * Hexágono cheio com o "C#" vazado, no mesmo peso das logos preenchidas.
 */
export const CSharpIcon = ({ className = 'size-6' }: Props) => (
  <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
    <mask id="csharp-recorte">
      <rect width="24" height="24" fill="#fff" />
      <text x="12" y="15.6" fontSize="9" fontWeight="800" textAnchor="middle" fill="#000">
        C#
      </text>
    </mask>
    <path d="M12 1.5 21.5 6.8v10.4L12 22.5l-9.5-5.3V6.8Z" fill="currentColor" mask="url(#csharp-recorte)" />
  </svg>
);

/** Windows: quatro quadrados, a forma que todos associam ao sistema. Desenho próprio, preenchido como as logos. */
export const WindowIcon = ({ className = 'size-6' }: Props) => (
  <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="8.25" height="8.25" rx="1" />
    <rect x="12.75" y="3" width="8.25" height="8.25" rx="1" />
    <rect x="3" y="12.75" width="8.25" height="8.25" rx="1" />
    <rect x="12.75" y="12.75" width="8.25" height="8.25" rx="1" />
  </svg>
);

export const ClipboardIcon = (p: Props) => (
  <Icon {...p}>
    <rect x="5" y="4.5" width="14" height="16" rx="2" />
    <path d="M9 4.5V3.5h6v1M8.5 10l1.5 1.5 3-3M8.5 15.5h7" />
  </Icon>
);

export const PeopleIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="9" cy="8.5" r="3" />
    <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
    <circle cx="16.5" cy="9.5" r="2.4" />
    <path d="M16 14a4.5 4.5 0 0 1 4.5 5" />
  </Icon>
);
