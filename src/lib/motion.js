import { useState } from 'react'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const prefersReduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Lower-powered / small devices get a lighter 3D scene.
export function useLowPower() {
  const [lite] = useState(() => innerWidth < 700 || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2))
  return lite
}

// Shared scroll choreography: sections rise out of depth, hero drifts away.
export function useSectionDepth() {
  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.sec-depth').forEach((el, i) =>
        gsap.fromTo(el, { y: 80, rotateX: 8, rotateY: i % 2 ? 3 : -3, scale: 0.97, opacity: 0.15, transformPerspective: 1000 },
          { y: 0, rotateX: 0, rotateY: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 55%', scrub: true } }))
      gsap.utils.toArray('.hero-in').forEach((el) =>
        gsap.to(el, { y: -80, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: el, start: 'top 20%', end: 'bottom top', scrub: true } }))
      gsap.utils.toArray('.draw').forEach((el) =>
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: true } }))
    })
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => { clearTimeout(t); ctx.revert() }
  }, [])
}
