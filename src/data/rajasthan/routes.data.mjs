/**
 * RSRTC corridors. Only the pairing, desks and notes are written here. Times, fares, bus types,
 * distance and stops come from the portal snapshot (portal.data.mjs), so refreshing that file
 * refreshes every route page and card. Desks: RSRTC's enquiry lists, see depots.data.mjs.
 */
import { routeFacts } from '../../lib/rsrtc.mjs';

const own = (slug) => `/rajasthan/${slug}-bus-station-contact-number`;
// [stand name, number, page]
const DESK = {
  Jaipur: ['Sindhi Camp, Jaipur', '0141-2207902', own('jaipur')],
  Delhi: ['Sarai Kale Khan, Delhi (RSRTC desk)', '08905997239', '/delhi/sarai-kale-khan-bus-station-contact-number'],
  Agra: ['Agra Volvo stand (RSRTC desk)', '0562-2420228', '/uttar-pradesh/agra-bus-station-contact-number'],
  Jodhpur: ['Jodhpur Central Bus Stand', '0291-2544686', own('jodhpur')],
  Udaipur: ['Udaipole, Udaipur', '0294-2484191', own('udaipur')],
  Ajmer: ['Ajmer Central Bus Stand', '0145-2429398', own('ajmer')],
  Kota: ['Kota Bus Stand', '0744-2451020', own('kota')],
  Bikaner: ['Bikaner Central Bus Stand', '0151-2523800', own('bikaner')],
  Alwar: ['Alwar Central Bus Stand', '0144-2334984', own('alwar')],
  Jaisalmer: ['Jaisalmer Bus Stand', '02992-251541', own('jaisalmer')],
  'Mount Abu': ['Mount Abu Bus Station', '02974-235434', own('mount-abu')],
};
// Sindhi Camp has a desk for each platform. Only cities RSRTC's list names are here.
const SINDHI_CAMP = { Delhi: ['0141-2207906', 3], Alwar: ['0141-2207906', 3], Kota: ['0141-2207906', 3], Ajmer: ['0141-2207907', 1], Jodhpur: ['0141-2207907', 1], Bikaner: ['0141-2207914', 4], Agra: ['0141-2207912', 5] };
const DELHI_NOTE = 'In Delhi, RSRTC lists its Sarai Kale Khan desk for express buses, and counter 5 at ISBT Kashmere Gate (08905997238) for deluxe, Volvo and express buses';

const PAIRS = [
  ['Jaipur', 'Delhi'], ['Delhi', 'Jaipur'], ['Jaipur', 'Jodhpur'], ['Jaipur', 'Udaipur'], ['Jaipur', 'Ajmer'], ['Jaipur', 'Kota'],
  ['Delhi', 'Udaipur'], ['Jaipur', 'Bikaner'], ['Agra', 'Jaipur'], ['Jodhpur', 'Udaipur'], ['Ajmer', 'Jaipur'], ['Jodhpur', 'Jaipur'],
  ['Kota', 'Jaipur'], ['Bikaner', 'Jaipur'], ['Jaipur', 'Alwar'], ['Alwar', 'Jaipur'], ['Jodhpur', 'Jaisalmer'], ['Udaipur', 'Mount Abu'],
];

const slugify = (s) => s.toLowerCase().replace(/\s+/g, '-');

export const RJ_ROUTES = PAIRS.map(([from, to]) => {
  const facts = routeFacts(from, to);
  if (!facts) throw new Error(`No portal buses for ${from} > ${to}. Drop the route or refresh the snapshot.`);
  const id = `${slugify(from)}-to-${slugify(to)}`;
  const [originStandName, originDeskPhone, originDepotHref] = DESK[from];
  const [destinationStandName, destinationStandPhone, destinationDepotHref] = DESK[to];
  const platform = from === 'Jaipur' && SINDHI_CAMP[to];
  const notes = [];
  if (platform) notes.push(`RSRTC's enquiry list puts ${to} buses at Platform ${platform[1]} of Sindhi Camp, phone ${platform[0]}`);
  if (from === 'Delhi' || to === 'Delhi') notes.push(DELHI_NOTE);
  if (id === 'alwar-to-jaipur') notes.push('We could not read the fares of 6 of these 53 buses, so check the portal for the exact fare');
  return {
    id, slug: `${id}-bus-time-table`, stateId: 'rajasthan', corporation: 'RSRTC',
    originCity: from, destinationCity: to, fromKey: from, toKey: to,
    originDepotSlug: '', originDepotHref, originStandName, originStandPhone: platform ? platform[0] : originDeskPhone,
    destinationDepotSlug: '', destinationDepotHref, destinationStandName, destinationStandPhone,
    boardNote: notes.length ? `${notes.join('. ')}.` : '',
    highway: facts.portal.road, legs: null, ...facts, highlights: [], description: '',
  };
});
