import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Page, Hero, Head, Tilt, Reveal } from '../components/UI'
import { mission, values, timeline, why, process } from '../data'

export default function About() {
  const [i, setI] = useState(4)
  return (
    <Page>
      <Hero eyebrow="About Us" title="Where Operations Meet Recruitment" text="Opercruit Global combines talent, business operations and digital technology to help organisations work smarter and connect with opportunities worldwide." />
      <section className="sec wrap sec-depth">
        <Head eyebrow="Our story" title="A global outlook with a human purpose" text="Opercruit combines operations and recruitment in one brand. Our aim is to connect ambitious international organisations with talented professionals, including graduates from underserved communities in Pakistan who deserve access to meaningful careers. Alongside recruitment and business support, we are developing technology and digital services for modern teams." />
      </section>
      <section className="sec wrap sec-depth"><div className="grid g2">
        {mission.map(([I, t, d]) => <Reveal key={t}><Tilt><I className="ico pop" /><h3 className="pop2">{t}</h3><p>{d}</p></Tilt></Reveal>)}
      </div></section>
      <section className="sec wrap sec-depth"><Head eyebrow="Our Values" title="What guides us" />
        <div className="grid g3">{values.map(([I, t, d], k) => <Reveal key={t} delay={(k % 3) * 0.08}><Tilt><I className="ico pop" /><h3 className="pop2">{t}</h3><p>{d}</p></Tilt></Reveal>)}</div></section>
      <section className="sec wrap sec-depth"><Head eyebrow="Our Approach" title="A simple, transparent way of working" />
        <div className="grid g5">{process.map(([t, d], k) => <Reveal key={t} delay={k * 0.07}><div className="step"><b>0{k + 1}</b><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></section>
      <section className="sec wrap sec-depth"><Head eyebrow="Why Opercruit" title="Reasons clients partner with us" />
        <div className="grid g4">{why.map(([I, t, d]) => <Reveal key={t}><Tilt><I className="ico pop" /><h3 className="pop2">{t}</h3><p>{d}</p></Tilt></Reveal>)}</div></section>
      <section className="sec wrap sec-depth"><Head eyebrow="Timeline" title="Where we are heading" text="Our forward-looking service development roadmap." />
        <div className="tl" role="tablist">{timeline.map(([y], k) => <button key={y} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{y}</button>)}</div>
        <AnimatePresence mode="wait"><motion.div key={i} className="card tl-card" initial={{ opacity: 0, rotateX: -15, y: 20 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0, y: -10 }}><h3>{timeline[i][1]}</h3><p>{timeline[i][2]}</p></motion.div></AnimatePresence>
      </section>
    </Page>
  )
}
