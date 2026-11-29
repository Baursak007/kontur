const clamp01 = (v) => Math.min(1, Math.max(0, v))

/**
 * Позиция на «ленте» анимации: 0 = первая секция, 1 = вторая и т.д.
 * Переход к секции идёт, пока её верх поднимается от низа экрана до верха.
 * Работает и тогда, когда секции на телефоне выше экрана.
 */
export function storyTime(scrollY, viewport, sectionTops) {
  return sectionTops
    .slice(1)
    .reduce((sum, top) => sum + clamp01((scrollY - (top - viewport)) / viewport), 0)
}
