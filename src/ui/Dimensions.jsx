import { useLanguage } from '../i18n/LanguageContext.jsx'

/** Размерная линия с засечками на концах. */
function Measure({ x1, y1, x2, y2, label, lx, ly, anchor = 'middle' }) {
  const vertical = x1 === x2
  const tick = (x, y) => (vertical ? `M${x - 5} ${y}h10` : `M${x} ${y - 5}v10`)
  return (
    <g>
      <path d={`M${x1} ${y1}L${x2} ${y2}${tick(x1, y1)}${tick(x2, y2)}`} stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <text x={lx} y={ly} textAnchor={anchor}>{label}</text>
    </g>
  )
}

const body = { fill: 'var(--drawing)', stroke: 'currentColor', strokeWidth: 1.5 }
const leg = { stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round' }

// Масштаб чертежа: 2 единицы = 1 см, пол на y = 220, верх спинки на y = 38
export default function Dimensions() {
  const { t } = useLanguage()
  const d = t.dimensions
  const cm = (v) => `${v} ${d.unit}`

  return (
    <section id="dimensions" className="info">
      <div className="mx-auto max-w-5xl">
        <h2 className="section-title">{d.title}</h2>
        <p className="muted max-w-xl">{d.text}</p>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <figure>
            <svg viewBox="0 0 260 270" className="drawing" role="img" aria-label={`${d.front}: ${cm(82)} × ${cm(91)}`}>
              <path d="M72 168 58 220M188 168l14 52" {...leg} />
              <rect x="70" y="38" width="120" height="100" rx="34" {...body} />
              <rect x="48" y="134" width="164" height="34" rx="15" {...body} />
              <Measure x1={48} y1={240} x2={212} y2={240} label={cm(82)} lx={130} ly={260} />
              <Measure x1={232} y1={38} x2={232} y2={220} label={cm(91)} lx={232} ly={26} />
            </svg>
            <figcaption className="muted mt-3 text-center text-sm">{d.front}</figcaption>
          </figure>
          <figure>
            <svg viewBox="0 0 280 270" className="drawing" role="img" aria-label={`${d.side}: ${cm(84)}, ${d.seat} ${cm(43)}`}>
              <path d="M82 168 66 220M188 168l22 52" {...leg} />
              <path d="M66 48q18-18 34-4l18 94-30 8Z" {...body} strokeLinejoin="round" />
              <rect x="68" y="134" width="150" height="34" rx="15" {...body} />
              <Measure x1={60} y1={240} x2={228} y2={240} label={cm(84)} lx={144} ly={260} />
              <Measure x1={244} y1={134} x2={244} y2={220} label={cm(43)} lx={244} ly={122} />
              <text x="244" y="104" textAnchor="middle">{d.seat}</text>
            </svg>
            <figcaption className="muted mt-3 text-center text-sm">{d.side}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
