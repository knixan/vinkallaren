// Gemensamma uppgifter, så att adress och öppettider stämmer på alla sidor.
// Påhittade uppgifter för mockupen.

export const PLACE = {
  town: 'Vadstena',
  street: 'Storgatan 14',
  zip: '592 30 Vadstena',
  full: 'Storgatan 14, Vadstena',
  phone: '0143 – 10 20 30',
  email: 'bord@vinkallaren.se',
  jobs: 'jobb@vinkallaren.se',
}

// Index = getDay(): 0 söndag … 6 lördag. null = stängt.
export const OPENING = [
  { open: '16.00', close: '21.00' }, // sön
  null, // mån
  null, // tis
  { open: '17.00', close: '23.00' }, // ons
  { open: '16.00', close: '23.00' }, // tor
  { open: '16.00', close: '01.00' }, // fre
  { open: '17.00', close: '01.00' }, // lör
]

export const HOURS = [
  { days: 'Måndag – Tisdag', time: 'Stängt' },
  { days: 'Onsdag', time: '17.00 – 23.00' },
  { days: 'Torsdag', time: '16.00 – 23.00' },
  { days: 'Fredag', time: '16.00 – 01.00' },
  { days: 'Lördag', time: '17.00 – 01.00' },
  { days: 'Söndag', time: '16.00 – 21.00' },
]

export function todayStatus(date = new Date()) {
  const h = OPENING[date.getDay()]
  return h ? `Öppet idag ${h.open} – ${h.close}` : 'Stängt idag · Välkommen onsdag'
}

// Den lilla menyn högst upp
export const QUICK_LINKS = [
  { to: '/meny?s=baren', label: 'Matbaren' },
  { to: '/meny?s=afterwork', label: 'Afterwork' },
  { to: '/meny?s=avhamtning', label: 'Avhämtning' },
  { to: '/boka-bord?s=oppettider', label: 'Öppettider' },
  { to: '/om-oss?s=jobba', label: 'Jobba hos oss' },
]
