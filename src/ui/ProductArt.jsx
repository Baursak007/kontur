/** Простые векторные силуэты для каталога. fill — цвет обивки. */
const WOOD = '#5a4030'
const METAL = '#8d9196'
const legs = (points) => points.map((d) => <path key={d} d={d} stroke={METAL} strokeWidth="5" strokeLinecap="round" />)

const ART = {
  chair: (fill) => (
    <>
      {legs(['M92 140 76 176', 'M168 140 184 176'])}
      <rect x="82" y="34" width="96" height="86" rx="34" fill={fill} />
      <rect x="72" y="108" width="116" height="30" rx="15" fill={fill} stroke="#0002" />
      <rect x="82" y="136" width="96" height="8" rx="4" fill={WOOD} />
      <path d="M72 128V102q0-10 14-10M188 128v-26q0-10-14-10" fill="none" stroke={METAL} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  sofa: (fill) => (
    <>
      {legs(['M46 148 40 176', 'M214 148 220 176'])}
      <rect x="40" y="58" width="180" height="70" rx="24" fill={fill} />
      <rect x="22" y="92" width="34" height="58" rx="16" fill={fill} stroke="#0002" />
      <rect x="204" y="92" width="34" height="58" rx="16" fill={fill} stroke="#0002" />
      {[52, 104, 156].map((x) => <rect key={x} x={x} y="112" width="52" height="34" rx="12" fill={fill} stroke="#0003" />)}
    </>
  ),
  ottoman: (fill) => (
    <>
      {legs(['M92 142 82 176', 'M168 142 178 176'])}
      <rect x="74" y="92" width="112" height="52" rx="24" fill={fill} />
      <rect x="86" y="142" width="88" height="7" rx="3.5" fill={WOOD} />
    </>
  ),
  table: () => (
    <>
      <ellipse cx="130" cy="174" rx="44" ry="7" fill={METAL} />
      <rect x="126" y="84" width="8" height="90" fill={METAL} />
      <ellipse cx="130" cy="84" rx="74" ry="14" fill={WOOD} />
      <ellipse cx="130" cy="79" rx="74" ry="14" fill="#77563f" />
    </>
  ),
}

export default function ProductArt({ id, fill }) {
  return (
    <svg viewBox="0 0 260 200" className="art" aria-hidden="true">
      <ellipse className="art-shadow" cx="130" cy="178" rx="100" ry="9" fill="#00000018" />
      <g className="art-float">
        {/* key перезапускает анимацию при смене цвета */}
        <g key={fill} className="art-body">{ART[id](fill)}</g>
      </g>
    </svg>
  )
}
