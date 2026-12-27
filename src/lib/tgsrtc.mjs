/**
 * TGSRTC's booking portal snapshot. Keys are plain city names ("Hyderabad>Warangal"). Unlike the
 * UPSRTC and RSRTC portals this one gives a time at every boarding point, so `boards` holds the
 * first and last bus at each stand itself. The portal gives no distance, so pages show none.
 */
import { PORTAL } from '../data/telangana/portal.data.mjs';
import { makePortal } from './portal-core.mjs';

const id = (s) => s;
const NAMES = {
  'RAJADHANI': 'Rajadhani', 'SUPER LUXURY': 'Super Luxury', 'DELUXE': 'Deluxe', 'EXPRESS': 'Express', 'GARUDA PLUS': 'Garuda Plus',
  'E SUPER LUXURY': 'Electric Super Luxury', 'E GARUDA': 'Electric Garuda', 'METRO DELUXE DIST': 'Metro Deluxe',
};
const title = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());

/** "2+2, SUPER LUXURY, Non-AC" becomes "Super Luxury (non-AC)". */
export function classOf(t) {
  const kind = t.replace(/^\d\+\d,\s*/, '').replace(/,\s*(Non-AC|AC)$/, '').trim();
  const ac = isAC(t);
  if (/SLEEPER/.test(kind)) {
    const brand = /LAHARI/.test(kind) ? 'Lahari ' : '';
    return `${brand}${/SEATER/.test(kind) ? 'sleeper and seater' : 'sleeper'} (${ac ? 'AC' : 'non-AC'})`.replace(/^s/, 'S');
  }
  return `${NAMES[kind] || title(kind)} (${ac ? 'AC' : 'non-AC'})`;
}
export const isAC = (t) => !/Non-AC$/.test(t);

export const TGSRTC = makePortal(PORTAL, { cityOf: id, standOf: id, viaBetween: () => '', classOf, isAC });
export const { CHECKED, TRAVEL_DAY, pair, wasChecked, routeFacts, departuresFrom } = TGSRTC;
