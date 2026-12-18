import { useEffect, useState } from 'react'
import { Link } from '../router.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Figure from '../components/Figure.jsx'
import { scrollToId } from '../router.jsx'
import { PLACE } from '../data.js'

const FOOD = [
  {
    id: 'smatt',
    title: 'Att börja med',
    script: 'Medan ni väljer',
    image: { src: '/images/oysters.jpg', alt: 'Ostron på krossad is med schalottenlöksvinäger och citron' },
    items: [
      { name: 'Ostron Gillardeau', note: 'Schalottenlöksvinäger och citron', price: '45 / st' },
      { name: 'Surdegsbröd', note: 'Vispat brynt smör och flingsalt', price: '65' },
      { name: 'Friterade oliver', note: 'Fyllda med getost och citronzest', price: '85' },
      { name: 'Charkbräda', note: 'Lufttorkad skinka, fänkålssalami och pickles', price: '165' },
    ],
  },
  {
    id: 'forratter',
    title: 'Förrätter',
    script: 'Lätt och klart',
    image: { src: '/images/roe.jpg', alt: 'Löjrom på rårakor med smetana' },
    items: [
      { name: 'Löjrom från Kalix', note: 'Rårakor, smetana och rödlök', price: '245', tag: 'Säsong' },
      { name: 'Betor från Östergötland', note: 'Getost, rostad hasselnöt och brynt smör', price: '165', tag: 'Vegetarisk' },
      { name: 'Tartar på hjort', note: 'Enbär, äggula, rostad lök och krutonger', price: '195' },
    ],
  },
  {
    id: 'varmratter',
    title: 'Varmrätter',
    script: 'Kvällens hjärta',
    image: { src: '/images/char.jpg', alt: 'Röding med beurre blanc och blåmusslor' },
    items: [
      { name: 'Rödvinsbräserad oxkind', note: 'Potatispuré, glaserad morot och rödvinssky', price: '345', tag: 'Husets' },
      { name: 'Grillad oxfilé', note: 'Rostad jordärtskocka, Karl Johan och Madeirasky', price: '425' },
      { name: 'Röding från Vättern', note: 'Beurre blanc, blåmusslor, purjolök och dill', price: '365', tag: 'Lokal' },
      { name: 'Svamprisotto', note: 'Karl Johan, lagrad Västerbotten och tryffel', price: '285', tag: 'Vegetarisk' },
    ],
  },
  {
    id: 'dessert',
    title: 'Ost & dessert',
    script: 'Ett sött slut',
    image: { src: '/images/fondant.jpg', alt: 'Chokladfondant med hallon och vaniljglass' },
    items: [
      { name: 'Chokladfondant', note: 'Hallon och vaniljglass', price: '145' },
      { name: 'Crème brûlée', note: 'Tahitivanilj och mandelflarn', price: '125' },
      { name: 'Tre ostar', note: 'Fikonmarmelad och knäckebröd', price: '175' },
    ],
  },
]

const WINE = [
  {
    group: 'Mousserande',
    items: [
      { name: 'Blanc de Blancs Brut', origin: 'Champagne, Frankrike', year: 'NV', glass: '175', bottle: '895' },
      { name: 'Crémant de Loire Rosé', origin: 'Loire, Frankrike', year: 'NV', glass: '125', bottle: '595' },
    ],
  },
  {
    group: 'Vitt',
    items: [
      { name: 'Riesling Trocken', origin: 'Nahe, Tyskland', year: '2022', glass: '145', bottle: '695' },
      { name: 'Chablis Premier Cru', origin: 'Bourgogne, Frankrike', year: '2021', glass: '185', bottle: '895' },
    ],
  },
  {
    group: 'Rött',
    items: [
      { name: 'Pinot Noir', origin: 'Bourgogne, Frankrike', year: '2021', glass: '165', bottle: '795' },
      { name: 'Rioja Reserva', origin: 'Rioja, Spanien', year: '2018', glass: '135', bottle: '650' },
      { name: 'Barolo', origin: 'Piemonte, Italien', year: '2019', glass: '195', bottle: '945' },
    ],
  },
]

const BAR = [
  { name: 'Husets chips', note: 'Tryffelsalt', price: '55' },
  { name: 'Krispig kycklingskinn', note: 'Rökt majonnäs och gräslök', price: '75' },
  { name: 'Toast Skagen', note: 'Handskalade räkor och löjrom', price: '165' },
  { name: 'Vinkällarens burgare', note: 'Lagrad cheddar, karamelliserad lök och pommes', price: '225' },
]

const TAKEAWAY = [
  { name: 'Rödvinsbräserad oxkind', note: 'Med potatispuré och sky, värms i ugn', price: '285' },
  { name: 'Svamprisotto', note: 'Karl Johan och lagrad Västerbotten', price: '235' },
  { name: 'Charkbräda för två', note: 'Skinka, salami, ost och pickles', price: '295' },
  { name: 'Vin att ta med', note: 'Utvalda flaskor till butikspris + 20 %', price: 'från 189' },
]

const SECTIONS = [
  ...FOOD.map(({ id, title }) => ({ id, title })),
  { id: 'vin', title: 'Vin på glas' },
  { id: 'baren', title: 'Matbaren' },
  { id: 'afterwork', title: 'Afterwork' },
  { id: 'avhamtning', title: 'Avhämtning' },
]

// Markerar den kategori som syns i fönstret i sidomenyn
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

const SECTION_IDS = SECTIONS.map((s) => s.id)

function scrollToSection(e, id) {
  e.preventDefault()
  scrollToId(id)
}

function DishList({ items }) {
  return (
    <div className="menu-section__items">
      {items.map((item, i) => (
        <Reveal key={item.name} className="dish" delay={i * 70}>
          <div className="dish__row">
            <h3 className="dish__name">
              {item.name}
              {item.tag && <span className="dish__tag">{item.tag}</span>}
            </h3>
            <span className="dish__dots" />
            <span className="dish__price">{item.price}</span>
          </div>
          <p className="dish__note">{item.note}</p>
        </Reveal>
      ))}
    </div>
  )
}

// Samma uppbyggnad för varje kategori: rubrik, innehåll till vänster, bild till höger.
function MenuSection({ id, title, script, intro, image, children }) {
  return (
    <section id={id} className="menu-section">
      <Reveal className="menu-section__head">
        <h2 className="menu-section__title">{title}</h2>
        <span className="script menu-section__script">{script}</span>
      </Reveal>
      <div className="menu-section__layout">
        <div className="menu-section__content">
          {intro && (
            <Reveal as="p" className="menu-section__intro">
              {intro}
            </Reveal>
          )}
          {children}
        </div>
        {image && <Figure className="menu-section__figure" src={image.src} alt={image.alt} delay={120} />}
      </div>
    </section>
  )
}

export default function Meny() {
  const active = useActiveSection(SECTION_IDS)

  return (
    <>
      <PageHero
        image="/images/menu-hero.jpg"
        position="center 45%"
        eyebrow="Meny · Vinter"
        title={
          <>
            Säsongens <em>smaker</em>
          </>
        }
        lead="Menyn skiftar med årstiden och med det våra odlare, jägare och fiskare har att erbjuda. Berätta gärna om allergier, så anpassar vi."
      />

      <section className="section menu">
        <div className="container menu__grid">
          <aside className="menu__aside">
            <nav className="menu__nav" aria-label="Menykategorier">
              {SECTIONS.map((s, i) => (
                <a
                  key={s.id}
                  href={`#/meny?s=${s.id}`}
                  onClick={(e) => scrollToSection(e, s.id)}
                  className={`menu__nav-link ${active === s.id ? 'is-active' : ''}`}
                  aria-current={active === s.id ? 'true' : undefined}
                >
                  <span className="menu__nav-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="menu__nav-label link-line">{s.title}</span>
                </a>
              ))}
            </nav>
            <p className="menu__aside-note">
              Alla priser i kronor. Glutenfria och laktosfria alternativ finns till de flesta rätter.
            </p>
          </aside>

          <div className="menu__body">
            {FOOD.map((section) => (
              <MenuSection key={section.id} {...section}>
                <DishList items={section.items} />
              </MenuSection>
            ))}

            {/* Provningsmenyn */}
            <Reveal className="tasting">
              <div className="tasting__media">
                <img src="/images/tasting.jpg" alt="Fem vinglas på rad, från mousserande till rött" loading="lazy" />
              </div>
              <div className="tasting__frame">
                <p className="eyebrow">Varje kväll, hela bordet</p>
                <h2 className="tasting__title">Källarens provningsmeny</h2>
                <p className="script tasting__script">Låt köket välja</p>
                <p className="tasting__text">
                  Fem rätter som följer säsongen, med ett vin noga valt till varje. Serveras till hela sällskapet.
                </p>
                <div className="tasting__prices">
                  <div>
                    <span className="tasting__price">895</span>
                    <span className="eyebrow">Fem rätter</span>
                  </div>
                  <span className="tasting__divider" />
                  <div>
                    <span className="tasting__price">695</span>
                    <span className="eyebrow">Vinpaket</span>
                  </div>
                </div>
                <Link to="/boka-bord" className="btn btn--gold">
                  Boka provningsmenyn
                </Link>
              </div>
            </Reveal>

            {/* Vin */}
            <MenuSection
              id="vin"
              title="Vin på glas"
              script="Ur källaren"
              image={{ src: '/images/detail-cork.jpg', alt: 'Korkskruv, kork och en dammig vinflaska i levande ljus' }}
            >
              <Reveal className="wine__legend" aria-hidden="true">
                <span />
                <span>Glas</span>
                <span>Flaska</span>
              </Reveal>

              {WINE.map((g) => (
                <Reveal key={g.group} className="wine__group">
                  <h3 className="eyebrow wine__group-title">{g.group}</h3>
                  {g.items.map((w) => (
                    <div className="wine__row" key={w.name}>
                      <div>
                        <p className="wine__name">
                          {w.name} <span className="wine__year">{w.year}</span>
                        </p>
                        <p className="wine__origin">{w.origin}</p>
                      </div>
                      <span className="wine__price">{w.glass}</span>
                      <span className="wine__price">{w.bottle}</span>
                    </div>
                  ))}
                </Reveal>
              ))}

              <Reveal className="wine__more">
                <p>
                  Hela vinlistan med över 300 etiketter finns hos oss i källaren. Fråga vår sommelier, hon hittar
                  rätt flaska till kvällen.
                </p>
              </Reveal>
            </MenuSection>

            {/* Matbaren */}
            <MenuSection
              id="baren"
              title="Matbaren"
              script="Utan bokning"
              intro="Tolv platser vid den långa ekbardisken, öppen hela kvällen. Kom förbi för ett glas och något att plocka med. Platserna går till den som kommer först."
              image={{ src: '/images/bar.jpg', alt: 'Bardisk i ek med barstolar och levande ljus under valven' }}
            >
              <DishList items={BAR} />
            </MenuSection>

            {/* Afterwork */}
            <section id="afterwork" className="menu-section">
              <Reveal className="offer">
                <div className="offer__time">
                  <span className="eyebrow">Torsdag &amp; fredag</span>
                  <span className="offer__hours">16 – 19</span>
                </div>
                <div className="offer__body">
                  <h2 className="offer__title">
                    Afterwork <em>i källaren</em>
                  </h2>
                  <p>
                    Ett glas av veckans vin eller öl från Vadstena, med en tallrik småplock från köket. När
                    arbetsveckan går mot sitt slut och kvällen bara har börjat.
                  </p>
                  <div className="offer__price">
                    <span className="offer__amount">145</span>
                    <span className="eyebrow">Glas &amp; plock</span>
                  </div>
                </div>
              </Reveal>
            </section>

            {/* Avhämtning */}
            <MenuSection
              id="avhamtning"
              title="Avhämtning"
              script="Ta med källaren hem"
              intro={`Beställ på ${PLACE.phone} onsdag till söndag mellan 16 och 20, och hämta i baren. Rätterna packas så att de bara behöver värmas.`}
              image={{ src: '/images/takeaway.jpg', alt: 'Svarta avhämtningsaskar med guldsnöre och en vinflaska i papperspåse' }}
            >
              <DishList items={TAKEAWAY} />
            </MenuSection>
          </div>
        </div>
      </section>
    </>
  )
}
