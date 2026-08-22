import { useMemo, useState } from 'react'
import { useSearchParams, NavLink } from 'react-router-dom'
import { SERVICES } from './Services.jsx'
import './Payment.css'

// TODO: move to an environment variable (VITE_FLW_PUBLIC_KEY) before shipping.
const FLW_PUBLIC_KEY = 'FLWPUBK_TEST-REPLACE_WITH_YOUR_PUBLIC_KEY-X'

const formatNaira = (n) => `₦${n.toLocaleString('en-NG')}`

const STEPS = [
  { n: '1', label: 'Select service' },
  { n: '2', label: 'Your details' },
  { n: '3', label: 'Pay securely' },
]

export default function Payment() {
  const [params] = useSearchParams()
  const preselected = params.get('service')

  const [serviceId, setServiceId] = useState(preselected || SERVICES[0].id)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [status, setStatus] = useState('idle') // idle | processing | success | error
  const [errorMsg, setErrorMsg] = useState('')
  const [touched, setTouched] = useState({ name: false, email: false, phone: false })

  const service = useMemo(
    () => SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0],
    [serviceId]
  )

  const updateField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setTouched((t) => ({ ...t, [key]: true }))
  }

  const blurField = (key) => () => setTouched((t) => ({ ...t, [key]: true }))

  const nameValid = form.name.trim().length > 1
  const emailValid = /\S+@\S+\.\S+/.test(form.email)
  const phoneValid = form.phone.trim().length >= 7
  const formValid = nameValid && emailValid && phoneValid

  function handlePay(e) {
    e.preventDefault()
    if (!formValid) return
    setErrorMsg('')

    if (typeof window.FlutterwaveCheckout !== 'function') {
      setStatus('error')
      setErrorMsg('Payment could not start. Refresh the page and try again.')
      return
    }

    setStatus('processing')

    const txRef = `fah-${service.id}-${Date.now()}`

    window.FlutterwaveCheckout({
      public_key: FLW_PUBLIC_KEY,
      tx_ref: txRef,
      amount: service.price,
      currency: 'NGN',
      payment_options: 'card, banktransfer, ussd',
      customer: {
        email: form.email,
        phone_number: form.phone,
        name: form.name,
      },
      customizations: {
        title: 'Firstaidhealth',
        description: service.title,
        logo: '',
      },
      callback: async (response) => {
        if (response.status !== 'successful') {
          setStatus('error')
          setErrorMsg('Payment was not completed.')
          return
        }
        try {
          const res = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              transaction_id: response.transaction_id,
              tx_ref: txRef,
              expected_amount: service.price,
            }),
          })
          const data = await res.json()
          if (data.verified) {
            setStatus('success')
          } else {
            setStatus('error')
            setErrorMsg('We could not confirm this payment. Contact support with your reference: ' + txRef)
          }
        } catch (err) {
          setStatus('error')
          setErrorMsg('We could not reach the server to confirm payment. Save this reference: ' + txRef)
        }
      },
      onclose: () => {
        setStatus((s) => (s === 'processing' ? 'idle' : s))
      },
    })
  }

  // Success state
  if (status === 'success') {
    return (
      <section className="payment-success">
        <div className="shell payment-success__inner">
          <div className="payment-success__check">
            <svg viewBox="0 0 52 52" className="payment-success__checkmark">
              <circle cx="26" cy="26" r="25" fill="none" className="payment-success__circle" />
              <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" className="payment-success__path" />
            </svg>
          </div>
          <span className="payment-success__badge">Booking Confirmed</span>
          <h1 className="payment-success__title">You're all set, {form.name.split(' ')[0]}!</h1>
          <p className="payment-success__body">
            <strong>{service.title}</strong> is confirmed. A receipt and next steps
            have been sent to <strong>{form.email}</strong>.
          </p>
          <div className="payment-success__details">
            <div className="payment-success__detail">
              <span className="payment-success__detail-label">Service</span>
              <span className="payment-success__detail-value">{service.title}</span>
            </div>
            <div className="payment-success__detail">
              <span className="payment-success__detail-label">Amount paid</span>
              <span className="payment-success__detail-value">{formatNaira(service.price)}</span>
            </div>
            <div className="payment-success__detail">
              <span className="payment-success__detail-label">Duration</span>
              <span className="payment-success__detail-value">{service.duration}</span>
            </div>
          </div>
          <NavLink to="/" className="btn btn-primary btn-lg">
            Back to home
          </NavLink>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* ============================================
          HERO
      ============================================ */}
      <section className="payment-hero">
        <div className="shell payment-hero__inner">
          <div className="payment-hero__content">
            <span className="payment-hero__eyebrow">Book & pay</span>
            <h1 className="payment-hero__title">Reserve your service.</h1>
            <p className="payment-hero__lede">
              Choose a service, enter your details, and pay securely with Flutterwave.
            </p>
          </div>

          {/* Steps */}
          <div className="payment-steps">
            {STEPS.map((step, i) => (
              <div key={step.n} className={`payment-step ${i < 2 ? 'is-active' : ''}`}>
                <span className="payment-step__num">{step.n}</span>
                <span className="payment-step__label">{step.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          FORM + SUMMARY
      ============================================ */}
      <section className="payment-main">
        <div className="shell payment-main__grid">
          <form className="payment-form" onSubmit={handlePay} noValidate>
            {/* Service selection */}
            <div className="payment-form__section">
              <h3 className="payment-form__section-title">
                <span className="payment-form__section-num">1</span>
                Select your service
              </h3>
              <label className="payment-field">
                <span className="payment-field__label">Service</span>
                <div className="payment-field__select-wrap">
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="payment-field__input payment-field__input--select"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} — {formatNaira(s.price)}
                      </option>
                    ))}
                  </select>
                </div>
              </label>
            </div>

            {/* Personal details */}
            <div className="payment-form__section">
              <h3 className="payment-form__section-title">
                <span className="payment-form__section-num">2</span>
                Your details
              </h3>

              <label className="payment-field">
                <span className="payment-field__label">Full name</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={updateField('name')}
                  onBlur={blurField('name')}
                  placeholder="Chiamaka Peters"
                  className={`payment-field__input ${touched.name && !nameValid ? 'payment-field__input--error' : ''}`}
                />
                {touched.name && !nameValid && (
                  <span className="payment-field__error">Please enter your full name</span>
                )}
              </label>

              <label className="payment-field">
                <span className="payment-field__label">Email address</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={updateField('email')}
                  onBlur={blurField('email')}
                  placeholder="you@example.com"
                  className={`payment-field__input ${touched.email && !emailValid ? 'payment-field__input--error' : ''}`}
                />
                {touched.email && !emailValid && (
                  <span className="payment-field__error">Please enter a valid email</span>
                )}
              </label>

              <label className="payment-field">
                <span className="payment-field__label">Phone number</span>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={updateField('phone')}
                  onBlur={blurField('phone')}
                  placeholder="080X XXX XXXX"
                  className={`payment-field__input ${touched.phone && !phoneValid ? 'payment-field__input--error' : ''}`}
                />
                {touched.phone && !phoneValid && (
                  <span className="payment-field__error">Please enter a valid phone number</span>
                )}
              </label>
            </div>

            {status === 'error' && (
              <div className="payment-error">
                <span className="payment-error__icon">⚠️</span>
                <p className="payment-error__text">{errorMsg}</p>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-lg payment-form__submit"
              disabled={!formValid || status === 'processing'}
            >
              {status === 'processing' ? (
                <>
                  <span className="payment-spinner" />
                  Processing…
                </>
              ) : (
                <>Pay {formatNaira(service.price)}</>
              )}
            </button>

            <p className="payment-secure">
              <span className="payment-secure__icon">🔒</span>
              Secured by Flutterwave. Card details never touch our servers.
            </p>
          </form>

          {/* Order summary */}
          <aside className="payment-summary">
            <div className="payment-summary__header">
              <span className="payment-summary__badge">Order summary</span>
            </div>

            <div className="payment-summary__service">
              <span className="payment-summary__service-icon">
                {service.id === 'first-aid-training' && '🩹'}
                {service.id === 'cpr-aed' && '❤️'}
                {service.id === 'emergency-kit' && '🎒'}
                {service.id === 'corporate-program' && '🏢'}
                {service.id === 'home-checkup' && '🏠'}
              </span>
              <div className="payment-summary__service-info">
                <h3 className="payment-summary__service-title">{service.title}</h3>
                <span className="payment-summary__service-duration">{service.duration}</span>
              </div>
            </div>

            <div className="payment-summary__body">
              <div className="payment-summary__row">
                <span className="payment-summary__row-label">Service fee</span>
                <span className="payment-summary__row-value">{formatNaira(service.price)}</span>
              </div>
              <div className="payment-summary__row">
                <span className="payment-summary__row-label">Booking fee</span>
                <span className="payment-summary__row-value">Free</span>
              </div>
              <div className="payment-summary__divider" />
              <div className="payment-summary__row payment-summary__row--total">
                <span className="payment-summary__row-label">Total due today</span>
                <span className="payment-summary__row-value">{formatNaira(service.price)}</span>
              </div>
            </div>

            <div className="payment-summary__guarantee">
              <span className="payment-summary__guarantee-icon">✓</span>
              <span className="payment-summary__guarantee-text">Instant confirmation after payment</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
