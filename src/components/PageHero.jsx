import Ornament from './Ornament.jsx'

// Kortare toppbild för undersidorna.
export default function PageHero({ image, position = 'center', eyebrow, title, script, lead }) {
  return (
    <section className="page-hero">
      <div
        className="page-hero__media"
        style={{ backgroundImage: `url(${image})`, backgroundPosition: position }}
        aria-hidden="true"
      />
      <div className="page-hero__shade" aria-hidden="true" />
      <div className="container page-hero__content">
        <p className="eyebrow page-hero__eyebrow">{eyebrow}</p>
        <h1 className="display page-hero__title">{title}</h1>
        {script && <p className="script page-hero__script">{script}</p>}
        <Ornament />
        {lead && <p className="lead page-hero__lead">{lead}</p>}
      </div>
    </section>
  )
}
