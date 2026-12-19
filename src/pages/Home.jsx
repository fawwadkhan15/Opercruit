import { Link } from 'react-router-dom'
import { ArrowRight, Quote } from 'lucide-react'
import { Page, Btn, Tilt, Reveal, Head, Words, Counter } from '../components/UI'
import { RpoVisual, BpoVisual } from '../components/Visuals3D'
import { why, industries, process, stats, testimonials } from '../data'

export default function Home() {
  return (
    <Page>
      <header className="hero">
        <div className="wrap hero-in">
          <span className="eyebrow">RPO · BPO · Global</span>
          <Words text="Connecting Global Talent. Powering Business Growth." />
          <p className="lead">Your strategic partner in Recruitment Process Outsourcing and Business Process Outsourcing. We help organizations build stronger teams and smarter operations.</p>
          <div className="row">
            <Btn onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>Explore Our Services</Btn>
            <Btn to="/contact" variant="ghost">Let's Talk Business</Btn>
          </div>
        </div>
      </header>

      <section id="services" className="sec wrap sec-depth">
        <Head eyebrow="What we do" title="Two engines. One growth partner." text="Hover to explore each service environment." />
        <div className="grid g2">
          {[['RPO', 'Recruitment Process Outsourcing', 'Sourcing, screening and managing hiring end to end.', '/rpo', <RpoVisual />], ['BPO', 'Business Process Outsourcing', 'Operations, support and back-office run with discipline.', '/bpo', <BpoVisual />]].map(([tag, t, d, to, art]) => (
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
        <Head eyebrow="Why Choose Opercruit" title="Built for reliability at scale" />
        <div className="grid g4">
          {why.map(([I, t, d], i) => <Reveal key={t} delay={i * 0.08}><Tilt><I className="ico pop" /><h3 className="pop2">{t}</h3><p>{d}</p></Tilt></Reveal>)}
        </div>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Industries we serve" title="Specialist teams across sectors" />
        <div className="chips">{industries.map(([id, I, n]) => <Link key={id} to={`/industries#${id}`} className="chip big"><I size={16} /> {n}</Link>)}</div>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Our operational process" title="From first call to continuous improvement" />
        <div className="draw line" />
        <div className="grid g5">
          {process.map(([t, d], i) => <Reveal key={t} delay={i * 0.08}><div className="step"><b>0{i + 1}</b><h3>{t}</h3><p>{d}</p></div></Reveal>)}
        </div>
      </section>

      <section className="sec wrap sec-depth">
        <div className="grid g4">{stats.map(([n, s, l]) => <div className="stat" key={l}><strong><Counter to={n} suffix={s} /></strong><span>{l}</span></div>)}</div>
        <p className="small center">*Sample figures for design purposes — replace with verified company data before launch.</p>
      </section>

      <section className="sec wrap sec-depth">
        <Head eyebrow="Testimonials" title="What clients say" text="Sample content — replace with real, approved testimonials." />
        <div className="grid g3">
          {testimonials.map(([q, n, r], i) => <Reveal key={n} delay={i * 0.1}><Tilt><span className="chip">Sample</span><Quote className="ico pop" /><p className="pop2">“{q}”</p><b>{n}</b><small>{r}</small></Tilt></Reveal>)}
        </div>
      </section>

      <section className="sec wrap sec-depth cta">
        <h2>Let's build what's next.</h2><p>Tell us about your hiring or operations challenge.</p>
        <Btn to="/contact">Let's Talk Business</Btn>
      </section>
    </Page>
  )
}
