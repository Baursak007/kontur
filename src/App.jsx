import { useRef, useState } from 'react'
import { COLORS, FINISHES } from './config/product.js'
import { useSmoothScroll } from './scroll/useSmoothScroll.js'
import { useStoryTimeline } from './scroll/useStoryTimeline.js'
import Scene from './three/Scene.jsx'
import LoaderOverlay from './ui/LoaderOverlay.jsx'
import Header from './ui/Header.jsx'
import Hero from './ui/Hero.jsx'
import Materials from './ui/Materials.jsx'
import Ergonomics from './ui/Ergonomics.jsx'
import Purchase from './ui/Purchase.jsx'

export default function App() {
  const storyRef = useRef(null)
  // Выбор покупателя: его читают и 3D-сцена, и интерфейс
  const [color, setColor] = useState(COLORS[0])
  const [finish, setFinish] = useState(FINISHES[0])

  useSmoothScroll()
  useStoryTimeline(storyRef)

  return (
    <>
      {/* Слой 0: фон. Светлый слой проявляется в последней секции */}
      <div className="backdrop" aria-hidden="true">
        <div className="backdrop-light" />
      </div>

      {/* Слой 1: фиксированный canvas с моделью */}
      <Scene color={color} finish={finish} />

      {/* Слой 2: прокручиваемый контент */}
      <Header />
      <main ref={storyRef} className="relative z-10">
        <Hero />
        <Materials />
        <Ergonomics />
        <Purchase color={color} setColor={setColor} finish={finish} setFinish={setFinish} />
      </main>

      <LoaderOverlay />
    </>
  )
}
