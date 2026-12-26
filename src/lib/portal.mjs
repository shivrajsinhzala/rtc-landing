/**
 * Reads the snapshot of UPSRTC's own booking portal (src/data/uttar-pradesh/portal.data.mjs)
 * and turns it into page-ready facts. Nothing is estimated here: a pair the portal did not
 * return is simply absent, and pages have to cope with that.
 */
import { PORTAL } from '../data/uttar-pradesh/portal.data.mjs';
import { makePortal } from './portal-core.mjs';

export { clock, span, rupees, typicalHours } from './portal-core.mjs';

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

export const UPSRTC = makePortal(PORTAL, { cityOf, standOf, classOf, isAC, viaBetween });
export const { CHECKED, TRAVEL_DAY, pair, wasChecked, fareRange, departuresFrom, routeFacts } = UPSRTC;
