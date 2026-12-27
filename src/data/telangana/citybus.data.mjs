/**
 * Hyderabad city bus pages. Data: TGSRTC's GTFS file (September 2026), built by
 * scripts/telangana/citybus.py. Use on this site was cleared by TGSRTC's open data team, as
 * confirmed by the owner on 28 December 2026. Keep the attribution line on every page.
 * Times are minutes after midnight; trips from midnight to 2:30 AM belong to the previous day.
 */
import DATA from './hyderabad-city-bus.json' with { type: 'json' };

export const ATTRIBUTION = 'Contains data provided by Telangana State Road Transport Corporation (TGSRTC).';
export const DATA_MONTH = 'September 2026';
export const HUB = '/telangana/hyderabad-city-bus';
export const hrefOf = (r) => `${HUB}/${r.slug}-bus-route-timings`;
export const clock = (m) => { const h = Math.floor(m / 60) % 24; return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
export const short = (n) => n.replace(/, Secunderabad$|, Gowliguda$/, '').replace(/ \(Blue Sea Cafe\)/, '').replace(/ Railway Station$| Bus Station$| Bus Terminal$| Bus Stand$| Terminal$/, '');
/** Typical gap in minutes between buses that leave from hour a to hour b. */
export const gap = (dep, a, b) => { const n = dep.filter((m) => m >= a * 60 && m < b * 60).length; return n ? Math.max(1, Math.round(((b - a) * 60) / n)) : null; };
export const BUSES = DATA;
const at = new Map();
for (const r of DATA) for (const s of new Set(r.dirs.flatMap((d) => d.stops.map((x) => x[0])))) at.set(s, [...(at.get(s) || []), r]);
/** The other listed buses that stop at a place of the same name. */
export const alsoAt = (stop, r) => (at.get(stop) || []).filter((x) => x.no !== r.no);
export const STOPS = at;
