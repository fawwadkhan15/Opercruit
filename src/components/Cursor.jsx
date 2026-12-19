import { useEffect, useRef } from 'react'

// Glowing cursor: exact-position dot + lagging ring + softer, slower light. Disabled on touch devices.
export default function Cursor() {
  const root = useRef(), dot = useRef(), ring = useRef(), glow = useRef()
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const html = document.documentElement
    html.classList.add('has-cursor')
    const sel = 'a,button,[role=tab],.tilt,input,select,textarea,label'
    let x = innerWidth / 2, y = x, rx = x, ry = y, gx = x, gy = y, seen = false, raf
    const kind = (t) => { const el = t.closest?.(sel); return !el ? '' : el.matches('input,select,textarea') ? 'text' : el.matches('.tilt') ? 'card' : 'link' }
    const move = (e) => {
      x = e.clientX; y = e.clientY
      if (!seen) { seen = true; rx = gx = x; ry = gy = y; root.current.classList.add('on') }
      root.current.dataset.state = kind(e.target)
    }
    const hide = () => root.current.classList.remove('on')
    const show = () => seen && root.current.classList.add('on')
    const down = () => root.current.classList.add('down'), up = () => root.current.classList.remove('down')
    const loop = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2; gx += (x - gx) * 0.08; gy += (y - gy) * 0.08
      dot.current.style.transform = `translate3d(${x}px,${y}px,0)`
      ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`
      glow.current.style.transform = `translate3d(${gx}px,${gy}px,0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    addEventListener('pointermove', move, { passive: true }); addEventListener('mousedown', down); addEventListener('mouseup', up)
    document.addEventListener('mouseleave', hide); document.addEventListener('mouseenter', show)
    return () => {
      cancelAnimationFrame(raf); html.classList.remove('has-cursor')
      removeEventListener('pointermove', move); removeEventListener('mousedown', down); removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', hide); document.removeEventListener('mouseenter', show)
    }
  }, [])
  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <div ref={glow} className="c-pos"><i className="c-glow" /></div>
      <div ref={ring} className="c-pos"><i className="c-ring" /></div>
      <div ref={dot} className="c-pos"><i className="c-dot" /></div>
    </div>
  )
}
