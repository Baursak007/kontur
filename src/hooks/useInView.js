import { useEffect, useState } from 'react'

/** Виден ли элемент. once: запомнить первое появление и больше не следить. */
export function useInView(ref, { once = false, threshold = 0, initial = false } = {}) {
  const [inView, setInView] = useState(initial)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (once && !entry.isIntersecting) return
        setInView(entry.isIntersecting)
        if (once) observer.disconnect()
      },
      { threshold },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, once, threshold])

  return inView
}
