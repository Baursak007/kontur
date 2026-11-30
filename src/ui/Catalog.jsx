import { useRef, useState } from 'react'
import { CATALOG, COLORS, formatPrice } from '../config/product.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useInView } from '../hooks/useInView.js'
import { reducedMotion } from '../hooks/motion.js'
import ProductArt from './ProductArt.jsx'
import Swatches from './Swatches.jsx'

/** Карточка наклоняется к курсору, а под ним загорается подсветка. */
function follow(e) {
  if (e.pointerType !== 'mouse' || reducedMotion()) return
  const card = e.currentTarget
  const box = card.getBoundingClientRect()
  const x = (e.clientX - box.left) / box.width
  const y = (e.clientY - box.top) / box.height
  card.style.setProperty('--mx', `${x * 100}%`)
  card.style.setProperty('--my', `${y * 100}%`)
  card.style.setProperty('--rx', `${(0.5 - y) * 5}deg`)
  card.style.setProperty('--ry', `${(x - 0.5) * 6}deg`)
}

function rest(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

function ProductCard({ product, index, onOrder }) {
  const { t } = useLanguage()
  const [color, setColor] = useState(COLORS[0])
  const ref = useRef(null)
  const shown = useInView(ref, { once: true, threshold: 0.15 })
  const [name, description] = t.catalog.items[product.id]
  const isMain = product.id === 'chair'

  return (
    // Обёртка отвечает за появление, карточка внутри за наклон
    <div ref={ref} className="reveal" data-shown={shown || undefined} style={{ '--delay': `${(index % 2) * 140}ms` }}>
      <article className="product" onPointerMove={follow} onPointerLeave={rest}>
        <div className="product-stage">
          {product.image ? (
            <img src={`${import.meta.env.BASE_URL}${product.image}`} alt={name} loading="lazy" className="art product-photo" />
          ) : (
            <ProductArt id={product.id} fill={color.hex} />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-medium tracking-tight">{name}</h3>
          <p className="muted mt-1">{description}</p>
          <p className="muted mt-1 text-sm">{product.size} {t.catalog.unit}</p>
          {product.upholstered && !isMain && !product.image && (
            <fieldset>
              <legend className="sr-only">{t.buy.color}</legend>
              <Swatches name={`color-${product.id}`} value={color.id} onChange={setColor} />
            </fieldset>
          )}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <span className="text-2xl font-light tracking-tight">{formatPrice(product.price)}</span>
            {isMain ? (
              <a href="#buy" className="button button--grow">{t.catalog.configure}</a>
            ) : (
              <button type="button" className="button button--grow" onClick={() => onOrder({ id: product.id, colorId: product.upholstered && !product.image ? color.id : undefined })}>
                {t.catalog.order}
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}

export default function Catalog({ onOrder }) {
  const { t } = useLanguage()
  return (
    <section id="catalog" className="catalog">
      <div className="mx-auto max-w-5xl">
        <h2 className="section-title">{t.catalog.title}</h2>
        <p className="muted">{t.catalog.text}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CATALOG.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} onOrder={onOrder} />
          ))}
        </div>
      </div>
    </section>
  )
}
