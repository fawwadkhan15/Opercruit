import { Page, Hero, Tilt, Reveal, Btn } from '../components/UI'
import { industries } from '../data'

export default function Industries() {
  return (
    <Page>
      <Hero eyebrow="Industries" title="Expertise across every sector we serve." text="Each industry has its own talent landscape and operational demands. Explore how we adapt." />
      <section className="sec wrap sec-depth"><div className="grid g3">
        {industries.map(([id, I, n, d], k) => (
          <Reveal key={id} delay={(k % 3) * 0.08}>
            <Tilt className="ind"><div id={id} className="anchor" />
              <div className={`halo h${k} pop`}><I size={34} /></div>
              <h3 className="pop2">{n}</h3><p>{d}</p>
            </Tilt>
          </Reveal>
        ))}
      </div></section>
      <section className="sec wrap sec-depth cta"><h2>Don't see your industry?</h2><Btn to="/contact">Tell us about it</Btn></section>
    </Page>
  )
}
