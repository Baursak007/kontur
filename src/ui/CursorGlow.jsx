import { useEffect, useRef } from 'react'
import { reducedMotion } from '../hooks/motion.js'

/** Мягкое пятно света за курсором. Только для мыши и без «уменьшения движения». */
export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reducedMotion()) return
    const element = ref.current
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0

    // Цикл работает, только пока пятно догоняет курсор
    const step = () => {
      current.x += (target.x - current.x) * 0.16
      current.y += (target.y - current.y) * 0.16
      element.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      const far = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.5
      frame = far ? requestAnimationFrame(step) : 0
    }

    const move = (e) => {
      if (e.pointerType === 'touch') return
      target.x = e.clientX
      target.y = e.clientY
      if (!('on' in element.dataset)) Object.assign(current, target)
      element.dataset.on = ''
      element.toggleAttribute('data-active', Boolean(e.target.closest?.('a, button, label, summary')))
      if (!frame) frame = requestAnimationFrame(step)
    }
    const leave = () => delete element.dataset.on

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />
}
