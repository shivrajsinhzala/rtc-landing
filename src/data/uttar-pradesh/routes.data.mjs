/**
 * The 27 UPSRTC corridors. Only the pairing, the stands' phone numbers and the page links are
 * written here. Times, fares, bus classes, distance and boarding stands come from the portal
 * snapshot (portal.data.mjs), so refreshing that file refreshes every route page and card.
 *
 * Phone numbers: upsrtc.up.gov.in/en/page/helpline-directory, updated 18 Nov 2026. The number
 * shown is the desk of the stand most of the route's listed buses use.
 */
import { routeFacts, cityOf } from '../../lib/portal.mjs';

const DESK = {
  alambagh: ['Alambagh Bus Station, Lucknow', '8726005891', 'lucknow'],
  kaushambi: ['Kaushambi Bus Station', '0120-2988721', 'ghaziabad'],
  anandVihar: ['Anand Vihar Bus Station', '7290042649', 'ghaziabad'],
  saraiKaleKhan: ['Sarai Kale Khan Bus Station', '7290929464', 'ghaziabad'],
  ghaziabadOld: ['Ghaziabad Old Bus Station', '9711972860', 'ghaziabad'],
  agraIsbt: ['Agra ISBT', '9412803927', 'agra'],
  idgah: ['Idgah Bus Station, Agra', '9456981069', 'agra'],
  jhakarkati: ['Jhakarkati Bus Station, Kanpur', '8726005906', 'kanpur'],
  prayagraj: ['Prayagraj (Civil Lines desk)', '8726005896', 'prayagraj'],
  varanasi: ['Varanasi Cantt Bus Station', '8726005897', 'varanasi'],
  gorakhpur: ['Gorakhpur Bus Station', '9451063836', 'gorakhpur'],
  gorakhpurKachehri: ['Kachehri Bus Station, Gorakhpur', '0551-2500632', 'gorakhpur'],
  ayodhyaDham: ['Ayodhya Dham Bus Station', '7752951415', 'ayodhya'],
  meerut: ['Meerut Bus Station', '9412703103', 'meerut'],
  bareilly: ['Bareilly Satellite Bus Station', '6389149100', 'bareilly'],
  aligarh: ['Aligarh Satellite Bus Station', '7618466466', 'aligarh'],
  noida: ['Noida Bus Station', '0120-2507864', 'noida'],
  jaipur: ['Sindhi Camp Bus Stand, Jaipur', '0141-2207902', 'jaipur'],
};

// Road shown on the cards, both directions. General geography, not from the portal.
const ROAD = {
  'DELHI>LUCKNOW': 'Agra Expressway or Sitapur', 'AGRA>DELHI': 'Mathura or Yamuna Expressway', 'KANPUR>LUCKNOW': 'Unnao',
  'KANPUR>PRAYAGRAJ': 'Fatehpur', 'DELHI>GORAKHPUR': 'Agra Expressway', 'AYODHYA DHAM>LUCKNOW': 'Barabanki', 'DELHI>MEERUT': 'Modi Nagar or Meerut Expressway',
  'AGRA>JAIPUR': 'Bharatpur', 'BAREILLY SATELITE>NOIDA': 'Moradabad', 'AGRA>NOIDA': 'Yamuna Expressway', 'GHAZIABAD>MEERUT': 'Modi Nagar',
  'LUCKNOW>PRAYAGRAJ': 'Raebareli', 'GORAKHPUR>VARANASI CANT': 'Azamgarh or Ghazipur', 'ALIGARH SATELITE>DELHI': 'Khurja', 'GORAKHPUR>LUCKNOW': 'Ayodhya and Basti',
  'PRAYAGRAJ>VARANASI CANT': 'Handiya', 'AGRA>LUCKNOW': 'Agra-Lucknow Expressway', 'DELHI>KANPUR': 'Kannauj or Etah', 'LUCKNOW>VARANASI CANT': 'Sultanpur and Jaunpur',
};

// [portal origin, portal destination, origin desk, destination desk, options]
const PAIRS = [
  ['LUCKNOW', 'DELHI', 'alambagh', 'kaushambi'],
  ['DELHI', 'AGRA', 'saraiKaleKhan', 'agraIsbt'],
  ['LUCKNOW', 'KANPUR', 'alambagh', 'jhakarkati'],
  ['DELHI', 'VARANASI CANT', 'kaushambi', 'varanasi', { change: 'LUCKNOW' }],
  ['KANPUR', 'PRAYAGRAJ', 'jhakarkati', 'prayagraj'],
  ['DELHI', 'GORAKHPUR', 'kaushambi', 'gorakhpur'],
  ['LUCKNOW', 'AYODHYA DHAM', 'alambagh', 'ayodhyaDham'],
  ['DELHI', 'MEERUT', 'kaushambi', 'meerut'],
  ['AGRA', 'JAIPUR', 'idgah', 'jaipur'],
  ['NOIDA', 'BAREILLY SATELITE', 'noida', 'bareilly'],
  ['NOIDA', 'AGRA', 'noida', 'agraIsbt'],
  ['GHAZIABAD', 'MEERUT', 'ghaziabadOld', 'meerut'],
  ['LUCKNOW', 'PRAYAGRAJ', 'alambagh', 'prayagraj'],
  ['GORAKHPUR', 'VARANASI CANT', 'gorakhpur', 'varanasi'],
  ['DELHI', 'ALIGARH', 'anandVihar', 'aligarh'],
  ['LUCKNOW', 'GORAKHPUR', 'alambagh', 'gorakhpur'],
  ['GORAKHPUR', 'LUCKNOW', 'gorakhpur', 'alambagh'],
  ['VARANASI CANT', 'PRAYAGRAJ', 'varanasi', 'prayagraj'],
  ['PRAYAGRAJ', 'VARANASI CANT', 'prayagraj', 'varanasi'],
  ['LUCKNOW', 'AGRA', 'alambagh', 'agraIsbt'],
  ['AGRA', 'LUCKNOW', 'agraIsbt', 'alambagh'],
  ['AGRA', 'DELHI', 'agraIsbt', 'saraiKaleKhan'],
  ['KANPUR', 'LUCKNOW', 'jhakarkati', 'alambagh'],
  ['KANPUR', 'DELHI', 'jhakarkati', 'anandVihar'],
  ['LUCKNOW', 'VARANASI CANT', 'alambagh', 'varanasi'],
  ['VARANASI CANT', 'LUCKNOW', 'varanasi', 'alambagh'],
  ['AYODHYA DHAM', 'LUCKNOW', 'ayodhyaDham', 'alambagh'],
];

const slugify = (s) => s.toLowerCase().replace(/\s+/g, '-');

export const UP_ROUTES = PAIRS.map(([from, to, a, b, opt = {}]) => {
  const originCity = cityOf(from), destinationCity = cityOf(to);
  const id = `${slugify(originCity)}-to-${slugify(destinationCity)}`;
  const [originStandName, originStandPhone, originDepot] = DESK[a];
  const [destinationStandName, destinationStandPhone, destinationDepot] = DESK[b];
  let facts = routeFacts(from, to);
  let legs = null;
  if (!facts) {
    if (!opt.change) throw new Error(`No portal buses for ${from} > ${to}. Add { change } or drop the route.`);
    legs = [[from, opt.change], [opt.change, to]].map(([x, y]) => ({ from: cityOf(x), to: cityOf(y), ...routeFacts(x, y) }));
    const sum = (ac) => legs.reduce((n, l) => n + Math.min(...l.classes.filter((c) => c.ac === ac).map((c) => c.lo)), 0);
    facts = {
      portal: null, classes: [], distanceKm: legs[0].distanceKm + legs[1].distanceKm, durationHours: `Change at ${cityOf(opt.change)}`,
      frequency: `No direct bus listed, change at ${cityOf(opt.change)}`, firstBus: legs[0].firstBus, lastBus: legs[0].lastBus,
      fares: [{ type: 'Ordinary, both buses', price: `₹${sum(false).toLocaleString('en-IN')}` }, { type: 'AC, both buses', price: `₹${sum(true).toLocaleString('en-IN')}` }],
    };
  }
  return {
    id, slug: `${id}-bus-time-table`, stateId: 'uttar-pradesh', corporation: 'UPSRTC',
    originCity, destinationCity, fromKey: from, toKey: to,
    originDepotSlug: `${originDepot}-bus-station-contact-number`, originStandName, originStandPhone,
    destinationDepotSlug: `${destinationDepot}-bus-station-contact-number`,
    destinationDepotHref: `/${destinationDepot === 'jaipur' ? 'rajasthan' : 'uttar-pradesh'}/${destinationDepot}-bus-station-contact-number`, destinationStandName, destinationStandPhone,
    highway: legs ? cityOf(opt.change) : ROAD[[from, to].sort().join('>')], legs, ...facts,
    highlights: [], description: '',
  };
});
