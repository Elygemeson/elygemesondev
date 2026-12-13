/** Desenhos dos caminhos. `flow-part` e `flow-fill` são as partes que acendem quando o sinal chega. */
const arts = {
  chip: (
    <>
      <rect x="16" y="26" width="64" height="44" rx="6" />
      <path d="M26 60V36h44v24H34V44h28v8H50" />
      <rect className="flow-fill" x="42" y="48" width="8" height="8" rx="1.5" />
    </>
  ),
  antenna: (
    <>
      <rect x="14" y="20" width="24" height="46" rx="4" />
      <path d="M26 66v12M16 78h20" />
      <path className="flow-part" d="M48 35a12 12 0 0 1 0 16" />
      <path className="flow-part" d="M57 28a22 22 0 0 1 0 30" />
      <path className="flow-part" d="M66 21a32 32 0 0 1 0 44" />
    </>
  ),
  laptop: (
    <>
      <path d="M18 66V28a5 5 0 0 1 5-5h50a5 5 0 0 1 5 5v38" />
      <path d="M8 66h80v2a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7Z" />
      <path className="flow-part" d="M28 34h26" />
      <path className="flow-part" d="M28 43h32" />
      <path className="flow-part" d="M28 52h20" />
      <rect className="flow-fill" x="58" y="50" width="12" height="8" rx="2" />
    </>
  ),
  results: (
    <>
      <rect x="10" y="18" width="76" height="60" rx="6" />
      <path d="M10 32h76M18 25h.01M25 25h.01M32 25h.01" />
      <path className="flow-part" d="M34 44h40" />
      <path className="flow-part" d="M34 55h32" />
      <path className="flow-part" d="M34 66h24" />
      <path className="flow-part" d="M22 44h2M22 55h2M22 66h2" />
    </>
  ),
  signup: (
    <>
      <rect x="18" y="14" width="60" height="68" rx="6" />
      <path d="M36 10v8M60 10v8" />
      <circle cx="48" cy="37" r="7" />
      <path d="M35 56a13 13 0 0 1 26 0" />
      <rect className="flow-fill" x="32" y="65" width="32" height="8" rx="3" />
    </>
  ),
  payment: (
    <>
      <rect x="12" y="26" width="72" height="46" rx="6" />
      <path d="M12 39h72" />
      <path className="flow-part" d="M22 58h14" />
      <path className="flow-part" d="m58 57 5 5 10-11" />
    </>
  ),
  panel: (
    <>
      <rect x="12" y="18" width="72" height="60" rx="6" />
      <path d="M32 18v60M19 30h6M19 39h6M19 48h6" />
      <path className="flow-part" d="M41 31h34" />
      <path className="flow-part" d="M41 44h34" />
      <path className="flow-part" d="M41 57h34M41 68h20" />
    </>
  ),
  phone: (
    <>
      <rect x="28" y="10" width="40" height="76" rx="8" />
      <path d="M44 17h8" />
      <path className="flow-part" d="M37 31h22" />
      <path className="flow-part" d="M37 41h22" />
      <path className="flow-part" d="m40 60 6 6 11-12" />
    </>
  ),
  review: (
    <>
      <rect x="14" y="16" width="52" height="64" rx="6" />
      <path d="M25 30h30M25 42h18M25 54h12" />
      <circle cx="61" cy="57" r="15" fill="var(--color-night)" />
      <path d="m72 68 12 12" />
      <path className="flow-part" d="m54 57 5 5 9-10" />
    </>
  ),
  mail: (
    <>
      <rect x="12" y="24" width="72" height="50" rx="6" />
      <path d="m14 29 34 25 34-25" />
      <circle className="flow-fill" cx="81" cy="25" r="7" />
    </>
  ),
  dashboard: (
    <>
      <rect x="10" y="18" width="76" height="60" rx="6" />
      <path d="M20 68h30" />
      <path className="flow-part" d="M25 68V54" />
      <path className="flow-part" d="M35 68V44" />
      <path className="flow-part" d="M45 68V32" />
      <circle cx="67" cy="48" r="11" />
      <path className="flow-part" d="M67 37v11l8 8" />
    </>
  ),
  form: (
    <>
      <rect x="18" y="12" width="60" height="72" rx="6" />
      <rect x="28" y="24" width="9" height="9" rx="2" />
      <rect x="28" y="43" width="9" height="9" rx="2" />
      <rect x="28" y="62" width="9" height="9" rx="2" />
      <path className="flow-part" d="M46 28.5h22" />
      <path className="flow-part" d="M46 47.5h22" />
      <path className="flow-part" d="M46 66.5h14" />
    </>
  ),
  progress: (
    <>
      <path d="M14 28h68M14 48h68M14 68h68" opacity=".35" strokeWidth="6" />
      <path className="flow-part" d="M14 28h68" strokeWidth="6" />
      <path className="flow-part" d="M14 48h44" strokeWidth="6" />
      <path className="flow-part" d="M14 68h22" strokeWidth="6" />
    </>
  ),
  chat: (
    <>
      <path d="M18 16h42a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H32l-10 9v-9h-4a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6Z" />
      <path d="M24 28h30M24 37h18" />
      <path className="flow-part" d="M74 38h4a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-4v9l-10-9H42a6 6 0 0 1-6-6" />
    </>
  ),
  charts: (
    <>
      <path d="M14 14v68h68" />
      <path className="flow-part" d="M28 70V54" strokeWidth="7" />
      <path className="flow-part" d="M46 70V40" strokeWidth="7" />
      <path className="flow-part" d="M64 70V26" strokeWidth="7" />
    </>
  ),
  cane: (
    <>
      <path d="M12 82h72" />
      <path d="M30 82V30M48 82V22M66 82V34" />
      <path d="M26 64h8M26 48h8M44 66h8M44 52h8M44 38h8M62 66h8M62 50h8" />
      <path className="flow-part" d="M30 30c-2-9-8-13-15-13M30 30c1-6 4-9 8-11" />
      <path className="flow-part" d="M48 22c-1-6-5-10-10-11M48 22c1-6 5-10 10-11" />
      <path className="flow-part" d="M66 34c-1-6-4-9-8-11M66 34c2-9 8-13 15-13" />
    </>
  ),
  gauge: (
    <>
      <path d="M14 68a34 34 0 0 1 68 0" />
      <path d="M48 34v6M24 44l4 4M72 44l-4 4" />
      <path className="flow-part" d="m48 68 15-17" />
      <circle className="flow-fill" cx="48" cy="68" r="4.5" />
      <path d="M30 80h36" />
    </>
  ),
  compare: (
    <>
      <path d="M10 80h76" />
      <path d="M20 70V38M45 70V28M70 70V44" strokeWidth="7" opacity=".45" />
      <path className="flow-part" d="M30 70V50" strokeWidth="7" />
      <path className="flow-part" d="M55 70V42" strokeWidth="7" />
      <path className="flow-part" d="M80 70V56" strokeWidth="7" />
    </>
  ),
  share: (
    <>
      <path d="M22 12h26l16 16v20M22 12a6 6 0 0 0-6 6v58a6 6 0 0 0 6 6h18" />
      <path d="M48 12v16h16M27 42h22M27 54h14" />
      <path className="flow-part" d="m48 64 36-12-12 34-7-14Z" />
      <path className="flow-part" d="m65 72 8-9" />
    </>
  ),
  company: (
    <>
      <path d="M18 82V20a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v62M56 40h17a5 5 0 0 1 5 5v37M10 82h76" />
      <path className="flow-part" d="M29 29h4M41 29h4" />
      <path className="flow-part" d="M29 43h4M41 43h4M66 54h3" />
      <path className="flow-part" d="M29 57h4M41 57h4M66 67h3" />
      <path d="M32 82V70h10v12" />
    </>
  ),
  link: (
    <>
      <path d="M42 34h-8a14 14 0 0 0 0 28h8M54 34h8a14 14 0 0 1 0 28h-8" />
      <path className="flow-part" d="M36 48h24" />
    </>
  ),
  statement: (
    <>
      <path d="M24 12h30l18 18v48a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6Z" />
      <path d="M54 12v18h18" />
      <path className="flow-part" d="M45 38v28" />
      <path className="flow-part" d="m34 56 11 11 11-11" />
    </>
  ),
  sort: (
    <>
      <path d="M12 48h16" />
      <circle className="flow-fill" cx="35" cy="48" r="6" />
      <path className="flow-part" d="M41 44 56 28h10" />
      <path className="flow-part" d="M41 52 56 68h10" />
      <rect x="68" y="20" width="16" height="16" rx="4" />
      <rect x="68" y="60" width="16" height="16" rx="4" />
    </>
  ),
  export: (
    <>
      <path d="M30 40h-8a6 6 0 0 0-6 6v30a6 6 0 0 0 6 6h52a6 6 0 0 0 6-6V46a6 6 0 0 0-6-6h-8" />
      <path className="flow-part" d="M48 62V16" />
      <path className="flow-part" d="m36 28 12-12 12 12" />
    </>
  ),
};

export type FlowArtName = keyof typeof arts;

export default function FlowArt({ name }: { name: FlowArtName }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className="flow-art"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {arts[name]}
    </svg>
  );
}
