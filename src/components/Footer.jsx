import { Link } from '../router.jsx'
import { Brand } from './Header.jsx'
import Ornament from './Ornament.jsx'
import { HOURS, PLACE } from '../data.js'

export function HoursList({ className = '' }) {
  return (
    <ul className={`hours ${className}`}>
      {HOURS.map((h) => (
        <li key={h.days}>
          <span>{h.days}</span>
          <span className={h.time === 'Stängt' ? 'is-closed' : ''}>{h.time}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <span className="rule" />
          <p className="site-footer__address">{PLACE.full}</p>
          <span className="rule" />
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Brand />
            <p className="script site-footer__script">Välkommen ner i källaren</p>
          </div>

          <div>
            <h3 className="eyebrow">Öppettider</h3>
            <HoursList />
          </div>

          <div>
            <h3 className="eyebrow">Kontakt</h3>
            <ul className="site-footer__list">
              <li>{PLACE.phone}</li>
              <li>{PLACE.email}</li>
              <li>
                {PLACE.street}
                <br />
                {PLACE.zip}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Utforska</h3>
            <ul className="site-footer__list site-footer__links">
              <li><Link to="/meny"><span className="link-line">Meny</span></Link></li>
              <li><Link to="/meny?s=afterwork"><span className="link-line">Afterwork</span></Link></li>
              <li><Link to="/meny?s=avhamtning"><span className="link-line">Avhämtning</span></Link></li>
              <li><Link to="/om-oss?s=jobba"><span className="link-line">Jobba hos oss</span></Link></li>
              <li><Link to="/boka-bord"><span className="link-line">Boka bord</span></Link></li>
            </ul>
          </div>
        </div>

        <Ornament className="site-footer__ornament" />

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Vinkällaren Vadstena</span>
          <span>
            Fiktiv verksamhet · Designkoncept av Josefine Eriksson,{' '}
            <a href="https://kodochdesign.se" target="_blank" rel="noopener">
              <span className="link-line">Kod och design</span>
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
