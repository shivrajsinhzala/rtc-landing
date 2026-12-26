/**
 * RSRTC's booking portal snapshot. Keys are plain city names ("Jaipur>Delhi"). The portal does not
 * say which stand in a city a bus uses, so `boards` is empty. `vias` are stops that really lie
 * between the two cities, taken from each bus's own stop list.
 */
import { PORTAL } from '../data/rajasthan/portal.data.mjs';
import { makePortal } from './portal-core.mjs';

const TYPES = {
  'ORDINARY': 'Ordinary (non-AC)', 'EXPRESS': 'Express (non-AC)', 'SEMI DELUX': 'Semi Deluxe (non-AC)',
  'SLEEPER SEMI DELUX': 'Semi Deluxe sleeper (non-AC)', 'DELUX': 'Deluxe (non-AC)', 'AC DELUXE': 'AC Deluxe', 'AC SLEEPER': 'AC Sleeper',
  'SUPER LUXURY': 'Super Luxury (AC Volvo)', 'SUPER LUXURY LOW FARE': 'Super Luxury, low fare (AC)',
};
const title = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\bAc\b/g, 'AC');
const id = (s) => s;

export const RSRTC = makePortal(PORTAL, {
  cityOf: id, standOf: id, viaBetween: () => '',
  classOf: (t) => TYPES[t] || title(t),
  isAC: (t) => /^AC |^SUPER LUXURY|VOLVO|SCANIA/.test(t),
});
export const { CHECKED, TRAVEL_DAY, pair, wasChecked, routeFacts, departuresFrom } = RSRTC;
