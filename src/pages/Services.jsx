import { useEffect, useState, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import PulseDivider from '../components/PulseDivider.jsx'
import './Services.css'

// ============================================
// DATA
// ============================================

export const SERVICES = [
  {
    id: 'first-aid-training',
    title: 'Basic First Aid Training',
    duration: '1 day · in person',
    price: 25000,
    body: 'Wound care, burns, choking and fainting — the everyday emergencies you are most likely to meet.',
    icon: '🩹',
    features: ['Hands-on practice', 'Certificate included', 'Small groups'],
  },
  {
    id: 'cpr-aed',
    title: 'CPR & AED Certification',
    duration: '1 day · in person',
    price: 35000,
    body: 'Hands-on resuscitation practice on manikins, plus a full walkthrough of using an AED.',
    icon: '❤️',
    features: ['Manikin practice', 'AED walkthrough', '2-year validity'],
  },
  {
    id: 'emergency-kit',
    title: 'Emergency Response Kit',
    duration: 'Delivered in <90 min',
    price: 18000,
    body: 'A stocked, inspected kit for home, car or office — restocking service available after use.',
    icon: '🎒',
    features: ['Inspected & sealed', 'Restocking service', '90-min delivery'],
  },
  {
    id: 'corporate-program',
    title: 'Corporate Health & Safety',
    duration: 'Custom · onsite',
    price: 150000,
    body: 'Team-wide first aid and CPR training delivered at your workplace, with a compliance report.',
    icon: '🏢',
    features: ['Onsite delivery', 'Compliance report', 'Team certification'],
  },
  {
    id: 'home-checkup',
    title: 'Home Health Checkup',
    duration: '45 min · at your address',
    price: 20000,
    body: 'A licensed nurse visits to check vitals and run a basic screening, with same-week booking.',
    icon: '🏠',
    features: ['Licensed nurse', 'Vitals check', 'Same-week booking'],
  },
]

const formatNaira = (n) => `₦${n.toLocaleString('en-NG')}`

// ============================================
// MAIN COMPONENT
// ============================================

export default function Services() {
  const [visibleCards, setVisibleCards] = useState(false)
  const gridRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisibleCards(true) },
      { threshold: 0.1 }
    )
    if (gridRef.current) observer.observe(gridRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* ============================================
          HERO
      ============================================ */}
      <section className="services-hero">
        <div className="shell services-hero__inner">
          <div className="services-hero__content">
            <span className="services-hero__eyebrow">Our Services</span>
            <h1 className="services-hero__title">
              Training, kits and care —<br />
              <span className="services-hero__title-accent">priced plainly, booked online.</span>
            </h1>
            <p className="services-hero__lede">
              Pick a service below to see what's included, then book and pay in one step.
              Every price is what you pay — no hidden fees added at checkout.
            </p>
          </div>
          <div className="services-hero__visual">
            <div className="services-hero__stat">
              <span className="services-hero__stat-num">5</span>
              <span className="services-hero__stat-label">Services available</span>
            </div>
            <div className="services-hero__stat">
              <span className="services-hero__stat-num"></span>
              <span className="services-hero__stat-label">Avg. delivery</span>
            </div>
            <div className="services-hero__stat">
              <span className="services-hero__stat-num">4.9★</span>
              <span className="services-hero__stat-label">Average rating</span>
            </div>
          </div>
        </div>
      </section>

      <PulseDivider variant="divider" className="section-divider" />

      {/* ============================================
          SERVICES GRID
      ============================================ */}
      <section className="services-list">
        <div className="shell">
          <div className="services-list__grid" ref={gridRef}>
            {SERVICES.map((s, i) => (
              <article
                key={s.id}
                className={`service-card ${visibleCards ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="service-card__header">
                  <span className="service-card__icon">{s.icon}</span>
                  <span className="service-card__duration">{s.duration}</span>
                </div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__body">{s.body}</p>
                <ul className="service-card__features">
                  {s.features.map((f) => (
                    <li key={f}>
                      <span className="service-card__check">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="service-card__footer">
                  <span className="service-card__price">{formatNaira(s.price)}</span>
                  <NavLink to={`/payment?service=${s.id}`} className="btn btn-primary">
                    Book now
                  </NavLink>
                </div>
              </article>
            ))}

            {/* Custom inquiry card */}
            <article className={`service-card service-card--custom ${visibleCards ? 'is-visible' : ''}`} style={{ transitionDelay: `${SERVICES.length * 100}ms` }}>
              <div className="service-card__header">
                <span className="service-card__icon">💬</span>
                <span className="service-card__duration">Custom plan</span>
              </div>
              <h3 className="service-card__title">Not sure what you need?</h3>
              <p className="service-card__body">
                Tell us the situation — a household, a team, a single event — and we'll recommend a plan that fits your needs and budget.
              </p>
              <ul className="service-card__features">
                <li><span className="service-card__check">✓</span>Free consultation</li>
                <li><span className="service-card__check">✓</span>Tailored quote</li>
                <li><span className="service-card__check">✓</span>Flexible scheduling</li>
              </ul>
              <div className="service-card__footer">
                <span className="service-card__price service-card__price--custom">Custom</span>
                <NavLink to="/contact" className="btn btn-outline">
                  Talk to us
                </NavLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============================================
          TRUST STRIP
      ============================================ */}
      <section className="services-trust">
        <div className="shell services-trust__inner">
          <div className="services-trust__item">
            <span className="services-trust__icon">🛡️</span>
            <span className="services-trust__text">Certified instructors</span>
          </div>
          <div className="services-trust__item">
            <span className="services-trust__icon">📜</span>
            <span className="services-trust__text">Recognised certificates</span>
          </div>
          <div className="services-trust__item">
            <span className="services-trust__icon">🔒</span>
            <span className="services-trust__text">Secure online payment</span>
          </div>
          <div className="services-trust__item">
            <span className="services-trust__icon">↩️</span>
            <span className="services-trust__text">Free rescheduling</span>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA
      ============================================ */}
      <section className="services-cta">
        <div className="shell services-cta__inner">
          <div className="services-cta__content">
            <h2 className="services-cta__title">Ready to book?</h2>
            <p className="services-cta__body">Your seat or slot is confirmed the moment payment clears. No waiting, no paperwork.</p>
          </div>
          <NavLink to="/payment" className="btn btn-primary btn-lg">
            Book a service
          </NavLink>
        </div>
      </section>
    </>
  )
}
