import Reveal from './Reveal.jsx'

// Den enda bildtypen för bilder i innehållet: bild med förskjuten guldram.
// (Bilder i full bredd bakom text är en egen typ: se .page-hero, .hero och .invite.)
export default function Figure({ src, alt = '', ratio = '4 / 5', position = 'center', className = '', delay = 0, children }) {
  return (
    <Reveal as="figure" className={`frame ${className}`} delay={delay}>
      <div className="frame__media">
        <div className="frame__img" style={{ aspectRatio: ratio }}>
          <img src={src} alt={alt} loading="lazy" style={{ objectPosition: position }} />
        </div>
      </div>
      {children}
    </Reveal>
  )
}
