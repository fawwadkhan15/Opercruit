import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, Check, Send } from 'lucide-react'
import { Page, Hero, Btn } from '../components/UI'
import { CONTACT_EMAIL, FORM_ENDPOINT } from '../data'

const EMPTY = { name: '', email: '', company: '', service: '', message: '' }
const validate = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid business email.'
  if (!v.company.trim()) e.company = 'Please enter your company name.'
  if (!v.service) e.service = 'Choose a service.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

export default function Contact() {
  const [v, setV] = useState(EMPTY), [err, setErr] = useState({}), [state, setState] = useState('idle')
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }) }
  const submit = async (e) => {
    e.preventDefault()
    const er = validate(v); setErr(er)
    if (Object.keys(er).length) return
    if (!FORM_ENDPOINT) return setState('ready')
    setState('sending')
    try { const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) }); setState(r.ok ? 'sent' : 'fail') } catch { setState('fail') }
  }
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Enquiry: ${v.service} — ${v.company}`)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}\n${v.email}\n${v.company}`)}`
  const field = (k, label, props = {}) => (
    <label className="field">{label}
      <input value={v[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={`${k}-e`} {...props} />
      {err[k] && <span id={`${k}-e`} className="err" role="alert"><AlertCircle size={14} /> {err[k]}</span>}
    </label>
  )
  return (
    <Page>
      <Hero eyebrow="Contact Us" title="Let's Talk Business" text="Tell us about your recruitment, offshore operations or technology requirements so we can explore a suitable approach." />
      <section className="sec wrap">
        <div className="card form">
          <AnimatePresence mode="wait">
            {state === 'sent' || state === 'ready' ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="done">
                <Check size={40} className="ico" />
                {state === 'sent' ? <><h3>Message sent</h3><p>Thanks — our team will get back to you.</p></> : <>
                  <h3>Details validated</h3>
                  <p>No form backend is configured yet, so nothing has been sent. You can send it from your own email app instead.</p>
                  <div className="row"><a className="btn primary" href={mailto}><span>Open in email app</span></a><Btn variant="ghost" onClick={() => { setV(EMPTY); setState('idle') }}>Edit</Btn></div></>}
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }}>
                <div className="grid g2">{field('name', 'Full Name', { autoComplete: 'name' })}{field('email', 'Business Email', { type: 'email', autoComplete: 'email' })}</div>
                <div className="grid g2">{field('company', 'Company Name', { autoComplete: 'organization' })}
                  <label className="field">Service Required
                    <select value={v.service} onChange={set('service')} aria-invalid={!!err.service}>
                      <option value="">Select…</option><option>Recruitment Process Outsourcing</option><option>Recruitment Research & Resourcing</option><option>180° / 360° Recruitment Support</option><option>Dedicated Offshore Workforce</option><option>Business Process Outsourcing</option><option>Business Development</option><option>Web Development</option><option>Mobile & Web App Development</option><option>Custom Software & Integrations</option><option>AI & Workflow Automation</option><option>IT Consulting</option><option>Other / Multiple Services</option>
                    </select>{err.service && <span className="err" role="alert"><AlertCircle size={14} /> {err.service}</span>}</label></div>
                <label className="field">Message<textarea rows="5" value={v.message} onChange={set('message')} aria-invalid={!!err.message} />{err.message && <span className="err" role="alert"><AlertCircle size={14} /> {err.message}</span>}</label>
                {state === 'fail' && <p className="err" role="alert">Sending failed. Please try again or email us directly.</p>}
                <motion.button className="btn primary" type="submit" whileTap={{ scale: 0.94 }} disabled={state === 'sending'}><span>{state === 'sending' ? 'Sending…' : <>Submit <Send size={16} /></>}</span></motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </Page>
  )
}
