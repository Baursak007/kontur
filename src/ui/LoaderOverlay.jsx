import { useProgress } from '@react-three/drei'
import { useLanguage } from '../i18n/LanguageContext.jsx'

/** Индикатор загрузки ассетов (появляется, только когда есть что грузить). */
export default function LoaderOverlay() {
  const { active, progress } = useProgress()
  const { t } = useLanguage()
  return (
    <div
      role="status"
      className={`glass fixed bottom-5 left-1/2 z-30 w-56 -translate-x-1/2 rounded-2xl px-4 py-3 text-sm transition-opacity duration-500 ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      {active && (
        <>
          <p>{t.loading}: {Math.round(progress)}%</p>
          <div className="mt-2 h-px bg-white/20">
            <div className="h-px bg-white transition-[width] duration-300" style={{ width: `${progress}%` }} />
          </div>
        </>
      )}
    </div>
  )
}
