import { PRODUCT } from '../config/product.js'

const LINKS = [
  ['#materials', 'Материалы'],
  ['#ergonomics', 'Конструкция'],
  ['#buy', 'Купить'],
]

export default function Header() {
  return (
    <header className="header fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 md:px-10">
      <a href="#top" className="text-lg font-medium tracking-tight">{PRODUCT.brand}</a>
      <nav className="flex gap-4 text-sm md:gap-8">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} className="nav-link">{label}</a>
        ))}
      </nav>
    </header>
  )
}
