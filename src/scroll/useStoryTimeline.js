import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { POSES } from '../config/poses.js'
import { pose } from './state.js'
import { storyTime } from './progress.js'

gsap.registerPlugin(ScrollTrigger)

/** Один GSAP-таймлайн по позам; ScrollTrigger переводит скролл во время таймлайна. */
export function useStoryTimeline(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current
    const media = gsap.matchMedia()

    const build = (poses) => () => {
      Object.assign(pose, poses[0])
      const timeline = gsap.timeline({ paused: true })
      poses.slice(1).forEach((next, i) => {
        timeline.fromTo(
          pose,
          { ...poses[i] },
          { ...next, duration: 1, ease: 'power2.inOut', immediateRender: false },
          i,
        )
      })

      const sections = gsap.utils.toArray('[data-section]', root)
      const sync = () => {
        const tops = sections.map((el) => el.offsetTop)
        const time = storyTime(window.scrollY, window.innerHeight, tops)
        timeline.time(time)
        if (time === 0) Object.assign(pose, poses[0])
        document.documentElement.style.setProperty('--light', pose.light.toFixed(3))
      }

      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: sync,
        onRefresh: sync,
      })
      sync()
    }

    media.add('(min-aspect-ratio: 9/10)', build(POSES.desktop))
    media.add('not all and (min-aspect-ratio: 9/10)', build(POSES.mobile))

    return () => media.revert()
  }, [rootRef])
}
