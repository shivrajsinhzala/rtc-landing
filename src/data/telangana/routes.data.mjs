/**
 * TGSRTC corridors. Only the pairing, desks and notes are written here. Times, fares, bus types and
 * boarding stands come from the portal snapshot (portal.data.mjs), so refreshing that file refreshes
 * every route page and card. Desks: TGSRTC's contact page, see depots.data.mjs.
 */
import { routeFacts, wasChecked } from '../../lib/tgsrtc.mjs';

const own = (slug) => `/telangana/${slug}-bus-station-contact-number`;
// [stand name, number, page]. Cities outside Telangana have no TGSRTC desk on its contact page.
const DESK = {
  Hyderabad: ['MGBS, Hyderabad', '9959226257', own('hyderabad')],
  Warangal: ['Hanamkonda Bus Station', '7382926136', own('warangal')],
  Nizamabad: ['Nizamabad Bus Station', '9959226022', own('nizamabad')],
  Karimnagar: ['Karimnagar Bus Station', '9959225931', own('karimnagar')],
  Khammam: ['Khammam Old Bus Station', '9959225979', own('khammam')],
  Nalgonda: ['Nalgonda Bus Station', '9490053652', own('nalgonda')],
  Mahabubnagar: ['Mahabubnagar Bus Station', '9959226295', own('mahabubnagar')],
  Adilabad: ['Adilabad Bus Station', '8331033707', own('adilabad')],
  Ramagundam: ['Godavarikhani Bus Station', '9441335701', own('ramagundam')],
  Suryapet: ['Suryapet Bus Station', '7382943819', own('suryapet')],
  Mancherial: ['Mancherial Bus Station', '8331033700', own('mancherial')],
  Siddipet: ['Siddipet Bus Station', '9491510310', own('siddipet')],
  Miryalaguda: ['Miryalaguda Bus Station', '9063159818', own('miryalaguda')],
  Vijayawada: [null, null, '/andhra-pradesh/vijayawada-bus-station-contact-number'],
  Tirupati: [null, null, '/andhra-pradesh/tirupati-bus-station-contact-number'],
  Visakhapatnam: [null, null, '/andhra-pradesh/visakhapatnam-bus-station-contact-number'],
  Guntur: [null, null, '/andhra-pradesh/guntur-bus-station-contact-number'],
  Kurnool: [null, null, '/andhra-pradesh/kurnool-bus-station-contact-number'],
  Bengaluru: [null, null, '/karnataka/bengaluru-bus-station-contact-number'],
  Shirdi: [null, null, '/maharashtra/shirdi-bus-station-contact-number'],
  Srisailam: [null, null, null],
};
const OUTSIDE = ['Vijayawada', 'Tirupati', 'Visakhapatnam', 'Guntur', 'Kurnool', 'Bengaluru', 'Shirdi', 'Srisailam'];
const JBS = ['JBS, Secunderabad', '040-27802203'];

const PAIRS = [
  ['Hyderabad', 'Warangal'], ['Warangal', 'Hyderabad'], ['Hyderabad', 'Vijayawada'], ['Hyderabad', 'Karimnagar'], ['Karimnagar', 'Hyderabad'],
  ['Hyderabad', 'Nizamabad'], ['Nizamabad', 'Hyderabad'], ['Hyderabad', 'Khammam'], ['Khammam', 'Hyderabad'], ['Hyderabad', 'Bengaluru'],
  ['Hyderabad', 'Tirupati'], ['Hyderabad', 'Srisailam'], ['Hyderabad', 'Mahabubnagar'], ['Hyderabad', 'Nalgonda'], ['Hyderabad', 'Suryapet'],
  ['Hyderabad', 'Adilabad'], ['Hyderabad', 'Ramagundam'], ['Hyderabad', 'Mancherial'], ['Hyderabad', 'Siddipet'], ['Hyderabad', 'Miryalaguda'],
  ['Hyderabad', 'Visakhapatnam'], ['Hyderabad', 'Guntur'], ['Hyderabad', 'Kurnool'], ['Hyderabad', 'Shirdi'],
  ['Warangal', 'Karimnagar'], ['Warangal', 'Khammam'], ['Karimnagar', 'Nizamabad'],
];

export const TG_ROUTES = PAIRS.map(([from, to]) => {
  const facts = routeFacts(from, to);
  const id = `${from}-to-${to}`.toLowerCase();
  if (!facts) {
    // Searched, but nothing on sale: these roads are served by buses you pay for on board
    if (!wasChecked(from, to)) throw new Error(`${from} > ${to} is not in the snapshot.`);
    return {
      id, slug: `${id}-bus-time-table`, stateId: 'telangana', corporation: 'TGSRTC', localOnly: true,
      originCity: from, destinationCity: to, originDepotSlug: '', originDepotHref: DESK[from][2], originStandName: DESK[from][0], originStandPhone: DESK[from][1],
      destinationDepotSlug: '', destinationDepotHref: DESK[to][2], destinationStandName: DESK[to][0], destinationStandPhone: DESK[to][1],
      highway: '', legs: null, distanceKm: null, durationHours: 'Local road', frequency: 'Not sold online', firstBus: 'ask the stand', lastBus: 'ask the stand', fares: [], classes: [], highlights: [], description: '',
    };
  }
  // Call the Hyderabad stand that most of these buses use
  const top = facts.portal.boards[0]?.[0] || '';
  const [originStandName, originStandPhone] = from === 'Hyderabad' && /^JBS/.test(top) ? JBS : DESK[from];
  const [destinationStandName, destinationStandPhone, destinationDepotHref] = DESK[to];
  const notes = [];
  if (from === 'Ramagundam' || to === 'Ramagundam') notes.push('TGSRTC lists Ramagundam under the name Godavarikhani, so search for that when you book');
  if (!OUTSIDE.includes(to)) notes.push('Women can travel free within Telangana on Palle Velugu and Express buses under the Maha Lakshmi scheme, so ask at the stand about those buses');
  return {
    id: id === 'hyderabad-to-bengaluru' ? 'hyderabad-to-bengaluru-tg' : id, slug: `${id}-bus-time-table`, stateId: 'telangana', corporation: 'TGSRTC',
    originCity: from, destinationCity: to, fromKey: from, toKey: to,
    originDepotSlug: '', originDepotHref: DESK[from][2], originStandName, originStandPhone,
    destinationDepotSlug: '', destinationDepotHref, destinationStandName, destinationStandPhone,
    boardNote: notes.length ? `${notes.join('. ')}.` : '',
    highway: '', legs: null, ...facts, highlights: [], description: '',
    frequency: `${facts.portal.n} to book online`,
    localNote: OUTSIDE.includes(to) ? '' : 'These are the buses you can book online. Express and local buses, where you pay on the bus, are not counted.',
  };
});
