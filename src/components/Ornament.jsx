// Tunn guldlinje med en liten romb i mitten, återkommande avdelare.
export default function Ornament({ className = '' }) {
  return (
    <span className={`ornament ${className}`} aria-hidden="true">
      <span className="ornament__line" />
      <svg viewBox="0 0 12 12" width="9" height="9">
        <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span className="ornament__line" />
    </span>
  )
}
