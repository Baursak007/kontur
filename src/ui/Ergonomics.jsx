const SPECS = [
  ['Ширина × глубина × высота', '82 × 84 × 91 см'],
  ['Высота сиденья', '43 см'],
  ['Наклон спинки', '10°'],
  ['Наполнитель', 'пена двух плотностей'],
  ['Каркас', 'гнутый шпон и алюминий'],
  ['Нагрузка', 'до 130 кг'],
]

export default function Ergonomics() {
  return (
    <section id="ergonomics" data-section className="story-section">
      <article className="glass card">
        <h2 className="section-title">Спинка повторяет линию плеч</h2>
        <p>Изгиб поддерживает сбоку, а открытая база делает кресло визуально лёгким.</p>
        <dl className="mt-5 divide-y divide-white/10">
          {SPECS.map(([name, value]) => (
            <div key={name} className="flex justify-between gap-6 py-2.5">
              <dt className="text-white/60">{name}</dt>
              <dd className="text-right text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>
  )
}
