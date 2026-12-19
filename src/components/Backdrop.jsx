import { useEffect, useRef } from 'react'
import { backdrop } from '../lib/backdrop'

// Frosted navy layer that fades in as the page hero scrolls away.
// Writes straight to the DOM, so scrolling never re-renders React.
const START = 0.12, END = 0.72 // fade range, as a fraction of hero height

export default function Backdrop() {
  const ref = useRef()
  useEffect(() => {
    let frame = 0
    const paint = () => {
      frame = 0
      const hero = document.querySelector('.route .hero')
      const h = hero ? hero.offsetHeight : innerHeight * 0.62
      const t = Math.min(1, Math.max(0, (scrollY - h * START) / (h * (END - START))))
      const p = t * t * (3 - 2 * t) // ease in and out
      ref.current.style.opacity = p
      ref.current.style.visibility = p ? 'visible' : 'hidden'
      backdrop.covered = p === 1
      document.documentElement.classList.toggle('bg-covered', p === 1)
    }
    const queue = () => { frame ||= requestAnimationFrame(paint) }
    paint()
    addEventListener('scroll', queue, { passive: true })
    const ro = new ResizeObserver(queue) // route changes, lazy pages, window resizes
    ro.observe(document.body)
    return () => { removeEventListener('scroll', queue); ro.disconnect(); cancelAnimationFrame(frame); backdrop.covered = false; document.documentElement.classList.remove('bg-covered') }
  }, [])
  return <div ref={ref} className="veil" aria-hidden="true" />
}
