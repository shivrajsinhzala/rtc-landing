/**
 * Reads the snapshot of UPSRTC's own booking portal (src/data/uttar-pradesh/portal.data.mjs)
 * and turns it into page-ready facts. Nothing is estimated here: a pair the portal did not
 * return is simply absent, and pages have to cope with that.
 */
import { PORTAL } from '../data/uttar-pradesh/portal.data.mjs';

/** Portal search names → the name people use. */
const CITY = {
  'VARANASI CANT': 'Varanasi', 'AYODHYA DHAM': 'Ayodhya', 'BAREILLY SATELITE': 'Bareilly',
  'ALIGARH SATELITE': 'Aligarh', 'FATEHPUR BUS STATION': 'Fatehpur', 'AZAMGARH BUS STATION': 'Azamgarh',
  'ETAWAH BUS STATION': 'Etawah', 'MUZAFFAR NAGAR': 'Muzaffarnagar',
  'BULANDSHAHR NEW BUS STAND': 'Bulandshahr',
};
const STAND = {
  'A S MAJ S KHAN JHAKARKATI': 'Jhakarkati', 'KAUSHAMBI BUS STATION': 'Kaushambi', 'ANAND VIHAR': 'Anand Vihar',
  'IDGAAH': 'Idgah', 'BIJLIGHAR': 'Bijli Ghar', 'AGRA ISBT': 'Agra ISBT', 'PRAYAGRAJ VIDYA VAHINI': 'Vidya Vahini',
  'ZEROROAD BUS STATION': 'Zero Road', 'KACHEHRI BUS STATION GKP': 'Kachehri', 'PARICHOWK': 'Pari Chowk',
  'VARANASI CANT': 'Varanasi Cantt', 'BAREILLY SATELITE': 'Bareilly Satellite', 'ALIGARH SATELITE': 'Aligarh Satellite',
  'BULANDSHAHR NEW BUS STAND': 'Bulandshahr New Bus Stand', 'MUZAFFAR NAGAR': 'Muzaffarnagar', 'BULANDSHAHR': 'Bulandshahr (other stop)', 'RAWATPUR BUS STATION': 'Rawatpur',
};
const title = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
export const cityOf = (k) => CITY[k] || title(k);
export const standOf = (k) => STAND[k] || title(k.replace(/ BUS STATION$/, '')).replace(/Satelite/, 'Satellite');

export function classOf(t) {
  if (t === 'NON AC ORDINARY') return 'Ordinary (non-AC)';
  if (t === 'NON AC RAJDHANI') return 'Rajdhani (non-AC)';
  const size = (/([23])X([23])/.exec(t) || []).slice(1).join('x');
  const kind = /VOLVO/.test(t) ? 'AC Volvo' : /PINK/.test(t) ? 'AC Pink Express' : /ELECTRIC/.test(t) ? 'AC Electric Janrath'
    : /SHATABDI/.test(t) ? 'AC Shatabdi' : /PREMIUM/.test(t) ? 'AC Premium Janrath' : /JANRATH/.test(t) ? 'AC Janrath' : title(t).replace(/\bAc\b/g, 'AC').replace(/^Non AC/, 'Non-AC');
  return size ? `${kind} ${size}` : kind;
}
export const isAC = (t) => !t.startsWith('NON AC');

export const clock = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
export const span = (min) => { const h = Math.floor(min / 60), m = min % 60; return h ? (m ? `${h} h ${m} min` : `${h} h`) : `${m} min`; };
export const rupees = (lo, hi) => (hi == null || lo === hi ? `₹${lo.toLocaleString('en-IN')}` : `₹${lo.toLocaleString('en-IN')} to ₹${hi.toLocaleString('en-IN')}`);
/** The median timetabled journey, to the half hour. The portal's extremes include data slips. */
export const typicalHours = (p) => `About ${Math.round((p.min[1] / 60) * 2) / 2} hrs`;

/**
 * The portal's "Via" describes the bus's whole trip, so a Lucknow to Kanpur bus that began in
 * Basti says "Basti". Only places that lie between the two cities are shown.
 */
const BETWEEN = {
  'DELHI>LUCKNOW': ['Agra Expressway', 'Sitapur', 'Bangarmau'], 'AGRA>DELHI': ['Yamuna Expressway', 'Koshi'],
  'AGRA>LUCKNOW': ['Agra Expressway'], 'KANPUR>PRAYAGRAJ': ['Fatehpur'], 'DELHI>GORAKHPUR': ['Agra Expressway'],
  'DELHI>MEERUT': ['Modi Nagar', 'Meerut Expressway'], 'GHAZIABAD>MEERUT': ['Modi Nagar'], 'AGRA>JAIPUR': ['Balaji'],
  'BAREILLY SATELITE>NOIDA': ['Moradabad'], 'AGRA>NOIDA': ['Yamuna Expressway'], 'LUCKNOW>PRAYAGRAJ': ['Raebareli'],
  'GORAKHPUR>VARANASI CANT': ['Azamgarh', 'Ghazipur'], 'GORAKHPUR>LUCKNOW': ['Ayodhya', 'Basti'],
  'PRAYAGRAJ>VARANASI CANT': ['Handiya'], 'LUCKNOW>VARANASI CANT': ['Sultanpur', 'Jaunpur'], 'DELHI>KANPUR': ['Kannauj', 'Etah'],
  'AZAMGARH BUS STATION>LUCKNOW': ['Purvanchal Expressway'], 'BAREILLY SATELITE>LUCKNOW': ['Sitapur', 'Shahjahanpur'],
};
export function viaBetween(from, to, text) {
  const ok = BETWEEN[[from, to].sort().join('>')] || [];
  return (text || '').split(' or ').filter((v) => ok.includes(v)).join(' or ');
}

export const CHECKED = PORTAL.checked;
export const TRAVEL_DAY = PORTAL.travelDay;
export const pair = (from, to) => { const p = PORTAL.pairs[`${from}>${to}`]; return p && p.n > 0 ? p : null; };
export const wasChecked = (from, to) => Boolean(PORTAL.pairs[`${from}>${to}`]);

export const fareRange = (p, ac) => {
  const c = p.classes.filter(([t]) => isAC(t) === ac);
  return c.length ? [Math.min(...c.map((x) => x[2])), Math.max(...c.map((x) => x[3]))] : null;
};

/** Every checked destination from a portal origin, optionally only what boards at one stand. */
export function departuresFrom(from, board) {
  return Object.entries(PORTAL.pairs)
    .filter(([k, p]) => k.startsWith(`${from}>`) && p.n > 0)
    .map(([k, p]) => {
      const to = k.split('>')[1];
      if (!board) return { to, n: p.n, first: p.first, last: p.last, ord: fareRange(p, false)?.[0] ?? null, ac: fareRange(p, true)?.[0] ?? null, boards: p.boards, min: p.min };
      const b = p.boards.find((x) => x[0] === board);
      return b && { to, n: b[1], first: b[2], last: b[3], ord: b[4], ac: b[5], via: viaBetween(from, to, b[6]), boards: [b], min: p.min };
    })
    .filter(Boolean)
    .sort((a, b) => b.n - a.n);
}

/** Shape the shared route cards and tables expect, filled only from the snapshot. */
export function routeFacts(from, to) {
  const p = pair(from, to);
  if (!p) return null;
  const byName = new Map();
  for (const [t, n, lo, hi] of p.classes) {
    const k = classOf(t), e = byName.get(k);
    byName.set(k, e ? { type: k, ac: isAC(t), n: e.n + n, lo: Math.min(e.lo, lo), hi: Math.max(e.hi, hi) } : { type: k, ac: isAC(t), n, lo, hi });
  }
  const classes = [...byName.values()].sort((a, b) => a.lo - b.lo || a.ac - b.ac);
  return {
    portal: p, classes, distanceKm: Math.round(p.km[1]), durationHours: typicalHours(p),
    frequency: `${p.n} buses a day`, firstBus: clock(p.first), lastBus: clock(p.last),
    fares: classes.map((c) => ({ type: c.type, price: `₹${c.lo.toLocaleString('en-IN')}` })),
  };
}
