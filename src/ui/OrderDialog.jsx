import { useEffect, useRef, useState } from 'react'
import { CATALOG, CONTACTS, formatPrice } from '../config/product.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function OrderDialog({ order, onClose }) {
  const { t } = useLanguage()
  const ref = useRef(null)
  const [status, setStatus] = useState('')

  useEffect(() => {
    setStatus('')
    if (order) ref.current.showModal()
  }, [order])

  const product = order && CATALOG.find((p) => p.id === order.id)
  const text = product
    ? [
        `${t.order.hello}: ${t.catalog.items[product.id][0]}.`,
        order.finishId && `${t.order.upholstery}: ${t.finishes[order.finishId]}.`,
        order.colorId && `${t.order.color}: ${t.colors[order.colorId]}.`,
        `${t.order.price}: ${formatPrice(product.price)}.`,
      ].filter(Boolean).join(' ')
    : ''

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus(t.order.copied)
    } catch {
      setStatus(t.order.failed)
    }
  }

  return (
    <dialog ref={ref} className="dialog" data-lenis-prevent aria-labelledby="order-title" onClose={onClose}>
      <h2 id="order-title" className="text-xl font-medium">{t.order.title}</h2>
      <p className="mt-3 select-all text-neutral-600">{text}</p>
      {CONTACTS.whatsapp ? (
        <a className="button mt-5 block w-full text-center" target="_blank" rel="noreferrer" href={`https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(text)}`}>
          {t.order.send}
        </a>
      ) : (
        <button type="button" className="button mt-5 w-full" onClick={copy}>{t.order.copy}</button>
      )}
      <p role="status" className="mt-2 min-h-5 text-sm text-neutral-600">{status}</p>
      <p className="text-xs text-neutral-500">{t.footer.demo}</p>
      <form method="dialog">
        <button className="mt-3 w-full py-2 text-sm underline underline-offset-4">{t.order.close}</button>
      </form>
    </dialog>
  )
}
