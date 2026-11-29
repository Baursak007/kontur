// Всё, что обычно меняют под свой магазин, лежит здесь.
// Название, цена и характеристики — ПРИМЕРЫ. Замените на реальные перед публикацией.

export const PRODUCT = {
  brand: 'Контур',
  name: 'Кресло Контур 01',
  price: 489000,
  currency: '₸',
  // Номер продавца в формате 7XXXXXXXXXX. Пусто = кнопка копирует текст заявки.
  whatsapp: '',
}

// Файл кладётся в public/models/. Если его нет, показывается процедурное кресло.
export const MODEL = {
  url: `${import.meta.env.BASE_URL}models/chair.glb`,
  height: 1.7, // модель любого размера приводится к этой высоте
  rotationY: 0, // если модель смотрит не на камеру: Math.PI / 2, Math.PI и т.д.
  // Материалы с такими словами в имени перекрашиваются конфигуратором
  upholsteryNames: ['upholstery', 'fabric', 'leather', 'cushion', 'обивка'],
}

export const COLORS = [
  { id: 'oat', label: 'Овсяный', hex: '#c9bda9' },
  { id: 'cognac', label: 'Коньяк', hex: '#8a4b2a' },
  { id: 'moss', label: 'Мох', hex: '#4f5a45' },
  { id: 'ink', label: 'Чернильный', hex: '#27344d' },
  { id: 'graphite', label: 'Графит', hex: '#3b3d40' },
]

export const FINISHES = [
  { id: 'boucle', label: 'Букле', roughness: 0.95, sheen: 1, clearcoat: 0, bump: 1.4 },
  { id: 'leather', label: 'Кожа', roughness: 0.46, sheen: 0, clearcoat: 0.35, bump: 0.35 },
]

export const formatPrice = (value) =>
  `${new Intl.NumberFormat('ru-RU').format(value)} ${PRODUCT.currency}`
