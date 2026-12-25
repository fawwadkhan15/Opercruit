import { Link } from 'react-router-dom'
import { ArrowRight, Quote } from 'lucide-react'
import { Page, Btn, Tilt, Reveal, Head, Words, Counter } from '../components/UI'
import { RpoVisual, BpoVisual } from '../components/Visuals3D'
import { why, industries, process, stats, testimonials, technology } from '../data'

export default function Home() {
  return (
    <Page>
      <header className="hero">
        <div className="wrap hero-in">
          <span className="eyebrow">GLOBAL TALENT · BUSINESS OPERATIONS · TECHNOLOGY</span>
          <Words text="Global Talent. Intelligent Technology. Shared Growth." />
          <p className="lead">Opercruit Global brings together cross-industry recruitment outsourcing, offshore business support, software development and intelligent automation to help organisations grow.</p>
          <div className="row">
            <Btn onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>Explore Our Services</Btn>
            <Btn to="/contact" variant="ghost">Let's Talk Business</Btn>
          </div>
        </div>
      </header>

      <section id="services" className="sec wrap sec-depth">
        <Head eyebrow="What we do" title="Talent and operations, working together." text="Explore our recruitment and operational delivery capabilities." />
        <div className="grid g2">
          {[['RPO', 'Recruitment Process Outsourcing', 'Cross-industry recruiting, research, screening and full-cycle support.', '/rpo', <RpoVisual />], ['BPO', 'Business Process Outsourcing', 'Reliable business administration, data and offshore support.', '/bpo', <BpoVisual />]].map(([tag, t, d, to, art]) => (
            <Reveal key={tag}>
              <Tilt className="svc">
                <div className="env pop">{art}</div>
                <span className="chip pop2">{tag}</span>
                <h3 className="pop2">{t}</h3><p>{d}</p>
                <Link className="more pop2" to={to}>Explore {tag} <ArrowRight size={16} /></Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Technology & Digital Solutions" title="Build, connect and automate" text="From responsive websites to custom applications and integrated workflows, our technology offering is designed around business outcomes." />
        <div className="grid g3">
          {technology.map(([I, t, d], i) => <Reveal key={t} delay={(i % 3) * 0.08}><Tilt><I className="ico pop" /><h3 className="pop2">{t}</h3><p>{d}</p></Tilt></Reveal>)}
        </div>
        <div className="row"><Btn to="/technology" variant="ghost">Explore Technology Solutions</Btn></div>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Why Choose Opercruit" title="Built around people, process and performance" />
        <div className="grid g4">
          {why.map(([I, t, d], i) => <Reveal key={t} delay={i * 0.08}><Tilt><I className="ico pop" /><h3 className="pop2">{t}</h3><p>{d}</p></Tilt></Reveal>)}
        </div>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Industries we serve" title="Recruitment support across industries" />
        <div className="chips">{industries.map(([id, I, n]) => <Link key={id} to={`/industries#${id}`} className="chip big"><I size={16} /> {n}</Link>)}</div>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Our operational process" title="A clear path from discovery to delivery" />
        <div className="draw line" />
        <div className="grid g5">
          {process.map(([t, d], i) => <Reveal key={t} delay={i * 0.08}><div className="step"><b>0{i + 1}</b><h3>{t}</h3><p>{d}</p></div></Reveal>)}
        </div>
      </section>

      <section className="sec wrap sec-depth">
        <div className="grid g4">{stats.map(([n, s, l]) => <div className="stat" key={l}><strong><Counter to={n} suffix={s} /></strong><span>{l}</span></div>)}</div>
        <p className="small center">Service and industry counts describe our website offering, not historical company performance.</p>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Our principles" title="What drives our approach" text="The values behind our people, processes and technology." />
        <div className="grid g3">
          {testimonials.map(([q, n, r], i) => <Reveal key={n} delay={i * 0.1}><Tilt><span className="chip">Our commitment</span><Quote className="ico pop" /><p className="pop2">“{q}”</p><b>{n}</b><small>{r}</small></Tilt></Reveal>)}
        </div>
      </section>

      <section className="sec wrap sec-depth cta">
        <h2>Let's build what's next.</h2><p>Explore recruitment, offshore operations and digital solutions tailored to your needs.</p>
        <Btn to="/contact">Let's Talk Business</Btn>
      </section>
    </Page>
  )
}
