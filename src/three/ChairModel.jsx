import { Component, Suspense, useEffect, useState } from 'react'
import { MODEL } from '../config/product.js'
import ProceduralChair from './ProceduralChair.jsx'
import GltfChair from './GltfChair.jsx'

/** Битый файл не должен ронять сайт: показываем запасное кресло. */
class ModelBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.warn('Не удалось загрузить модель:', error.message)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** null, пока проверяем; true, если файл лежит на сервере (на 404 может прийти HTML). */
function useFileExists(url) {
  const [exists, setExists] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { method: 'HEAD', signal: controller.signal })
      .then((r) => setExists(r.ok && !r.headers.get('content-type')?.includes('text/html')))
      .catch((error) => error.name !== 'AbortError' && setExists(false))
    return () => controller.abort()
  }, [url])
  return exists
}

export default function ChairModel(props) {
  const exists = useFileExists(MODEL.url)
  const fallback = <ProceduralChair {...props} />
  // Запасное кресло не мелькает перед настоящей моделью
  if (exists === null) return null
  if (!exists) return fallback

  return (
    <ModelBoundary fallback={fallback}>
      {/* Пока GLB грузится, виден только индикатор загрузки */}
      <Suspense fallback={null}>
        <GltfChair url={MODEL.url} {...props} />
      </Suspense>
    </ModelBoundary>
  )
}
