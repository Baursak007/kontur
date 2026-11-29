import { useRef, useState } from 'react'
import { COLORS, FINISHES, PRODUCT, formatPrice } from '../config/product.js'

export default function Purchase({ color, setColor, finish, setFinish }) {
  const dialog = useRef(null)
  const [status, setStatus] = useState('')
  const order = `Здравствуйте! Хочу заказать «${PRODUCT.name}». Обивка: ${finish.label}, цвет: ${color.label}. Цена: ${formatPrice(PRODUCT.price)}.`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order)
      setStatus('Текст заявки скопирован')
    } catch {
      setStatus('Не получилось скопировать. Выделите текст выше вручную.')
    }
  }

  return (
    <section id="buy" data-section className="story-section story-section--right">
      <article className="glass glass--light card">
        <h2 className="section-title">Соберите своё кресло</h2>

        <fieldset className="mt-5">
          <legend>Материал: {finish.label}</legend>
          <div className="mt-3 inline-flex rounded-full bg-black/5 p-1">
            {FINISHES.map((item) => (
              <label key={item.id} className="segment">
                <input type="radio" name="finish" className="sr-only" checked={item.id === finish.id} onChange={() => setFinish(item)} />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend>Цвет: {color.label}</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {COLORS.map((item) => (
              <label key={item.id} className="swatch" title={item.label}>
                <input type="radio" name="color" className="sr-only" aria-label={item.label} checked={item.id === color.id} onChange={() => setColor(item)} />
                <span style={{ background: item.hex }} />
              </label>
            ))}
          </div>
        </fieldset>

        <p className="mt-6 text-3xl font-light tracking-tight text-neutral-900">{formatPrice(PRODUCT.price)}</p>
        <button type="button" className="button mt-4 w-full" onClick={() => { setStatus(''); dialog.current.showModal() }}>
          Купить
        </button>
      </article>

      <dialog ref={dialog} className="dialog" data-lenis-prevent aria-labelledby="order-title">
        <h3 id="order-title" className="text-xl font-medium">Ваша заявка</h3>
        <p className="mt-3 select-all text-neutral-600">{order}</p>
        {PRODUCT.whatsapp ? (
          <a className="button mt-5 block w-full text-center" target="_blank" rel="noreferrer" href={`https://wa.me/${PRODUCT.whatsapp}?text=${encodeURIComponent(order)}`}>
            Отправить в WhatsApp
          </a>
        ) : (
          <button type="button" className="button mt-5 w-full" onClick={copy}>Скопировать заявку</button>
        )}
        <p role="status" className="mt-2 min-h-5 text-sm text-neutral-600">{status}</p>
        <form method="dialog">
          <button className="mt-1 w-full py-2 text-sm underline underline-offset-4">Закрыть</button>
        </form>
      </dialog>
    </section>
  )
}
