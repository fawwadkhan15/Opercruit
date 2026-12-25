import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Logo } from './UI'
import { industries } from '../data'

const links = [['/', 'Home'], ['/about', 'About Us'], ['/rpo', 'RPO Services'], ['/bpo', 'BPO Services'], ['/technology', 'Technology'], ['/industries', 'Industries'], ['/contact', 'Contact Us']]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => { setOpen(false); setDd(false) }, [pathname])

  return (
    <nav className={`nav ${solid ? 'solid' : ''}`} aria-label="Main">
      <div className="wrap nav-in">
        <Link to="/" aria-label="Opercruit home"><Logo size={38} /></Link>
        <ul className="nav-links">
          {links.map(([to, label]) => (
            <li key={to} onMouseEnter={() => to === '/industries' && setDd(true)} onMouseLeave={() => setDd(false)}>
              <NavLink to={to} end={to === '/'} className="nav-link">
                {({ isActive }) => (<>{label}{to === '/industries' && <ChevronDown size={14} />}{isActive && <motion.span layoutId="indicator" className="indicator" />}</>)}
              </NavLink>
              {to === '/industries' && (
                <AnimatePresence>
                  {dd && (
                    <motion.div className="dropdown" initial={{ opacity: 0, y: 10, rotateX: -15 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}>
                      {industries.map(([id, , name]) => <Link key={id} to={`/industries#${id}`}>{name}</Link>)}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </li>
          ))}
        </ul>
        <button className="burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {links.map(([to, label], i) => (
              <motion.div key={to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <NavLink to={to} end={to === '/'}>{label}</NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
