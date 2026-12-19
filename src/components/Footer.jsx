import { Link } from 'react-router-dom'
import { Logo, Btn, Reveal } from './UI'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Reveal className="foot-cta"><h2>Ready to build stronger teams and smarter operations?</h2><Btn to="/contact">Let's Talk Business</Btn></Reveal>
        <div className="foot-grid">
          <div><Logo /><p>Recruitment Process Outsourcing and Business Process Outsourcing for ambitious organizations.</p></div>
          <div><h4>Company</h4><Link to="/about">About Us</Link><Link to="/industries">Industries</Link><Link to="/contact">Contact Us</Link></div>
          <div><h4>Services</h4><Link to="/rpo">RPO Services</Link><Link to="/bpo">BPO Services</Link></div>
        </div>
        <div className="foot-word" aria-hidden="true">OPERCRUIT</div>
        <p className="small">© {new Date().getFullYear()} Opercruit. All rights reserved.</p>
      </div>
    </footer>
  )
}
