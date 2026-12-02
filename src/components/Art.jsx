const hoja = (x, y, giro, escala = 1) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
    <path d="M0 0C14-22 44-22 58-4 40 14 14 14 0 0Z" fill="#3f7a35" />
    <path d="M4 0C20-4 34-5 50-4" stroke="#b9d99a" strokeWidth="2" fill="none" strokeLinecap="round" />
  </g>
);

const esfera = (cx, cy, r, color, brillo) => (
  <g key={`${cx}-${cy}`}>
    <circle cx={cx} cy={cy} r={r} fill={color} />
    <ellipse cx={cx - r * 0.35} cy={cy - r * 0.4} rx={r * 0.28} ry={r * 0.16} fill={brillo} transform={`rotate(-35 ${cx - r * 0.35} ${cy - r * 0.4})`} />
  </g>
);

const dibujos = {
  palta: (
    <>
      <path d="M100 18c24 0 33 28 38 52 5 22 28 36 28 66 0 31-29 50-66 50s-66-19-66-50c0-30 23-44 28-66 5-24 14-52 38-52Z" fill="#2f4a17" />
      <path d="M100 28c18 0 26 24 31 46 5 23 26 37 26 62 0 26-25 42-57 42s-57-16-57-42c0-25 21-39 26-62 5-22 13-46 31-46Z" fill="#cbd95a" />
      <path d="M100 52c13 0 19 20 22 38 4 19 20 30 20 48 0 20-19 32-42 32s-42-12-42-32c0-18 16-29 20-48 3-18 9-38 22-38Z" fill="#e9ee9a" />
      <circle cx="100" cy="132" r="30" fill="#8a4f22" />
      <circle cx="90" cy="121" r="8" fill="#b97a43" />
    </>
  ),
  arandano: (
    <>
      {hoja(112, 48, -28, 1.1)}
      {esfera(70, 98, 38, '#37408a', '#a9b2ec')}
      {esfera(134, 104, 42, '#2a316e', '#929cdd')}
      {esfera(92, 148, 36, '#47529f', '#bcc4f2')}
      <path d="M146 112l6-9 4 10 11 1-8 8 4 10-10-5-9 6 2-11-8-7 10-1Z" fill="#171c45" />
    </>
  ),
  uva: (
    <>
      <path d="M100 52c0-18 6-28 18-36" stroke="#6b4a24" strokeWidth="7" fill="none" strokeLinecap="round" />
      {hoja(108, 36, -8, 1.15)}
      {[[68, 70], [102, 66], [136, 72], [52, 100], [86, 98], [120, 100], [152, 102], [70, 128], [104, 130], [136, 130], [86, 158], [120, 156], [104, 182]].map(([x, y], i) => esfera(x, y, 20, i % 3 ? '#7b2650' : '#96335f', '#e3a6c2'))}
    </>
  ),
  mango: (
    <>
      {hoja(116, 40, -34, 1.2)}
      <path d="M118 46c36 6 58 38 50 76-9 40-48 66-86 62-34-4-56-26-50-52 5-22 24-24 34-44 11-24 24-46 52-42Z" fill="#f2a51a" />
      <path d="M150 66c20 20 24 48 10 70-12 20-34 32-56 34 20-18 22-34 26-52 3-18 6-34 20-52Z" fill="#d9480f" opacity=".75" />
      <ellipse cx="72" cy="124" rx="9" ry="20" fill="#ffd978" transform="rotate(35 72 124)" />
      <path d="M118 46l-4-18" stroke="#6b4a24" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  mandarina: (
    <>
      <circle cx="82" cy="112" r="60" fill="#f2801a" />
      {[[56, 96], [66, 132], [96, 150], [104, 84], [48, 118]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.5" fill="#c85f06" />)}
      <ellipse cx="60" cy="86" rx="16" ry="9" fill="#ffb563" transform="rotate(-35 60 86)" />
      {hoja(84, 54, -22, 1.05)}
      <circle cx="136" cy="140" r="44" fill="#ffd59a" stroke="#e06c08" strokeWidth="7" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d="M136 136L126 106Q136 101 146 106Z" fill="#f79a2e" transform={`rotate(${i * 40} 136 140)`} />
      ))}
      <circle cx="136" cy="140" r="5" fill="#fff0d6" />
    </>
  ),
  esparrago: (
    <>
      {[[62, 20, -9, '#4f8a3c'], [90, 8, -3, '#639c47'], [118, 16, 4, '#3f7a35'], [144, 30, 11, '#5a9142']].map(([x, y, g, c]) => (
        <g key={x} transform={`rotate(${g} ${x} 110)`}>
          <rect x={x - 10} y={y + 30} width="20" height={156 - y} rx="9" fill={c} />
          <path d={`M${x} ${y}c12 12 14 28 10 42h-20c-4-14-2-30 10-42Z`} fill="#2f5e2a" />
          <path d={`M${x - 10} ${y + 72}l12 14M${x + 10} ${y + 104}l-12 14`} stroke="#c4dfa6" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <rect x="38" y="128" width="128" height="24" rx="6" fill="#f28c18" />
    </>
  ),
  granada: (
    <>
      <circle cx="100" cy="118" r="66" fill="#a31f34" />
      <path d="M78 58l-4-30 14 12 12-18 12 18 14-12-4 30Z" fill="#7e1527" />
      <path d="M100 118L152 96a58 58 0 0 1-12 66Z" fill="#f7d3b0" />
      {[[134, 112], [142, 126], [128, 128], [136, 142], [146, 108], [120, 122]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="#d9253f" />)}
      <ellipse cx="68" cy="94" rx="10" ry="20" fill="#d45a6c" transform="rotate(35 68 94)" />
    </>
  ),
  cacao: (
    <>
      <g transform="rotate(28 92 104)">
        <path d="M92 18c34 18 50 52 48 90-2 40-22 66-48 78-26-12-46-38-48-78-2-38 14-72 48-90Z" fill="#b8531c" />
        {[-24, 0, 24].map((d) => <path key={d} d={`M92 24Q${92 + d * 2} 104 92 180`} stroke="#8a3a10" strokeWidth="6" fill="none" />)}
        <path d="M92 20V6" stroke="#4f6b24" strokeWidth="8" strokeLinecap="round" />
      </g>
      {[[148, 160, -20], [166, 134, 30]].map(([x, y, g]) => (
        <g key={x} transform={`rotate(${g} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="20" ry="13" fill="#5a2d16" />
          <path d={`M${x - 13} ${y}q13-7 26 0`} stroke="#a2673f" strokeWidth="3" fill="none" />
        </g>
      ))}
    </>
  ),
};

/** Dibujo de respaldo para cuando una foto no carga. */
export default function Art({ id }) {
  if (!dibujos[id]) return null;
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      {dibujos[id]}
    </svg>
  );
}
