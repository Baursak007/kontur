import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { MathUtils } from 'three'
import { pose } from '../scroll/state.js'
import { MODEL } from '../config/product.js'
import Podium from './Podium.jsx'

const { damp } = MathUtils

/**
 * Две вложенные группы:
 *   stage — поза от скролла,
 *   tilt  — маленький офсет от курсора ПОВЕРХ неё.
 * Поэтому параллакс никогда не конфликтует со скролл-анимацией.
 */
export default function Rig({ children }) {
  const stage = useRef()
  const tilt = useRef()
  const podium = useRef()
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Слушаем window: canvas лежит под контентом и не получает событий сам
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const reset = () => (pointer.current = { x: 0, y: 0 })
    const up = (e) => e.pointerType === 'touch' && reset()

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', reset)
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [])

  useFrame(({ size }, delta) => {
    const dt = Math.min(delta, 0.05) // без рывка после возврата на вкладку
    const g = stage.current
    // На узких окнах сдвиг вбок уменьшается, чтобы модель не уезжала за край
    const fit = Math.min(1, size.width / size.height / 1.6)
    g.position.x = damp(g.position.x, pose.x * fit, 5, dt)
    g.position.y = damp(g.position.y, pose.y, 5, dt)
    g.position.z = damp(g.position.z, pose.z, 5, dt)
    g.rotation.y = damp(g.rotation.y, pose.ry, 5, dt)
    g.scale.setScalar(damp(g.scale.x, pose.s, 5, dt))

    const t = tilt.current
    t.rotation.y = damp(t.rotation.y, pointer.current.x * 0.22, 3, dt)
    t.rotation.x = damp(t.rotation.x, pointer.current.y * 0.08, 3, dt)

    const p = podium.current
    p.visible = pose.podium > 0.01
    p.scale.setScalar(Math.max(0.001, pose.podium))
  })

  const floor = -MODEL.height / 2

  return (
    <group ref={stage}>
      {/* Центр вращения — середина модели */}
      <group ref={tilt}>
        <group position-y={floor}>{children}</group>
      </group>
      <group position-y={floor}>
        <group ref={podium} visible={false}>
          <Podium />
        </group>
        <ContactShadows position={[0, 0.002, 0]} opacity={0.65} scale={4} blur={2.4} far={1.8} resolution={512} />
      </group>
    </group>
  )
}
