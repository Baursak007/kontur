import { useState } from 'react'
import { CATALOG, COLORS, formatPrice } from '../config/product.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import ProductArt from './ProductArt.jsx'
import Swatches from './Swatches.jsx'

function ProductCard({ product, onOrder }) {
  const { t } = useLanguage()
  const [color, setColor] = useState(COLORS[0])
  const [name, description] = t.catalog.items[product.id]
  const isMain = product.id === 'chair'

  return (
    <article className="product">
      <div className="product-stage">
        <ProductArt id={product.id} fill={color.hex} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-medium tracking-tight">{name}</h3>
        <p className="mt-1 text-neutral-600">{description}</p>
        <p className="mt-1 text-sm text-neutral-500">{product.size} {t.catalog.unit}</p>
        {product.upholstered && !isMain && (
          <fieldset>
            <legend className="sr-only">{t.buy.color}</legend>
            <Swatches name={`color-${product.id}`} value={color.id} onChange={setColor} />
          </fieldset>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className="text-2xl font-light tracking-tight">{formatPrice(product.price)}</span>
          {isMain ? (
            <a href="#buy" className="button">{t.catalog.configure}</a>
          ) : (
            <button type="button" className="button" onClick={() => onOrder({ id: product.id, colorId: product.upholstered ? color.id : undefined })}>
              {t.catalog.order}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Catalog({ onOrder }) {
  const { t } = useLanguage()
  return (
    <section id="catalog" className="catalog">
      <div className="mx-auto max-w-5xl">
        <h2 className="section-title">{t.catalog.title}</h2>
        <p className="text-neutral-600">{t.catalog.text}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CATALOG.map((product) => <ProductCard key={product.id} product={product} onOrder={onOrder} />)}
        </div>
      </div>
    </section>
  )
}
