import { useState } from 'react'
import './Contact.css'

const FAQS = [
  { q: 'How fast is emergency kit delivery?', a: 'Under 90 minutes within Lagos mainland and island for orders placed before 9pm.' },
  { q: 'Do I get a certificate after training?', a: 'Yes — a physical and digital certificate is issued within 3 working days of your course.' },
  { q: 'Can I reschedule a booked class?', a: 'You can move your booking once, free of charge, up to 24 hours before the class starts.' },
  { q: 'Do you train teams on-site?', a: 'Yes, our Corporate Health & Safety Program is delivered at your workplace — see Services.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const updateField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  function handleSubmit(e) {
    e.preventDefault()
    // Wire this up to your backend / mail provider — see server/index.js for a starting point.
    setSent(true)
  }

  return (
    <>
      <section className="section contact-hero">
        <div className="shell">
          <p className="eyebrow">Contact</p>
          <h1>Questions before you book? Ask us.</h1>
          <p className="contact-hero__lede">
            For emergencies, call the hotline below — do not wait on a web form.
            For everything else, send a message and we'll reply within one business day.
          </p>
        </div>
      </section>

      <section className="section contact-grid">
        <div className="shell contact-grid__inner">
          <div className="contact-info">
            <div className="card contact-info__card contact-info__card--urgent">
              <p className="tag">Emergency line</p>
              <a href="tel:+2348000000000" className="contact-info__phone">0800 000 0000</a>
              <p>Staffed 24/7. If someone is in immediate danger, call this first.</p>
            </div>
            <div className="card contact-info__card">
              <p className="tag">General enquiries</p>
              <p><a href="mailto:care@firstaidhealth.example">care@firstaidhealth.example</a></p>
              <p>12 Marina Road, Lagos, Nigeria</p>
              <p>Mon–Sat, 8am–7pm</p>
            </div>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit}>
            {sent ? (
              <div className="contact-form__sent">
                <span className="tag">Sent</span>
                <h3>Message received.</h3>
                <p>We'll get back to you at {form.email} within one business day.</p>
              </div>
            ) : (
              <>
                <label className="field">
                  <span>Name</span>
                  <input type="text" required value={form.name} onChange={updateField('name')} />
                </label>
                <label className="field">
                  <span>Email</span>
                  <input type="email" required value={form.email} onChange={updateField('email')} />
                </label>
                <label className="field">
                  <span>Message</span>
                  <textarea rows="5" required value={form.message} onChange={updateField('message')} />
                </label>
                <button type="submit" className="btn btn-primary">Send message</button>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="section faq">
        <div className="shell">
          <p className="eyebrow">FAQ</p>
          <h2>Common questions.</h2>
          <div className="faq__list">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`faq__item ${openFaq === i ? 'is-open' : ''}`}>
                <button
                  className="faq__question"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  aria-expanded={openFaq === i}
                >
                  {f.q}
                  <span aria-hidden="true">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="faq__answer">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
