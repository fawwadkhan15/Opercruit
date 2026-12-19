import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useInView, animate, useReducedMotion } from 'framer-motion'
import { useSectionDepth } from '../lib/motion'

const MLink = motion.create(Link)

// Official Opercruit Global logo (public/logo.png, transparent). Dark lettering sits on a light plate for legibility on navy.
export function Logo({ size = 40 }) {
  return <span className="logo-plate"><img src="/logo.png" alt="Opercruit Global" height={size} style={{ height: size, width: 'auto' }} draggable="false" /></span>
}

export function Page({ children }) {
  useSectionDepth()
  return <div className="page">{children}</div>
}

export function Btn({ to, children, variant = 'primary', ...rest }) {
  const ref = useRef()
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 15 }), sy = useSpring(y, { stiffness: 250, damping: 15 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.3)
  }
  const props = { ref, className: `btn ${variant}`, onMouseMove: move, onMouseLeave: () => { x.set(0); y.set(0) }, style: { x: sx, y: sy }, whileTap: { scale: 0.93 }, ...rest }
  return to ? <MLink to={to} {...props}><span>{children}</span></MLink> : <motion.button type="button" {...props}><span>{children}</span></motion.button>
}

export function Tilt({ children, className = '', max = 10 }) {
  const ref = useRef()
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 200, damping: 18 }), sy = useSpring(ry, { stiffness: 200, damping: 18 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * max * 2); rx.set(-py * max * 2)
    ref.current.style.setProperty('--mx', `${(px + 0.5) * 100}%`); ref.current.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }
  return (
    <motion.div ref={ref} className={`card tilt ${className}`} style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }}
      onMouseMove={move} onMouseLeave={() => { rx.set(0); ry.set(0) }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.99 }}>
      {children}
    </motion.div>
  )
}

export function Reveal({ children, delay = 0, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 40, rotateX: -12, transformPerspective: 900 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  )
}

export function Words({ text, as: Tag = 'h1', className = '', inView = false }) {
  const reduced = useReducedMotion()
  // Watch the heading itself: the words start clipped by their mask, so observing them never fires.
  const ref = useRef()
  const seen = useInView(ref, { once: true, margin: '-40px' })
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="word-mask" key={i} aria-hidden="true">
          <motion.span initial={reduced ? false : { y: '110%', rotateX: -60 }} animate={!inView || seen ? { y: 0, rotateX: 0 } : undefined} transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v).toLocaleString() + suffix } })
    return () => c.stop()
  }, [inView, to, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export function Head({ eyebrow, title, text }) {
  return (
    <Reveal className="head">
      <span className="eyebrow">{eyebrow}</span>
      <Words as="h2" text={title} inView className="glow-text" />
      {text && <p>{text}</p>}
    </Reveal>
  )
}

export function Hero({ eyebrow, title, text, children }) {
  return (
    <header className="hero mini">
      <div className="wrap hero-in">
        <span className="eyebrow">{eyebrow}</span>
        <Words text={title} />
        <p className="lead">{text}</p>
        {children}
      </div>
    </header>
  )
}
