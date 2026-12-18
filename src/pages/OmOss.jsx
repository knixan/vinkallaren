import { Link } from '../router.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Ornament from '../components/Ornament.jsx'
import Figure from '../components/Figure.jsx'
import { PLACE } from '../data.js'

const STATS = [
  { value: '300+', label: 'Etiketter i källaren' },
  { value: '1500-tal', label: 'Så gammalt är valvet' },
  { value: '36', label: 'Platser under valven' },
  { value: '12', label: 'Lokala odlare och producenter' },
]

const PILLARS = [
  {
    num: 'I',
    title: 'Vinet',
    text: 'Vi köper direkt från små odlare i Europa och lägger undan årgångar som får mogna i källarens jämna sval. Varje vecka öppnar vi något nytt på glas.',
  },
  {
    num: 'II',
    title: 'Köket',
    text: 'Röding från Vättern, vilt från Omberg och grönsaker från gårdarna på slätten. Menyn skrivs om när säsongen säger till, inte när kalendern gör det.',
  },
  {
    num: 'III',
    title: 'Rummet',
    text: 'Levande ljus, kalksten och gamla ekbord. Vi tänder hellre en extra lykta än skruvar upp musiken, så att samtalet får plats.',
  },
]

const JOBS = [
  { role: 'Kock', type: 'Heltid', text: 'Du gillar råvaror, eld och ett lugnt kök med höga krav.' },
  { role: 'Servitör / servitris', type: 'Deltid & extra', text: 'Du får gästerna att känna sig väntade, hela kvällen.' },
  { role: 'Bartender', type: 'Helger', text: 'Du kan dina klassiker och vill lära dig mer om vin.' },
]

export default function OmOss() {
  return (
    <>
      <PageHero
        image="/images/exterior.jpg"
        position="center 55%"
        eyebrow="Om oss"
        title={
          <>
            En källare full
            <br />
            av <em>berättelser</em>
          </>
        }
        lead="Mitt i gamla Vadstena, ett stenkast från klostret och Vättern, finns ett valv som har väntat på en kväll som din."
      />

      {/* ---------- Berättelsen ---------- */}
      <section className="section story">
        <div className="container story__grid">
          <Reveal className="story__text">
            <p className="eyebrow">Vår historia</p>
            <h2 className="heading">
              Under kullerstenen på <em>Storgatan</em>
            </h2>
            <p className="story__body story__body--drop">
              Valvet murades någon gång under tidigt femtonhundratal, när Vadstena var en av Sveriges viktigaste
              städer. Här förvarades spannmål, öl och senare vin åt köpmännen uppe på gatan. I flera hundra år låg
              det mer eller mindre glömt.
            </p>
            <p className="story__body">
              När vi tog över källaren skrapade vi fram kalkstenen, drog in ljus och lät resten vara. I dag rymmer
              den en vinsamling med över trehundra etiketter, ett kök med öppen eld och trettiosex platser för den
              som vill stanna en stund längre.
            </p>
            <p className="script story__signature">Ida &amp; Johan</p>
            <p className="eyebrow story__role">Grundare</p>
          </Reveal>

          <Figure
            className="story__image"
            src="/images/vault.jpg"
            alt="Stenvalv med vinhyllor och ett dukat bord i levande ljus"
            delay={150}
          />
        </div>
      </section>

      {/* ---------- Siffror ---------- */}
      <section className="stats">
        <div className="container stats__grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 100}>
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Filosofi ---------- */}
      <section className="section pillars">
        <div className="container">
          <Reveal className="pillars__head">
            <Ornament />
            <h2 className="script pillars__script">Det vi tror på</h2>
          </Reveal>
          <div className="pillars__grid">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} className="pillar" delay={i * 140}>
                <span className="pillar__num">{p.num}</span>
                <h3 className="pillar__title">{p.title}</h3>
                <p className="pillar__text">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Bild med citat ---------- */}
      <section className="wide-image">
        <Reveal className="wide-image__inner">
          <img src="/images/kitchen-fire.jpg" alt="" loading="lazy" />
          <div className="wide-image__shade" />
          <p className="wide-image__quote">
            ”Mat som smakar av
            <br />
            <em>platsen den kommer ifrån.”</em>
          </p>
        </Reveal>
      </section>

      {/* ---------- Jobba hos oss ---------- */}
      <section id="jobba" className="section jobs">
        <div className="container jobs__grid">
          <Reveal className="jobs__intro">
            <p className="eyebrow">Jobba hos oss</p>
            <h2 className="heading">
              Bli en del av <em>källaren</em>
            </h2>
            <p className="lead">
              Vi är ett litet lag som tar maten, vinet och varandra på allvar. Låter det som du? Skicka några rader
              om dig själv till {PLACE.jobs}.
            </p>
            <Figure
              className="jobs__image"
              src="/images/team.jpg"
              alt="Händer som polerar vinglas med en linneduk innan servering"
              ratio="4 / 3"
              position="center 62%"
              delay={150}
            />
          </Reveal>

          <ul className="jobs__list">
            {JOBS.map((j, i) => (
              <Reveal as="li" key={j.role} className="job" delay={i * 110}>
                <div>
                  <h3 className="job__role">{j.role}</h3>
                  <p className="job__text">{j.text}</p>
                </div>
                <span className="job__type">{j.type}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Avslut ---------- */}
      <section className="section about-cta">
        <Reveal className="container about-cta__inner">
          <p className="script about-cta__script">Vi ses i källaren</p>
          <p className="lead">{PLACE.full} · {PLACE.phone}</p>
          <div className="about-cta__actions">
            <Link to="/boka-bord" className="btn btn--gold">
              Boka bord
            </Link>
            <Link to="/meny" className="text-link">
              Se menyn <span className="btn__arrow" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
