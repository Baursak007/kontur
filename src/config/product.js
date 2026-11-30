// Всё, что обычно меняют под свой магазин, лежит здесь.
// Название, цена и характеристики — ПРИМЕРЫ. Замените на реальные перед публикацией.

const PRODUCT_PRICE = 489000

export const PRODUCT = {
  brand: 'Контур',
  price: PRODUCT_PRICE,
  currency: '₸',
}

// Контакты видны всем посетителям. Пустые поля не показываются.
export const CONTACTS = {
  whatsapp: '', // формат 7XXXXXXXXXX; пусто = кнопка копирует текст заявки
  email: '',
  instagram: '', // только имя профиля, без @
}

// Каталог. Названия и описания лежат в src/i18n/strings.js под тем же id.
// Своё фото вместо рисунка: положите файл в public/catalog/ и добавьте
// в товар поле image: 'catalog/sofa.jpg'.
export const CATALOG = [
  { id: 'chair', price: PRODUCT_PRICE, size: '82 × 84 × 91', upholstered: true },
  { id: 'sofa', price: 890000, size: '210 × 92 × 82', upholstered: true },
  { id: 'ottoman', price: 129000, size: '60 × 60 × 43', upholstered: true },
  { id: 'table', price: 179000, size: '50 × 50 × 52', upholstered: false },
]

// Файл кладётся в public/models/. Если его нет, показывается процедурное кресло.
export const MODEL = {
  url: `${import.meta.env.BASE_URL}models/chair.glb`,
  height: 1.7, // модель любого размера вписывается в эту высоту...
  width: 1.6, // ...и в эту ширину (или глубину), чтобы широкое кресло не вылезало
  credit: 'SheenChair © 2020 Wayfair LLC (Eric Chadwick), CC BY 4.0, colours modified', // автор модели и лицензия; показывается в подвале
  rotationY: 0, // если модель смотрит не на камеру: Math.PI / 2, Math.PI и т.д.
  // Материалы с такими словами в имени перекрашиваются конфигуратором
  upholsteryNames: ['upholstery', 'fabric', 'leather', 'cushion', 'обивка'],
}

export const COLORS = [
  { id: 'oat', hex: '#c9bda9' },
  { id: 'cognac', hex: '#8a4b2a' },
  { id: 'moss', hex: '#4f5a45' },
  { id: 'ink', hex: '#27344d' },
  { id: 'graphite', hex: '#3b3d40' },
]

export const FINISHES = [
  { id: 'boucle', roughness: 0.95, sheen: 1, clearcoat: 0, bump: 1.4 },
  { id: 'leather', roughness: 0.46, sheen: 0, clearcoat: 0.35, bump: 0.35 },
]

export const formatPrice = (value) =>
  `${new Intl.NumberFormat('ru-RU').format(value)} ${PRODUCT.currency}`
