import { Link } from 'react-router-dom'
import { Logo, Btn, Reveal } from './UI'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Reveal className="foot-cta"><h2>Ready to combine global talent, smarter operations and digital solutions?</h2><Btn to="/contact">Let's Talk Business</Btn></Reveal>
        <div className="foot-grid">
          <div><Logo /><p>Global talent, recruitment outsourcing, business operations and digital technology. Recruit. Optimise. Scale.</p></div>
          <div><h4>Company</h4><Link to="/about">About Us</Link><Link to="/industries">Industries</Link><Link to="/contact">Contact Us</Link><Link to="/privacy">Privacy Policy</Link><Link to="/cookies">Cookies</Link><Link to="/terms">Website Terms</Link></div>
          <div><h4>Services</h4><Link to="/rpo">RPO Services</Link><Link to="/bpo">BPO Services</Link><Link to="/technology">Technology & Digital</Link></div>
        </div>
        <div className="foot-word" aria-hidden="true">OPERCRUIT</div>
        <p className="small">© {new Date().getFullYear()} Opercruit Global. All rights reserved.</p>
      </div>
    </footer>
  )
}
