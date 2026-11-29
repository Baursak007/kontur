import { COLORS } from '../config/product.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

/** Выбор цвета. name должен быть уникальным для каждой группы. */
export default function Swatches({ name, value, onChange }) {
  const { t } = useLanguage()
  return (
    <div className="mt-3 flex flex-wrap gap-3">
      {COLORS.map((item) => (
        <label key={item.id} className="swatch" title={t.colors[item.id]}>
          <input type="radio" name={name} className="sr-only" aria-label={t.colors[item.id]} checked={item.id === value} onChange={() => onChange(item)} />
          <span style={{ background: item.hex }} />
        </label>
      ))}
    </div>
  )
}
