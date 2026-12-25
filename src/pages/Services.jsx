import { Page, Hero, Head, Tilt, Reveal, Btn } from '../components/UI'
import { RpoVisual, BpoVisual } from '../components/Visuals3D'
import { rpo, bpo, technology } from '../data'

function Service({ tag, title, text, items, art, steps, label }) {
  return (
    <Page>
      <Hero eyebrow={tag} title={title} text={text}><div className="row"><Btn to="/contact">Let's Talk Business</Btn></div></Hero>
      <section className="sec wrap sec-depth split">
        <Reveal><div className="card env big-env">{art}</div></Reveal>
        <div><Head eyebrow={label} title="How it flows" />
          <ol className="flow">{steps.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol></div>
      </section>
      <section className="sec wrap sec-depth">
        <Head eyebrow="Capabilities" title={`${tag} services`} />
        <div className="grid g4">
          {items.map(([I, t, d], i) => <Reveal key={t} delay={(i % 4) * 0.07}><Tilt><I className="ico pop" /><h3 className="pop2">{t}</h3><p>{d}</p></Tilt></Reveal>)}
        </div>
      </section>
      <section className="sec wrap sec-depth cta"><h2>Talk to our {tag} team</h2><Btn to="/contact">Get in touch</Btn></section>
    </Page>
  )
}
export const Rpo = () => <Service tag="RPO Services" title="Recruitment support without borders." text="Flexible, cross-industry recruitment solutions for staffing firms and employers, from research and candidate sourcing to recruitment operations." items={rpo} art={<RpoVisual />} label="Candidate network" steps={['Understand the role and hiring plan', 'Source across a connected talent network', 'Screen and shortlist qualified candidates', 'Coordinate interviews and offers', 'Report, refine and scale']} />
export const Bpo = () => <Service tag="BPO Services" title="Business support built to adapt." text="Dedicated offshore capacity and practical process support for administrative, commercial and back-office operations." items={bpo} art={<BpoVisual />} label="Operations dashboard" steps={['Map and document your processes', 'Set service levels and KPIs', 'Transition work with managed onboarding', 'Operate with live dashboards', 'Improve continuously']} />

// Uses the existing Service component and existing 3D art; no animation implementation changes.
export const Technology = () => <Service tag="Technology Solutions" title="Digital solutions for modern business." text="Websites, web and mobile applications, custom software, integrations and practical AI-powered automation — scoped around the needs of your business." items={technology} art={<BpoVisual />} label="Digital delivery" steps={['Discover the business challenge', 'Define scope and technical requirements', 'Design and develop the solution', 'Test, review and prepare for deployment', 'Maintain, support and improve as agreed']} />
