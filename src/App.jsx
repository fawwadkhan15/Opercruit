import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Backdrop from './components/Backdrop'
import { prefersReduced, useLowPower, ScrollTrigger } from './lib/motion'

const Scene = lazy(() => import('./components/Scene'))
const Intro = lazy(() => import('./components/Intro'))
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Industries = lazy(() => import('./pages/Industries'))
const Contact = lazy(() => import('./pages/Contact'))
const Rpo = lazy(() => import('./pages/Services').then((m) => ({ default: m.Rpo })))
const Bpo = lazy(() => import('./pages/Services').then((m) => ({ default: m.Bpo })))
const Technology = lazy(() => import('./pages/Services').then((m) => ({ default: m.Technology })))
const Privacy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Privacy })))
const Cookies = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Cookies })))
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })))

// If WebGL is unavailable the site still works with a CSS background.
class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

const Loader = () => <div className="loader" role="status" aria-label="Loading"><span className="logo-plate"><img src="/logo.png" alt="Opercruit Global" height="40" style={{ height: 40, width: 'auto' }} /></span></div>

export default function App() {
  const loc = useLocation()
  const lite = useLowPower()
  const reduced = prefersReduced()
  const [intro, setIntro] = useState(() => !reduced && !sessionStorage.getItem('opercruit-intro'))

  const [wipe, setWipe] = useState(0), started = useRef(false)
  useEffect(() => { if (started.current && !reduced) setWipe((n) => n + 1); started.current = true }, [loc.pathname])
  useEffect(() => {
    if (loc.hash) { const t = setTimeout(() => document.querySelector(loc.hash)?.scrollIntoView({ behavior: 'smooth' }), 800); return () => clearTimeout(t) }
    window.scrollTo(0, 0)
  }, [loc.pathname, loc.hash])

  return (
    <>
      <Boundary><Suspense fallback={null}><Scene home={loc.pathname === '/'} lite={lite} reduced={reduced} paused={intro} /></Suspense></Boundary>
      <Backdrop />
      {intro && <Boundary><Suspense fallback={null}><Intro lite={lite} onDone={() => setIntro(false)} /></Suspense></Boundary>}
      <Cursor />
      {wipe > 0 && <motion.div key={wipe} className="wipe" aria-hidden="true" initial={{ y: '100%' }} animate={{ y: ['100%', '0%', '-100%'] }} transition={{ duration: 0.95, times: [0, 0.45, 1], ease: 'easeInOut' }} />}
      <Nav />
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} className="route" initial={{ opacity: 0, y: 30, rotateX: 4 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -20, scale: 0.98 }} transition={{ duration: 0.45 }} onAnimationComplete={() => ScrollTrigger.refresh()}>
          <Suspense fallback={<Loader />}>
            <Routes location={loc}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/rpo" element={<Rpo />} />
              <Route path="/bpo" element={<Bpo />} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  )
}
