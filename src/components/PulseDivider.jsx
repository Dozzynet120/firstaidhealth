import './PulseDivider.css'

/**
 * The brand's signature element: a single continuous line that behaves like
 * a heart-rate trace. It draws itself in on first paint (hero) and sits as a
 * quiet horizontal divider between sections elsewhere on the site.
 */
export default function PulseDivider({ variant = 'divider', className = '' }) {
  return (
    <svg
      className={`pulse-line pulse-line--${variant} ${className}`}
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0,40 L220,40 L255,40 L275,10 L300,70 L325,40 L360,40 L385,25 L405,40 L1200,40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
