import { Page, Hero, Head, Tilt, Reveal, Btn } from '../components/UI'
import { RpoVisual, BpoVisual } from '../components/Visuals3D'
import { rpo, bpo } from '../data'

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
export const Rpo = () => <Service tag="RPO Services" title="Recruitment, engineered for scale." text="A connected hiring environment: sourcing, screening and management working as one pipeline." items={rpo} art={<RpoVisual />} label="Candidate network" steps={['Understand the role and hiring plan', 'Source across a connected talent network', 'Screen and shortlist qualified candidates', 'Coordinate interviews and offers', 'Report, refine and scale']} />
export const Bpo = () => <Service tag="BPO Services" title="Operations, running like clockwork." text="A technology-driven operational environment with clear workflows, service levels and live visibility." items={bpo} art={<BpoVisual />} label="Operations dashboard" steps={['Map and document your processes', 'Set service levels and KPIs', 'Transition work with managed onboarding', 'Operate with live dashboards', 'Improve continuously']} />
