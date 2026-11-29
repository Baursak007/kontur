// Цифры в этом блоке — примеры, замените на данные поставщика
export default function Materials() {
  return (
    <section id="materials" data-section className="story-section">
      <article className="glass card">
        <h2 className="section-title">Фактура, которую хочется трогать</h2>
        <p>
          Плотное букле с объёмной петлёй или мягкая анилиновая кожа. Букле рассеивает свет и выглядит тёплым,
          кожа даёт спокойный блеск и со временем приобретает патину.
        </p>
        <dl className="mt-7 grid grid-cols-2 gap-6">
          <div><dt className="stat">100 000</dt><dd>циклов истирания ткани по Мартиндейлу</dd></div>
          <div><dt className="stat">1,2 мм</dt><dd>толщина натуральной кожи</dd></div>
        </dl>
      </article>
    </section>
  )
}
