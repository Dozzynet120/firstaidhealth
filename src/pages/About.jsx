import { useEffect, useState, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import PulseDivider from '../components/PulseDivider.jsx'
import './About.css'

// ============================================
// DATA
// Images served from public/images/
// ============================================

const TIMELINE = [
  { year: '2016', body: 'Founded as a two-person CPR training outfit visiting offices around Lagos.', image: '/images/hero1.png', fileName: 'hero1.png' },
  { year: '2019', body: 'Opened our first training centre and added emergency kit supply.', image: '/images/hero2.png', fileName: 'hero2.png' },
  { year: '2022', body: 'Launched home health checkups with a team of licensed visiting nurses.', image: '/images/hero 3.png', fileName: 'hero 3.png' },
  { year: '2026', body: 'Moved booking and payment fully online, so a class or a kit is minutes away.', image: '/images/hero4.png', fileName: 'hero4.png' },
]

const TEAM = [
  { name: 'Dr. Amaka Obi', role: 'Medical Director', bio: 'Emergency medicine physician overseeing every training curriculum we teach.', image: '/images/hero.png', fileName: 'hero.png' },
  { name: 'Tunde Bakare', role: 'Head of Training', bio: 'CPR & first aid instructor, 3,000+ people certified since 2018.', image: '/images/hero1.png', fileName: 'hero1.png' },
  { name: 'Ifeoma Chukwu', role: 'Lead Visiting Nurse', bio: 'Runs our home health checkup program and nurse scheduling.', image: '/images/hero2.png', fileName: 'hero2.png' },
]

const CREDENTIALS = [
  'Accredited first aid training provider',
  'Resuscitation Council–aligned CPR curriculum',
  'Licensed visiting nurse program',
  'ISO-compliant kit sourcing & inspection',
]

const VALUES = [
  { icon: '🤲', title: 'Hands-on', body: 'Every course is practical. You leave able to act, not just recite.' },
  { icon: '✓', title: 'Inspected', body: 'Every kit is checked before it ships. No surprises when it matters.' },
  { icon: '🏠', title: 'At your door', body: 'Nurses visit on schedule, with the same checklist a hospital uses.' },
]

// ============================================
// IMAGE PLACEHOLDER COMPONENT
// ============================================

function ImageWithPlaceholder({ src, alt, className = '', fileName = '' }) {
  const [status, setStatus] = useState('loading')

  return (
    <div className={`about-image-wrapper ${className}`}>
      {status !== 'loaded' && (
        <div className="about-image-placeholder">
          <span className="about-image-placeholder__icon">🖼️</span>
          <code className="about-image-placeholder__path">public/images/{fileName}</code>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`about-image-target ${status === 'loaded' ? 'is-visible' : ''}`}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    </div>
  )
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function About() {
  const [timelineVisible, setTimelineVisible] = useState(false)
  const [teamVisible, setTeamVisible] = useState(false)
  const timelineRef = useRef(null)
  const teamRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === timelineRef.current && entry.isIntersecting) setTimelineVisible(true)
          if (entry.target === teamRef.current && entry.isIntersecting) setTeamVisible(true)
        })
      },
      { threshold: 0.15 }
    )
    if (timelineRef.current) observer.observe(timelineRef.current)
    if (teamRef.current) observer.observe(teamRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* ============================================
          HERO
      ============================================ */}
      <section className="about-hero">
        <div className="shell about-hero__grid">
          <div className="about-hero__content">
            <span className="about-hero__eyebrow">About Firstaidhealth</span>
            <h1 className="about-hero__title">Care shouldn't be the first thing you have to figure out.</h1>
            <p className="about-hero__lede">
              We started by teaching CPR one office at a time. Today we train individuals
              and teams, stock the kits they reach for, and send nurses to homes —
              all so that when something happens, you already know what to do.
            </p>
            <NavLink to="/services" className="btn btn-primary btn-lg">
              Explore our services
            </NavLink>
          </div>
          <div className="about-hero__visual">
            <ImageWithPlaceholder src="/images/hero 3.png" alt="About hero" fileName="hero 3.png" className="about-hero__image" />
            <div className="about-hero__badge">
              <span className="about-hero__badge-num">10+</span>
              <span className="about-hero__badge-text">Years serving Lagos</span>
            </div>
          </div>
        </div>
      </section>

      <PulseDivider variant="divider" className="section-divider" />

      {/* ============================================
          VALUES
      ============================================ */}
      <section className="about-values">
        <div className="shell">
          <div className="about-values__header">
            <span className="about-values__eyebrow">What drives us</span>
            <h2 className="about-values__title">Three principles, every day.</h2>
          </div>
          <div className="about-values__grid">
            {VALUES.map((v) => (
              <div key={v.title} className="about-values__card">
                <span className="about-values__icon">{v.icon}</span>
                <h3 className="about-values__card-title">{v.title}</h3>
                <p className="about-values__card-body">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TIMELINE
      ============================================ */}
      <section className="about-timeline" ref={timelineRef}>
        <div className="shell">
          <div className="about-timeline__header">
            <span className="about-timeline__eyebrow">How we got here</span>
            <h2 className="about-timeline__title">Ten years, in order.</h2>
          </div>
          <div className="about-timeline__list">
            {TIMELINE.map((t, i) => (
              <div
                key={t.year}
                className={`about-timeline__row ${timelineVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="about-timeline__marker">
                  <span className="about-timeline__year">{t.year}</span>
                  <div className="about-timeline__dot" />
                </div>
                <div className="about-timeline__body">
                  <p>{t.body}</p>
                </div>
                <div className="about-timeline__thumb">
                  <ImageWithPlaceholder src={t.image} alt={`Year ${t.year}`} fileName={t.fileName} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PulseDivider variant="divider" className="section-divider" />

      {/* ============================================
          TEAM
      ============================================ */}
      <section className="about-team" ref={teamRef}>
        <div className="shell">
          <div className="about-team__header">
            <span className="about-team__eyebrow">The people</span>
            <h2 className="about-team__title">A small team of clinicians and instructors.</h2>
          </div>
          <div className="about-team__grid">
            {TEAM.map((m, i) => (
              <div
                key={m.name}
                className={`about-team__card ${teamVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="about-team__photo">
                  <ImageWithPlaceholder src={m.image} alt={m.name} fileName={m.fileName} />
                </div>
                <div className="about-team__info">
                  <h3 className="about-team__name">{m.name}</h3>
                  <span className="about-team__role">{m.role}</span>
                  <p className="about-team__bio">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CREDENTIALS
      ============================================ */}
      <section className="about-credentials">
        <div className="shell about-credentials__inner">
          <div className="about-credentials__content">
            <span className="about-credentials__eyebrow">Accreditation</span>
            <h2 className="about-credentials__title">What backs every certificate we issue.</h2>
            <p className="about-credentials__body">
              Our programs are reviewed annually and aligned with international standards.
              When you train with us, your certificate is recognised where it matters.
            </p>
          </div>
          <ul className="about-credentials__list">
            {CREDENTIALS.map((c) => (
              <li key={c}>
                <span className="about-credentials__check">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================
          CTA
      ============================================ */}
      <section className="about-cta">
        <div className="shell about-cta__inner">
          <div className="about-cta__content">
            <h2 className="about-cta__title">Ready to learn with us?</h2>
            <p className="about-cta__body">Book a class, order a kit, or schedule a home visit — all in one place.</p>
          </div>
          <NavLink to="/payment" className="btn btn-primary btn-lg">
            Get started
          </NavLink>
        </div>
      </section>
    </>
  )
}
