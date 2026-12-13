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
