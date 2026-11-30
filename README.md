# Контур — 3D-витрина дизайнерского кресла

Vite + React + Tailwind 4 + Three.js (R3F, drei) + GSAP ScrollTrigger + Lenis.

## Запуск
Нужен Node.js 20 или новее.

    npm install
    npm run dev       # откройте адрес из терминала, обычно http://localhost:5173
    npm run build     # готовый сайт в папке dist/

## Структура
    src/
      App.jsx                 слои страницы и состояние конфигуратора
      config/product.js       бренд, цена, цвета, материалы, путь к модели
      config/poses.js         положение кресла в каждой секции (десктоп и мобильный)
      scroll/useSmoothScroll  Lenis + тикер GSAP
      scroll/useStoryTimeline GSAP-таймлайн, управляемый ScrollTrigger
      scroll/progress.js      перевод скролла в позицию таймлайна
      scroll/state.js         общий объект позы (GSAP пишет, useFrame читает)
      three/Scene.jsx         Canvas и камера
      three/Rig.jsx           поза от скролла + наклон за курсором, тень, подиум
      three/Lights.jsx        студийный свет без внешних HDRI
      three/ProceduralChair   запасное кресло из кода
      three/GltfChair.jsx     загрузка GLB, инструкции по Blender и AI
      three/ChairModel.jsx    выбор: GLB или запасное кресло
      three/useUpholstery.js  материал обивки с плавной сменой цвета
      ui/                     секции, шапка, загрузчик, конфигуратор

## Тексты, каталог, контакты
- Тексты на трёх языках: src/i18n/strings.js.
- Товары и цены: CATALOG в src/config/product.js.
- WhatsApp, почта, Instagram: CONTACTS там же.

## Фото в каталоге
Положите файл в public/catalog/ и добавьте товару в CATALOG поле image,
например image: 'catalog/sofa.jpg'. Используйте только свои фото или фото
с разрешения правообладателя.

## Своя модель
Файл: public/models/chair.glb. Подробные инструкции по экспорту — в начале
src/three/GltfChair.jsx.

## Настройка
- Кресло стоит не там: числа в config/poses.js.
- Смотрит не в ту сторону: MODEL.rotationY.
- Сильнее или слабее реакция на мышь: множители 0.22 и 0.08 в three/Rig.jsx.
- Заявки в WhatsApp: CONTACTS.whatsapp.

## Перед публикацией
Название, цена и характеристики вымышлены для демонстрации — замените на реальные.
Кнопка «Купить» формирует заявку, онлайн-оплаты в проекте нет.
