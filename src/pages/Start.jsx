import { Link } from '../router.jsx'
import Reveal from '../components/Reveal.jsx'
import Ornament from '../components/Ornament.jsx'
import Figure from '../components/Figure.jsx'
import { PLACE } from '../data.js'

const TONIGHT = [
  { name: 'Löjrom från Kalix', note: 'Rårakor, smetana och rödlök', price: '245' },
  { name: 'Rödvinsbräserad oxkind', note: 'Potatispuré, glaserad morot, rödvinssky', price: '345' },
  { name: 'Röding från Vättern', note: 'Beurre blanc, musslor och dill', price: '365' },
  { name: 'Chokladfondant', note: 'Hallon och vaniljglass', price: '145' },
]

const WAYS = [
  {
    num: 'I',
    title: 'À la carte',
    text: 'Säsongens råvaror från Östergötland och Vättern, lagade med omsorg och serverade under de välvda stenvalven.',
    to: '/meny',
    cta: 'Se menyn',
  },
  {
    num: 'II',
    title: 'Matbaren',
    text: 'Slå dig ned vid baren för ett glas, småplock och sommelierens val för kvällen. Ingen bokning behövs.',
    to: '/meny?s=baren',
    cta: 'Till baren',
  },
  {
    num: 'III',
    title: 'Afterwork',
    text: 'Torsdag och fredag från 16. Ett glas vin och något gott att plocka med för 145 kronor.',
    to: '/meny?s=afterwork',
    cta: 'Afterwork',
  },
  {
    num: 'IV',
    title: 'Avhämtning',
    text: 'Ta med källaren hem. Beställ husets klassiker och hämta i baren, gärna med en flaska till.',
    to: '/meny?s=avhamtning',
    cta: 'Beställ',
  },
]

export default function Start() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero__media" aria-hidden="true" />
        <div className="hero__shade" aria-hidden="true" />

        <div className="container hero__content">
          <p className="eyebrow hero__eyebrow">
            <span className="hero__eyebrow-line" />
            Vinbar &amp; restaurang · Vadstena
          </p>
          <h1 className="display hero__title">
            <span className="hero__line" style={{ '--i': 0 }}>En smak av det</span>
            <span className="hero__line" style={{ '--i': 1 }}>
              <em>goda livet.</em>
            </span>
          </h1>
          <p className="lead hero__lead">Vin, mat och minnesvärda kvällar i hjärtat av gamla Vadstena.</p>
          <div className="hero__actions">
            <Link to="/boka-bord" className="btn btn--gold">
              Boka bord
            </Link>
            <Link to="/meny" className="text-link">
              Se menyn <span className="btn__arrow" />
            </Link>
          </div>
        </div>

        <div className="container hero__meta">
          <div className="hero__meta-item">
            <span className="eyebrow">Öppet</span>
            <span>Onsdag – söndag</span>
          </div>
          <div className="hero__meta-item">
            <span className="eyebrow">Hitta hit</span>
            <span>{PLACE.street}</span>
          </div>
          <div className="hero__scroll" aria-hidden="true">
            <span>Scrolla</span>
            <i />
          </div>
        </div>
      </section>

      {/* ---------- En smakupplevelse att minnas ---------- */}
      <section className="section experience">
        <div className="container">
          <Reveal className="experience__head">
            <Ornament />
            <h2 className="script experience__title">En smakupplevelse att minnas</h2>
            <p className="lead experience__lead">
              Under de välvda stenvalven möts säsongens råvaror och omsorgsfullt utvalda viner. Här tar vi oss tid,
              med maten, med vinet och med dig.
            </p>
          </Reveal>

          <div className="experience__grid">
            <Figure
              className="experience__plate"
              src="/images/plate.jpg"
              alt="Rödvinsbräserat kött med potatispuré och rostade rotfrukter"
              ratio="4 / 4.6"
              position="58% center"
            >
              <figcaption className="frame__caption">
                <span className="frame__num">01</span>
                <span>
                  <strong>Köket</strong>
                  Säsongsbaserat och lokalt, lagat över öppen eld.
                </span>
              </figcaption>
            </Figure>

            <Figure
              className="experience__glasses"
              src="/images/glasses.jpg"
              alt="Två glas rödvin i levande ljus framför vinhyllorna"
              ratio="3 / 4"
              position="62% center"
              delay={180}
            >
              <figcaption className="frame__caption">
                <span className="frame__num">02</span>
                <span>
                  <strong>Källaren</strong>
                  Över 300 etiketter, från små odlare till klassiska årgångar.
                </span>
              </figcaption>
            </Figure>

            <Reveal className="experience__note" delay={300}>
              <p className="experience__quote">
                ”Varje kväll börjar med en flaska som öppnas och slutar med en berättelse.”
              </p>
              <Link to="/om-oss" className="text-link">
                Vår historia <span className="btn__arrow" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Tre sätt ---------- */}
      <section className="section ways">
        <div className="container">
          <Reveal className="ways__head">
            <p className="eyebrow">Kvällen är din</p>
            <h2 className="heading">
              Fyra sätt att <em>uppleva</em> källaren
            </h2>
          </Reveal>

          <ol className="ways__list">
            {WAYS.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 120}>
                <Link to={w.to} className="ways__row">
                  <span className="ways__num">{w.num}</span>
                  <span className="ways__title">{w.title}</span>
                  <span className="ways__text">{w.text}</span>
                  <span className="ways__cta">
                    {w.cta} <span className="btn__arrow" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Från köket i kväll ---------- */}
      <section className="section tonight">
        <div className="container tonight__grid">
          <Reveal className="tonight__intro">
            <p className="eyebrow">Från köket i kväll</p>
            <h2 className="heading">
              Ett smakprov ur <em>vintermenyn</em>
            </h2>
            <p className="lead">
              Menyn följer årstiden och det våra odlare, jägare och fiskare har att erbjuda. Fråga gärna vår
              sommelier om ett glas till varje rätt.
            </p>
            <Link to="/meny" className="btn btn--outline">
              Hela menyn <span className="btn__arrow" />
            </Link>
          </Reveal>

          <Reveal className="tonight__list" delay={150}>
            {TONIGHT.map((d) => (
              <div className="dish" key={d.name}>
                <div className="dish__row">
                  <h3 className="dish__name">{d.name}</h3>
                  <span className="dish__dots" />
                  <span className="dish__price">{d.price}</span>
                </div>
                <p className="dish__note">{d.note}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Citat på vinrött ---------- */}
      <section className="quote-band">
        <div className="container">
          <Reveal className="quote-band__inner">
            <span className="quote-band__mark" aria-hidden="true">”</span>
            <blockquote className="quote-band__text">
              Ett vin är aldrig bara ett vin. Det är en plats, ett år och en kväll du minns långt efteråt.
            </blockquote>
            <p className="quote-band__by">
              <span className="script">Ida Lindqvist</span>
              <span className="eyebrow">Sommelier</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Boka ---------- */}
      <section className="invite">
        <div className="invite__media" aria-hidden="true" />
        <div className="invite__shade" aria-hidden="true" />
        <div className="container invite__content">
          <Reveal>
            <p className="script invite__script">Ett bord väntar</p>
            <h2 className="heading invite__title">
              Boka din kväll
              <br />
              <em>under valven</em>
            </h2>
            <p className="lead invite__lead">
              Vi tar emot bokningar upp till sextio dagar fram i tiden. För sällskap över åtta personer, ring oss
              gärna.
            </p>
            <div className="invite__actions">
              <Link to="/boka-bord" className="btn btn--gold">
                Boka bord
              </Link>
              <span className="invite__phone">eller ring {PLACE.phone}</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
