import { useMemo, useState } from 'react'
import { Link } from '../router.jsx'
import { HoursList } from '../components/Footer.jsx'
import Ornament from '../components/Ornament.jsx'
import { OPENING, PLACE } from '../data.js'

const OCCASIONS = ['Ingen särskild', 'Födelsedag', 'Årsdag', 'Affärsmiddag', 'Provningsmenyn']

const weekday = new Intl.DateTimeFormat('sv-SE', { weekday: 'short' })
const month = new Intl.DateTimeFormat('sv-SE', { month: 'short' })
const longDate = new Intl.DateTimeFormat('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' })

const clean = (s) => s.replace('.', '')

// De kommande tre veckorna
function buildDays(count = 21) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return { date: d, key: d.toISOString().slice(0, 10), closed: !OPENING[d.getDay()] }
  })
}

// Bordsättningar var 30:e minut från öppning. Sista sittning 21.00 (19.00 på söndagar).
function buildSlots(date) {
  const h = OPENING[date.getDay()]
  if (!h) return []
  const start = parseInt(h.open, 10)
  const last = date.getDay() === 0 ? 19 : 21
  const slots = []
  for (let t = start; t <= last; t += 0.5) {
    const hh = Math.floor(t)
    slots.push(`${String(hh).padStart(2, '0')}.${t % 1 ? '30' : '00'}`)
  }
  return slots
}

// Låtsas att vissa tider är fullbokade, men alltid samma för samma datum
function isFull(dayKey, slot, guests) {
  let n = guests * 7
  for (const c of dayKey + slot) n = (n * 31 + c.charCodeAt(0)) % 9973
  return n % 4 === 0
}

export default function BokaBord() {
  const days = useMemo(() => buildDays(), [])
  const [guests, setGuests] = useState(2)
  const [dayKey, setDayKey] = useState(() => days.find((d) => !d.closed)?.key)
  const [time, setTime] = useState(null)
  const [occasion, setOccasion] = useState(OCCASIONS[0])
  const [form, setForm] = useState({ name: '', phone: '', email: '', note: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const day = days.find((d) => d.key === dayKey)
  const slots = day ? buildSlots(day.date) : []

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const pickDay = (d) => {
    if (d.closed) return
    setDayKey(d.key)
    setTime(null)
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!time) er.time = 'Välj en tid'
    if (!form.name.trim()) er.name = 'Fyll i ditt namn'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Fyll i en giltig e-post'
    if (form.phone.replace(/\D/g, '').length < 7) er.phone = 'Fyll i ditt telefonnummer'
    setErrors(er)
    if (Object.keys(er).length === 0) {
      setDone(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const summary = day && `${guests} ${guests === 1 ? 'gäst' : 'gäster'} · ${longDate.format(day.date)}${time ? ` · ${time}` : ''}`

  return (
    <section className="booking">
      {/* ---------- Vänster: bild och info ---------- */}
      <aside className="booking__aside">
        <div className="booking__media" aria-hidden="true" />
        <div className="booking__shade" aria-hidden="true" />
        <div className="booking__info">
          <p className="script booking__script">Välkommen</p>
          <h1 className="display booking__title">
            Boka <em>bord</em>
          </h1>
          <p className="booking__lead">
            Vi håller ditt bord i femton minuter. För sällskap över åtta personer eller för att hyra hela källaren,
            ring oss på {PLACE.phone}.
          </p>

          <div id="oppettider" className="booking__hours">
            <p className="eyebrow">Öppettider</p>
            <HoursList />
            <p className="booking__kitchen">Köket stänger två timmar före stängning.</p>
          </div>

          <div className="booking__contact">
            <span>{PLACE.full}</span>
            <span>{PLACE.email}</span>
          </div>
        </div>
      </aside>

      {/* ---------- Höger: formulär ---------- */}
      <div className="booking__main">
        {done ? (
          <div className="confirm">
            <Ornament />
            <p className="script confirm__script">Varmt välkommen</p>
            <h2 className="display confirm__title">
              Ditt bord är <em>bokat</em>
            </h2>
            <dl className="confirm__details">
              <div>
                <dt className="eyebrow">Datum</dt>
                <dd>{longDate.format(day.date)}</dd>
              </div>
              <div>
                <dt className="eyebrow">Tid</dt>
                <dd>{time}</dd>
              </div>
              <div>
                <dt className="eyebrow">Sällskap</dt>
                <dd>
                  {guests} {guests === 1 ? 'gäst' : 'gäster'}
                </dd>
              </div>
              {occasion !== OCCASIONS[0] && (
                <div>
                  <dt className="eyebrow">Tillfälle</dt>
                  <dd>{occasion}</dd>
                </div>
              )}
            </dl>
            <p className="confirm__text">
              En bekräftelse är på väg till {form.email}. Vi ser fram emot att ta emot dig, {form.name.split(' ')[0]}.
            </p>
            <div className="confirm__actions">
              <Link to="/meny" className="btn btn--outline">
                Se menyn <span className="btn__arrow" />
              </Link>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setDone(false)
                  setTime(null)
                }}
              >
                Gör en ny bokning <span className="btn__arrow" />
              </button>
            </div>
          </div>
        ) : (
          <form className="book-form" onSubmit={submit} noValidate>
            {/* Steg 1: gäster */}
            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__num">01</span> Antal gäster
              </legend>
              <div className="guests">
                <button
                  type="button"
                  className="control guests__btn"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  disabled={guests <= 1}
                  aria-label="Färre gäster"
                >
                  –
                </button>
                <output className="guests__value" aria-live="polite">
                  {guests}
                  <span>{guests === 1 ? 'gäst' : 'gäster'}</span>
                </output>
                <button
                  type="button"
                  className="control guests__btn"
                  onClick={() => setGuests((g) => Math.min(8, g + 1))}
                  disabled={guests >= 8}
                  aria-label="Fler gäster"
                >
                  +
                </button>
              </div>
            </fieldset>

            {/* Steg 2: datum */}
            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__num">02</span> Datum
              </legend>
              <div className="days" role="radiogroup" aria-label="Välj datum">
                {days.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    role="radio"
                    aria-checked={d.key === dayKey}
                    disabled={d.closed}
                    className={`control day ${d.key === dayKey ? 'is-selected' : ''}`}
                    onClick={() => pickDay(d)}
                  >
                    <span className="day__weekday">{clean(weekday.format(d.date))}</span>
                    <span className="day__num">{d.date.getDate()}</span>
                    <span className="day__month">{d.closed ? 'Stängt' : clean(month.format(d.date))}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Steg 3: tid */}
            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__num">03</span> Tid
                {errors.time && <span className="field__error">{errors.time}</span>}
              </legend>
              <div className="slots" role="radiogroup" aria-label="Välj tid">
                {slots.map((s) => {
                  const full = isFull(dayKey, s, guests)
                  return (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={time === s}
                      disabled={full}
                      className={`control slot ${time === s ? 'is-selected' : ''}`}
                      onClick={() => {
                        setTime(s)
                        setErrors((er) => ({ ...er, time: undefined }))
                      }}
                    >
                      {s}
                      {full && <span className="slot__full">Fullt</span>}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* Steg 4: tillfälle */}
            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__num">04</span> Firar ni något?
              </legend>
              <div className="chips">
                {OCCASIONS.map((o) => (
                  <button
                    key={o}
                    type="button"
                    className={`control chip ${occasion === o ? 'is-selected' : ''}`}
                    aria-pressed={occasion === o}
                    onClick={() => setOccasion(o)}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Steg 5: uppgifter */}
            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__num">05</span> Dina uppgifter
              </legend>
              <div className="fields">
                <Field label="Namn" value={form.name} onChange={update('name')} error={errors.name} autoComplete="name" />
                <Field label="Telefon" type="tel" value={form.phone} onChange={update('phone')} error={errors.phone} autoComplete="tel" />
                <Field label="E-post" type="email" value={form.email} onChange={update('email')} error={errors.email} autoComplete="email" wide />
                <Field label="Allergier eller önskemål" value={form.note} onChange={update('note')} textarea wide />
              </div>
            </fieldset>

            <div className="book-form__footer">
              <p className="book-form__summary">{summary}</p>
              <button type="submit" className="btn btn--gold">
                Bekräfta bokning
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({ label, error, textarea, wide, ...props }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <label className={`field ${wide ? 'field--wide' : ''} ${error ? 'has-error' : ''} ${props.value ? 'has-value' : ''}`}>
      <Tag className="field__input" placeholder=" " rows={textarea ? 3 : undefined} {...props} />
      <span className="field__label">{label}</span>
      {error && <span className="field__error">{error}</span>}
    </label>
  )
}
