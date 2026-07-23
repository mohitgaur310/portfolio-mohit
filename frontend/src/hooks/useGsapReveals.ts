import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Soft fade/slide for elements marked with data-gsap="reveal" */
export function useGsapReveals(rootSelector = 'main') {
  useEffect(() => {
    const root = document.querySelector(rootSelector)
    if (!root) return

    const elements = root.querySelectorAll<HTMLElement>('[data-gsap="reveal"]')
    const tweens = Array.from(elements).map((el) =>
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        },
      ),
    )

    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger?.kill()
        t.kill()
      })
    }
  }, [rootSelector])
}
