/**
 * Turns a route's published service pattern (first bus, last bus, frequency, duration) into
 * reader-friendly derived facts: departures by time of day, arrival estimates, fare per km.
 * Nothing here invents a timetable: every number is computed from the route record, and pages
 * label the output as indicative.
 */

/** '04:00 AM' → 240, '00:15 AM' → 15, '11:55 PM' → 1435. Returns null when unparseable. */
export function parseClock(s) {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(s || '').trim());
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === 'PM') h += 12;
  return h * 60 + Number(m[2]);
}

/** 240 → '4:00 AM'. Wraps past midnight. */
export function formatClock(min) {
  const t = ((Math.round(min) % 1440) + 1440) % 1440;
  const h24 = Math.floor(t / 60);
  const mm = String(t % 60).padStart(2, '0');
  const ap = h24 < 12 ? 'AM' : 'PM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mm} ${ap}`;
}

/** 'Every 15–20 mins' → { min: 15, max: 20 }; 'Hourly …' → 60; 'Every 1–2 hrs' → 60–120. */
export function parseFrequency(s) {
  const t = String(s || '').toLowerCase();
  if (t.startsWith('hourly')) return { min: 60, max: 60 };
  const m = /every\s+(\d+)(?:\s*[–-]\s*(\d+))?\s*(mins?|hrs?|hr)/.exec(t);
  if (!m) return null;
  const mult = m[3].startsWith('h') ? 60 : 1;
  const a = Number(m[1]) * mult;
  const b = (m[2] ? Number(m[2]) : Number(m[1])) * mult;
  return { min: a, max: b };
}

/** '5 - 5.5 hrs' → { min: 300, max: 330 }. */
export function parseDuration(s) {
  const m = /([\d.]+)(?:\s*[–-]\s*([\d.]+))?\s*hrs?/i.exec(String(s || ''));
  if (!m) return null;
  const a = Math.round(Number(m[1]) * 60);
  const b = Math.round(Number(m[2] || m[1]) * 60);
  return { min: a, max: b };
}

export const priceNumber = (p) => {
  const n = Number(String(p || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : null;
};

const BANDS = [
  { id: 'early', label: 'Early morning', from: 0, to: 6 * 60 },
  { id: 'morning', label: 'Morning', from: 6 * 60, to: 12 * 60 },
  { id: 'afternoon', label: 'Afternoon', from: 12 * 60, to: 17 * 60 },
  { id: 'evening', label: 'Evening', from: 17 * 60, to: 21 * 60 },
  { id: 'night', label: 'Night', from: 21 * 60, to: 24 * 60 },
];

/**
 * Builds the derived schedule for a route, or null when the record lacks a usable pattern.
 * 24x7 corridors and services whose last bus is after midnight are handled by unrolling the
 * service day from the first bus forward.
 */
export function deriveSchedule(route) {
  const first = parseClock(route.firstBus);
  let last = parseClock(route.lastBus);
  const freq = parseFrequency(route.frequency);
  const dur = parseDuration(route.durationHours);
  if (first == null || last == null || !freq || !dur) return null;
  const allDay = /24x7/i.test(route.frequency);
  if (last <= first) last += 1440; // service day crosses midnight
  const step = freq.max; // conservative: the longer gap, so counts are never overstated
  const departures = [];
  for (let t = first; t <= last && departures.length < 400; t += step) departures.push(t);
  if (departures.length === 0) return null;

  const bands = BANDS.map((b) => {
    const inBand = departures.filter((t) => {
      const d = t % 1440;
      return d >= b.from && d < b.to;
    });
    if (!inBand.length) return null;
    return {
      ...b,
      count: inBand.length,
      firstDep: inBand[0],
      lastDep: inBand[inBand.length - 1],
      arriveFrom: inBand[0] + dur.min,
      arriveTo: inBand[inBand.length - 1] + dur.max,
    };
  }).filter(Boolean);

  const avgMinutes = (dur.min + dur.max) / 2;
  const speed = route.distanceKm && avgMinutes ? Math.round(route.distanceKm / (avgMinutes / 60)) : null;
  const overnight = (last % 1440) >= 21 * 60 || (last % 1440) < 4 * 60 || allDay;
  const firstArrival = { from: first + dur.min, to: first + dur.max };
  const lastArrival = { from: last + dur.min, to: last + dur.max };
  const lastArrivesNextDay = lastArrival.to >= 1440 && (last % 1440) + dur.max >= 1440;

  const fares = (route.fares || [])
    .map((f) => ({ type: f.type, price: f.price, value: priceNumber(f.price) }))
    .filter((f) => f.value);
  const perKm = fares.map((f) => ({ ...f, perKm: route.distanceKm ? f.value / route.distanceKm : null }));
  const cheapest = fares.length ? fares.reduce((a, b) => (b.value < a.value ? b : a)) : null;
  const dearest = fares.length ? fares.reduce((a, b) => (b.value > a.value ? b : a)) : null;

  return {
    first, last, step, freq, dur, allDay, overnight, speed,
    departures, approxDaily: departures.length, bands,
    firstArrival, lastArrival, lastArrivesNextDay,
    fares: perKm, cheapest, dearest,
  };
}

/** Plain-language duration: 330 → '5 h 30 min'. */
export function formatDuration(min) {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** Compact range: (240, 330) → '4:00–5:30 AM'; (690, 780) → '11:30 AM–1:00 PM'. */
export function formatRange(a, b) {
  const A = formatClock(a), B = formatClock(b);
  if (A === B) return A;
  const [at, ap] = A.split(' '), [bt, bp] = B.split(' ');
  return ap === bp ? `${at}–${bt} ${bp}` : `${A}–${B}`;
}
