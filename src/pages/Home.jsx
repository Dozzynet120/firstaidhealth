import { useEffect, useState, useCallback, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import PulseDivider from '../components/PulseDivider.jsx'
import './Home.css'

// ============================================
// DATA
// Images served from public/images/
// ============================================

const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'First aid & home health',
    title: 'Trained hands are the best first response.',
    body: "Firstaidhealth trains people and teams, stocks the kits they'll reach for, and sends a nurse to your door — all bookable online, in one place.",
    image: '/images/hero1.png',
    imageAlt: 'First aid training session',
    fileName: 'hero1.png',
  },
  {
    id: 2,
    eyebrow: 'CPR & AED certification',
    title: 'Know what to do when every second counts.',
    body: 'Build the confidence to respond to cardiac emergencies with practical CPR and AED training designed for real-world situations.',
    image: '/images/hero2.png',
    imageAlt: 'CPR and AED training',
    fileName: 'hero2.png',
  },
  {
    id: 3,
    eyebrow: 'Emergency kits',
    title: 'Be ready before an emergency happens.',
    body: 'Get properly stocked first aid kits for your home, car, school or workplace — inspected and prepared for the moments that matter.',
    image: '/images/hero4.png',
    imageAlt: 'First aid emergency kit',
    fileName: 'hero4.png',
  },
]

const STATS = [
  { value: '12,400+', label: 'People certified' },
  { value: '4.9 / 5', label: 'Average rating' },
  { value: '<90 min', label: 'Avg. kit delivery' },
  { value: '24/7', label: 'Emergency line' },
]

const STEPS = [
  {
    n: '01',
    title: 'Check the scene',
    body: 'Make sure it is safe to approach before you act. A second casualty helps no one.',
  },
  {
    n: '02',
    title: 'Check the person',
    body: 'Look for response, breathing and visible injury. This decides everything that follows.',
  },
  {
    n: '03',
    title: 'Call for help',
    body: 'Dial your emergency line and put it on speaker so your hands stay free.',
  },
  {
    n: '04',
    title: 'Give first aid',
    body: 'Apply what you were trained for — pressure, positioning, or CPR — until help arrives.',
  },
]

const SERVICES_PREVIEW = [
  {
    title: 'First aid training',
    body: 'A one-day course that leaves you able to act, not just recite steps.',
    image: '/images/hero.png',
    imageAlt: 'First aid training class',
    fileName: 'hero.png',
  },
  {
    title: 'CPR & AED certification',
    body: 'Hands-on resuscitation practice on manikins, with an AED walkthrough.',
    image: '/images/hero 3.png',
    imageAlt: 'CPR and AED certification',
    fileName: 'hero 3.png',
  },
  {
    title: 'Emergency kits',
    body: 'Stocked, inspected kits for the home, car or office — delivered fast.',
    image: '/images/hero4.png',
    imageAlt: 'Emergency first aid kit',
    fileName: 'hero4.png',
  },
]

// ============================================
// IMAGE PLACEHOLDER COMPONENT
// ============================================

function ImageWithPlaceholder({ src, alt, className = '', fileName = '', placeholderText = 'Image' }) {
  const [status, setStatus] = useState('loading')

  return (
    <div className={`image-wrapper ${className}`}>
      {status !== 'loaded' && (
        <div className="image-placeholder-card">
          <div className="image-placeholder-icon">🖼️</div>
          <code className="image-placeholder-path">public/images/{fileName}</code>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`image-target ${status === 'loaded' ? 'is-visible' : ''}`}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
    </div>
  )
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const [statsVisible, setStatsVisible] = useState(false)
  const statsRef = useRef(null)
  const touchStartX = useRef(0)

  const slide = HERO_SLIDES[currentSlide]
  const SLIDE_DURATION = 6000

  // Auto-play slider with progress bar
  useEffect(() => {
    if (isPaused) { setProgress(0); return }
    setProgress(0)
    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + (100 / (SLIDE_DURATION / 50))))
    }, 50)
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, SLIDE_DURATION)
    return () => { clearInterval(timer); clearInterval(progressInterval) }
  }, [isPaused, currentSlide])

  const goToSlide = useCallback((index) => { setCurrentSlide(index); setProgress(0) }, [])
  const goToPrevious = useCallback(() => { setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length); setProgress(0) }, [])
  const goToNext = useCallback(() => { setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length); setProgress(0) }, [])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goToPrevious()
      if (e.key === 'ArrowRight') goToNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToPrevious, goToNext])

  // Touch / swipe support
  const handleTouchStart = (e) => { touchStartX.current = e.changedTouches[0].screenX }
  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].screenX
    if (Math.abs(diff) > 50) diff > 0 ? goToNext() : goToPrevious()
  }

  // Stats intersection observer for animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true) },
      { threshold: 0.3 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* ============================================
          HERO SLIDER
      ============================================ */}
      <section
        className="hero-slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-slider__background">
          {HERO_SLIDES.map((item, index) => (
            <div
              key={item.id}
              className={`hero-slider__slide ${index === currentSlide ? 'is-active' : ''}`}
              aria-hidden={index !== currentSlide}
            >
              <ImageWithPlaceholder
                src={item.image}
                alt={item.imageAlt}
                className="hero-slider__image"
                fileName={item.fileName}
                placeholderText="Hero"
              />
            </div>
          ))}
        </div>

        <div className="hero-slider__overlay" />

        <div className="hero-slider__progress-track">
          <div className="hero-slider__progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="shell hero-slider__content">
          <div className="hero-slider__copy">
            <span className="hero-slider__eyebrow">{slide.eyebrow}</span>
            <h1 className="hero-slider__title">{slide.title}</h1>
            <p className="hero-slider__body">{slide.body}</p>
            <div className="hero-slider__actions">
              <NavLink to="/payment" className="btn btn-primary btn-lg">
                Book a service
              </NavLink>
              <NavLink to="/services" className="btn btn-outline btn-lg">
                See what we offer
              </NavLink>
            </div>
          </div>

          <div className="hero-slider__panel">
            <span className="hero-slider__panel-tag">Next available class</span>
            <h3 className="hero-slider__panel-title">CPR & AED Certification</h3>
            <p className="hero-slider__panel-text">Saturday, 9:00am · Lagos training centre · 12 seats left</p>
            <div className="hero-slider__panel-row">
              <span className="hero-slider__panel-price">₦35,000</span>
              <NavLink to="/payment" className="btn btn-ghost">
                Reserve seat
              </NavLink>
            </div>
          </div>
        </div>

        <div className="hero-slider__controls">
          <button type="button" className="hero-slider__arrow" onClick={goToPrevious} aria-label="Previous slide">‹</button>
          <div className="hero-slider__dots">
            {HERO_SLIDES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`hero-slider__dot ${index === currentSlide ? 'is-active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide ? 'true' : undefined}
              />
            ))}
          </div>
          <button type="button" className="hero-slider__arrow" onClick={goToNext} aria-label="Next slide">›</button>
        </div>
      </section>

      {/* ============================================
          TRUST STRIP
      ============================================ */}
      <section className="trust-strip">
        <div className="shell trust-strip__inner">
          <span className="trust-strip__badge">✓ Certified by Red Cross Nigeria</span>
          <span className="trust-strip__badge">✓ Licensed by Lagos State Health Board</span>
          <span className="trust-strip__badge">✓ 4.9★ on Google Reviews</span>
        </div>
      </section>

      {/* ============================================
          STATS
      ============================================ */}
      <section className="section stats" ref={statsRef}>
        <div className="shell stats__grid">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`stats__item ${statsVisible ? 'is-visible' : ''}`} style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="stats__value">{stat.value}</span>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <PulseDivider variant="divider" className="section-divider" />

      {/* ============================================
          EMERGENCY STEPS
      ============================================ */}
      <section className="section steps">
        <div className="shell">
          <div className="steps__header">
            <span className="steps__eyebrow">In an emergency</span>
            <h2 className="steps__title">Four steps, in this order, every time.</h2>
            <p className="steps__intro">
              This is the sequence we drill into every class, because in the moment the order is
              what keeps you and the person you're helping safe.
            </p>
          </div>
          <div className="steps__grid">
            {STEPS.map((step, i) => (
              <div key={step.n} className="steps__item" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="steps__number">{step.n}</div>
                <div className="steps__content">
                  <h3 className="steps__item-title">{step.title}</h3>
                  <p className="steps__item-body">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          SERVICES
      ============================================ */}
      <section className="section services">
        <div className="shell">
          <div className="services__header">
            <div>
              <span className="services__eyebrow">What we offer</span>
              <h2 className="services__title">Care you can plan for, and kits ready for what you can't.</h2>
            </div>
            <NavLink to="/services" className="btn btn-outline">
              View all services
            </NavLink>
          </div>

          <div className="services__grid">
            {SERVICES_PREVIEW.map((service, i) => (
              <div key={service.title} className="services__card" style={{ transitionDelay: `${i * 100}ms` }}>
                <ImageWithPlaceholder
                  src={service.image}
                  alt={service.imageAlt}
                  className="services__image"
                  fileName={service.fileName}
                  placeholderText="Service"
                />
                <div className="services__body">
                  <h3 className="services__card-title">{service.title}</h3>
                  <p className="services__card-body">{service.body}</p>
                  <NavLink to="/services" className="services__link">
                    Learn more <span className="services__link-arrow">→</span>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TESTIMONIAL
      ============================================ */}
      <section className="section testimonial">
        <div className="shell testimonial__inner">
          <div className="testimonial__quote-mark">"</div>
          <blockquote className="testimonial__quote">
            The CPR course saved my colleague's life three weeks after I took it.
            Firstaidhealth doesn't just teach — they prepare you for the real thing.
          </blockquote>
          <div className="testimonial__author">
            <div className="testimonial__avatar">
              <ImageWithPlaceholder src="/images/hero.png" alt="Testimonial author" fileName="hero.png" className="testimonial__avatar-img" />
            </div>
            <div className="testimonial__info">
              <span className="testimonial__name">Chioma Okafor</span>
              <span className="testimonial__role">HR Manager, Sterling Bank</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA
      ============================================ */}
      <section className="section cta">
        <div className="shell cta__inner">
          <div className="cta__content">
            <h2 className="cta__title">Book your class or checkup today.</h2>
            <p className="cta__body">Pay securely online — your seat or slot is confirmed the moment payment clears.</p>
          </div>
          <NavLink to="/payment" className="btn btn-primary btn-lg">
            Book & pay now
          </NavLink>
        </div>
      </section>
    </>
  )
}
