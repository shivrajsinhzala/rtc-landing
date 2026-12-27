/**
 * Shared reader for a dated snapshot of a corporation's booking portal. Each state supplies its
 * own snapshot and names (see portal.mjs for UPSRTC, rsrtc.mjs for RSRTC). Nothing is estimated
 * here: a pair the portal did not return is simply absent, and pages have to cope with that.
 * A class with null fares was listed on the portal but its fare was not read: say so, never fill it.
 */
export const clock = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
export const span = (min) => { const h = Math.floor(min / 60), m = min % 60; return h ? (m ? `${h} h ${m} min` : `${h} h`) : `${m} min`; };
export const rupees = (lo, hi) => (hi == null || lo === hi ? `₹${lo.toLocaleString('en-IN')}` : `₹${lo.toLocaleString('en-IN')} to ₹${hi.toLocaleString('en-IN')}`);
/** The median timetabled journey, to the half hour. The portal's extremes include data slips. */
export const typicalHours = (p) => `About ${Math.round((p.min[1] / 60) * 2) / 2} hrs`;


export function makePortal(PORTAL, { cityOf, standOf, classOf, isAC, viaBetween }) {
  const pair = (from, to) => { const p = PORTAL.pairs[`${from}>${to}`]; return p && p.n > 0 ? p : null; };
  const wasChecked = (from, to) => Boolean(PORTAL.pairs[`${from}>${to}`]);

  const fareRange = (p, ac) => {
    const c = p.classes.filter(([t, , lo]) => isAC(t) === ac && lo != null);
    return c.length ? [Math.min(...c.map((x) => x[2])), Math.max(...c.map((x) => x[3]))] : null;
  };

  /** Every checked destination from a portal origin, optionally only what boards at one stand. */
  function departuresFrom(from, board) {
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
  function routeFacts(from, to) {
    const p = pair(from, to);
    if (!p) return null;
    const byName = new Map();
    for (const [t, n, lo, hi] of p.classes) {
      const k = classOf(t), e = byName.get(k);
      byName.set(k, e ? { type: k, ac: isAC(t), n: e.n + n, lo: e.lo == null ? lo : Math.min(e.lo, lo ?? e.lo), hi: e.hi == null ? hi : Math.max(e.hi, hi ?? e.hi) } : { type: k, ac: isAC(t), n, lo, hi });
    }
    const classes = [...byName.values()].sort((a, b) => (a.lo ?? Infinity) - (b.lo ?? Infinity) || a.ac - b.ac);
    return {
      portal: p, classes, distanceKm: p.km ? Math.round(p.km[1]) : null, durationHours: typicalHours(p),
      frequency: `${p.n} buses a day`, firstBus: clock(p.first), lastBus: clock(p.last),
      fares: classes.filter((c) => c.lo != null).map((c) => ({ type: c.type, price: `₹${c.lo.toLocaleString('en-IN')}` })),
    };
  }

  return { CHECKED: PORTAL.checked, TRAVEL_DAY: PORTAL.travelDay, cityOf, standOf, classOf, isAC, viaBetween, pair, wasChecked, fareRange, departuresFrom, routeFacts };
}
