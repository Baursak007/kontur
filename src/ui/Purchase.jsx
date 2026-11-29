import { FINISHES, PRODUCT, formatPrice } from '../config/product.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Swatches from './Swatches.jsx'

export default function Purchase({ color, setColor, finish, setFinish, onOrder }) {
  const { t } = useLanguage()
  return (
    <section id="buy" data-section className="story-section story-section--right">
      <article className="glass glass--light card">
        <h2 className="section-title">{t.buy.title}</h2>

        <fieldset className="mt-5">
          <legend>{t.buy.material}: {t.finishes[finish.id]}</legend>
          <div className="mt-3 inline-flex rounded-full bg-black/5 p-1">
            {FINISHES.map((item) => (
              <label key={item.id} className="segment">
                <input type="radio" name="finish" className="sr-only" checked={item.id === finish.id} onChange={() => setFinish(item)} />
                <span>{t.finishes[item.id]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend>{t.buy.color}: {t.colors[color.id]}</legend>
          <Swatches name="color" value={color.id} onChange={setColor} />
        </fieldset>

        <p className="mt-6 text-3xl font-light tracking-tight">{formatPrice(PRODUCT.price)}</p>
        <button type="button" className="button mt-4 w-full" onClick={onOrder}>{t.buy.button}</button>
      </article>
    </section>
  )
}
