import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COLORS, FINISHES } from './config/product.js'
import { useLanguage } from './i18n/LanguageContext.jsx'
import { useSmoothScroll } from './scroll/useSmoothScroll.js'
import { useStoryTimeline } from './scroll/useStoryTimeline.js'
import Scene from './three/Scene.jsx'
import LoaderOverlay from './ui/LoaderOverlay.jsx'
import Header from './ui/Header.jsx'
import Hero from './ui/Hero.jsx'
import Materials from './ui/Materials.jsx'
import Ergonomics from './ui/Ergonomics.jsx'
import Purchase from './ui/Purchase.jsx'
import Catalog from './ui/Catalog.jsx'
import Footer from './ui/Footer.jsx'
import Dimensions from './ui/Dimensions.jsx'
import HowToOrder from './ui/HowToOrder.jsx'
import Faq from './ui/Faq.jsx'
import OrderDialog from './ui/OrderDialog.jsx'
import CursorGlow from './ui/CursorGlow.jsx'
import { useInView } from './hooks/useInView.js'

export default function App() {
  const storyRef = useRef(null)
  const { lang } = useLanguage()
  // Выбор покупателя: его читают и 3D-сцена, и интерфейс
  const [color, setColor] = useState(COLORS[0])
  const [finish, setFinish] = useState(FINISHES[0])
  // Заявка: { id, colorId?, finishId? } или null
  const [order, setOrder] = useState(null)

  // 3D рисуется, только пока видна часть страницы с креслом
  const sceneActive = useInView(storyRef, { initial: true })

  useSmoothScroll()
  useStoryTimeline(storyRef)

  // Длина текстов зависит от языка, поэтому позиции секций пересчитываются
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [lang])

  return (
    <>
      {/* Слой 0: фон. Светлый слой проявляется в последней секции истории */}
      <div className="backdrop" aria-hidden="true">
        <div className="backdrop-light" />
      </div>

      {/* Слой 1: фиксированный canvas с моделью */}
      <Scene color={color} finish={finish} active={sceneActive} />

      {/* Слой 2: прокручиваемый контент */}
      <Header />
      <main className="i18n relative z-10">
        <div ref={storyRef} className="relative">
          <Hero />
          <Materials />
          <Ergonomics />
          <Purchase
            color={color}
            setColor={setColor}
            finish={finish}
            setFinish={setFinish}
            onOrder={() => setOrder({ id: 'chair', colorId: color.id, finishId: finish.id })}
          />
        </div>
        <Dimensions />
        <Catalog onOrder={setOrder} />
        <HowToOrder />
        <Faq />
      </main>
      <Footer />

      <OrderDialog order={order} onClose={() => setOrder(null)} />
      <LoaderOverlay />
      <CursorGlow />
    </>
  )
}
