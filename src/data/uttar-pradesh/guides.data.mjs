/**
 * State-level informational pages for Uttar Pradesh — the "utility guide" cluster that
 * gsrtc-landing has (helpline, fare, booking, timetable) and that catches the high-volume
 * informational queries a depot page does not: "upsrtc helpline number", "up roadways fare",
 * "upsrtc online ticket booking", "upsrtc bus timetable".
 *
 * Same discipline as everything else in this project: public information only, sourced from
 * UPSRTC's own site, nothing invented. In particular the fare page explains how fares are
 * CALCULATED and links the official calculator — it does not quote a per-km paise figure as
 * current, because the official rates carry an expired validity window and a stale fare is the
 * same class of error as a wrong phone number.
 *
 * Each guide is plain data; the page shell (GuidePage.astro) renders `bodyHtml` as-is, so the
 * copy lives here next to its sourcing note.
 */

import { PNR } from '../pnr.data.mjs';

export const GUIDES = [
  {
    slug: 'upsrtc-helpline-number',
    navLabel: 'UPSRTC helpline & complaints',
    title: 'UPSRTC Helpline Number — 24x7 Customer Care & Complaints',
    description: 'UPSRTC 24x7 helpline 1800-180-2877 for UP Roadways bus enquiries, refunds and complaints — plus the WhatsApp line, email, and how to raise a complaint.',
    h1: 'UPSRTC helpline number & customer care',
    // Sourced: upsrtc.up.gov.in/en/page/helpline-directory and /en/article/contact-details.
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">UPSRTC 24x7 passenger helpline</p>
        <div class="call-btns"><a href="tel:18001802877">Call 1800-180-2877</a></div>
      </div>
      <p>The single statewide number for anything to do with a UP Roadways (UPSRTC) bus —
        schedules, delays, a refund on a cancelled ticket, lost property, or a complaint — is
        the toll-free <a href="tel:18001802877">1800-180-2877</a>, staffed around the clock.</p>
      <h2>Which line to use for what</h2>
      <table>
        <tr><th>You need</th><th>Contact</th></tr>
        <tr><td>Bus enquiry, refund, complaint (statewide)</td><td><a href="tel:18001802877">1800-180-2877</a></td></tr>
        <tr><td>A specific bus station's local desk</td><td>See that station's page below</td></tr>
        <tr><td>Online booking support</td><td>online.support@upsrtc.com</td></tr>
      </table>
      <p>For a matter tied to one bus station — a bus that did not arrive, a query about a
        particular departure — the local station enquiry line is often faster than the statewide
        desk. Every UPSRTC region's station numbers are on
        <a href="/uttar-pradesh">the Uttar Pradesh bus station directory</a>.</p>
      <h2>Raising a complaint</h2>
      <p>Complaints can be made on the 24x7 line above, or through the official complaints page
        on UPSRTC's own website, <a href="https://upsrtc.up.gov.in" rel="noopener">upsrtc.up.gov.in</a>.
        Keep your ticket or PNR to hand — it is the first thing the desk will ask for.</p>`,
    faq: [
      { q: 'What is the UPSRTC 24x7 helpline number?', a: 'The statewide UPSRTC passenger helpline is 1800-180-2877, toll-free and staffed 24x7 for bus enquiries, refunds and complaints across Uttar Pradesh.' },
      { q: 'How do I complain about a UP Roadways bus?', a: 'Call the 24x7 helpline 1800-180-2877, or use the official complaints page on upsrtc.up.gov.in. Have your ticket or PNR ready.' },
    ],
  },
  {
    slug: 'upsrtc-bus-fare',
    navLabel: 'UPSRTC bus fare',
    title: 'UPSRTC Bus Fare — How UP Roadways Fares Are Calculated',
    description: 'How UPSRTC bus fares work: fare is distance x the rate for your bus class (ordinary, AC, sleeper) plus fixed passenger surcharges and tax. Check the exact fare on the official calculator.',
    h1: 'UPSRTC bus fare, and how it is worked out',
    // Sourced: upsrtc.up.gov.in/en/article/fare-calculation. Deliberately no current paise/km
    // figure — the official rate table carries an expired validity window.
    bodyHtml: `
      <p>A UP Roadways (UPSRTC) fare is not a flat number — it is the distance you travel
        multiplied by the per-kilometre rate for the class of bus you take, plus a few fixed
        passenger surcharges and tax. Knowing the pieces tells you why two trips of the same
        length can cost differently.</p>
      <h2>What your fare is built from</h2>
      <ul>
        <li><b>Distance x class rate.</b> Each bus class has its own per-km rate. From lowest to
          highest that runs roughly: <b>Gramin Seva</b> and <b>Ordinary</b>, then air-conditioned
          classes — <b>AC 3x2</b>, <b>AC 2x2</b>, <b>AC Sleeper</b>, and premium <b>high-end AC</b>
          (Scania / Volvo) at the top.</li>
        <li><b>Fixed passenger surcharges.</b> Small per-ticket amounts for accident cover
          (Yatri Raht Yojana), passenger amenities, and, where applicable, an IT surcharge and
          toll — these step up in distance brackets rather than scaling smoothly.</li>
        <li><b>Tax</b> at the applicable rate on top.</li>
      </ul>
      <h2>Get the exact fare</h2>
      <p>Because the per-km rates are revised periodically, the only figure worth trusting is the
        live one. UPSRTC's own portal quotes the exact fare for your route and bus type when you
        search a journey — enter your two stations on
        <a href="https://www.onlineupsrtc.co.in" rel="noopener">onlineupsrtc.co.in</a> and the
        fare shows against each service before you book. This page explains the structure; that
        portal is the source of record for the number.</p>`,
    faq: [
      { q: 'How is UPSRTC bus fare calculated?', a: 'Fare = distance travelled x the per-km rate for your bus class (ordinary, AC, sleeper, etc.), plus fixed passenger surcharges for accident cover and amenities, plus tax.' },
      { q: 'Where can I check the exact UPSRTC fare for my route?', a: 'Search your two stations on the official portal onlineupsrtc.co.in — it shows the current fare against each service. Rates are revised periodically, so the live portal is the reliable source.' },
    ],
  },
  {
    slug: 'upsrtc-online-ticket-booking',
    navLabel: 'UPSRTC ticket booking',
    title: 'UPSRTC Online Ticket Booking — How to Book UP Roadways Bus Tickets',
    description: 'How to book a UP Roadways (UPSRTC) bus ticket online: the official portal, guest booking without an account, seat selection, payment, and cancellation.',
    h1: 'UPSRTC online ticket booking, step by step',
    // Sourced: onlineupsrtc.co.in (the official reservation portal) and upsrtc.up.gov.in.
    bodyHtml: `
      <p>UP Roadways (UPSRTC) tickets are booked on the corporation's own reservation portal,
        <a href="https://www.onlineupsrtc.co.in" rel="noopener">onlineupsrtc.co.in</a>. You do not
        need an account — guest booking lets you buy a ticket with just your trip and passenger
        details.</p>
      <h2>How to book</h2>
      <ol>
        <li>Open <a href="https://www.onlineupsrtc.co.in" rel="noopener">onlineupsrtc.co.in</a> and
          enter your <b>From</b> and <b>To</b> stations and the journey date.</li>
        <li>Pick a service from the list — each shows its bus class, departure time and fare.</li>
        <li>Choose your seat and boarding point.</li>
        <li>Enter passenger details (name, age, gender, mobile).</li>
        <li>Pay by UPI, card or net banking, and receive the e-ticket.</li>
      </ol>
      <h2>Cancellation &amp; refunds</h2>
      <p>Booked tickets can be cancelled from the same portal, with the refund following UPSRTC's
        cancellation policy shown at the time of booking. For a refund that has not arrived or a
        failed transaction, use the 24x7 helpline
        <a href="tel:18001802877">1800-180-2877</a> — and note UPSRTC will never ask for your
        card number, OTP or UPI PIN to process a refund.</p>
      <p>Booking can also be done at any bus station counter; find your station's enquiry line on
        <a href="/uttar-pradesh">the Uttar Pradesh bus station directory</a>.</p>`,
    faq: [
      { q: 'How do I book a UPSRTC bus ticket online?', a: 'Book on the official portal onlineupsrtc.co.in: enter your stations and date, pick a service, choose a seat and boarding point, enter passenger details and pay by UPI, card or net banking. Guest booking needs no account.' },
      { q: 'Can I book a UP Roadways ticket without an account?', a: 'Yes. The official portal onlineupsrtc.co.in offers guest booking — you can buy a ticket with only your trip and passenger details, no registration required.' },
    ],
  },
  {
    slug: 'upsrtc-bus-timetable',
    navLabel: 'UPSRTC bus timetable',
    title: 'UPSRTC Bus Timetable — Check UP Roadways Bus Timings',
    description: 'How to check UPSRTC (UP Roadways) bus timings between any two stations on the official portal, and the bus stand enquiry lines that confirm today\'s departures.',
    h1: 'UPSRTC bus timetable & timings',
    // Sourced: onlineupsrtc.co.in ("Know your bus details" / availability search) and the
    // station enquiry directory. No specific schedules are reproduced — they change, and the
    // portal is the live source.
    bodyHtml: `
      <p>UP Roadways (UPSRTC) runs scheduled services across more than 2,800 routes, and the
        reliable way to see today's timings is the corporation's own portal rather than a printed
        list that goes stale.</p>
      <p>Already waiting? See <a href="/uttar-pradesh/upsrtc-bus-tracking">how to track the bus live</a>.</p>
      <h2>Check timings between two stations</h2>
      <p>On <a href="https://www.onlineupsrtc.co.in" rel="noopener">onlineupsrtc.co.in</a>, enter
        your <b>From</b> and <b>To</b> stations and the date — the availability search returns
        every scheduled service on that pair with its departure time, bus class and fare. This is
        the same search used for booking, so what you see is current.</p>
      <h2>Confirm a specific departure</h2>
      <p>For "is the bus actually running today", a bus station's own enquiry desk is the quickest
        answer. Each UPSRTC region's station numbers are listed on
        <a href="/uttar-pradesh">the Uttar Pradesh bus station directory</a> — call the station
        you are travelling from and ask about the service you want.</p>
      <p>For anything the station line cannot settle, the statewide 24x7 helpline is
        <a href="tel:18001802877">1800-180-2877</a>.</p>`,
    faq: [
      { q: 'How do I check the UPSRTC bus timetable?', a: 'Enter your two stations and date on the official portal onlineupsrtc.co.in — it lists every scheduled service with departure time, bus class and fare. To confirm a specific departure is running today, call that bus station\'s enquiry line.' },
      { q: 'Does UPSRTC have live bus tracking?', a: 'Yes. UPSRTC shows live bus positions on its Margdarshi site and app, by bus number. For the timetable use onlineupsrtc.co.in, and for today\'s departures call the bus station\'s enquiry number.' },
    ],
  },
  {
    "slug": "upsrtc-bus-tracking",
    "navLabel": "UPSRTC bus tracking (Margdarshi)",
    "title": "UPSRTC Bus Tracking Online: UP Roadways Live Location",
    "description": "UPSRTC bus tracking online: see a UP Roadways bus live by bus number on Margdarshi, no login needed. What to do with only a PNR, and fixes if no bus shows.",
    "h1": "UPSRTC bus tracking: UP Roadways bus live location",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">Official UPSRTC tracker, works in your browser</p><div class=\"call-btns\"><a href=\"https://margdarshi.upsrtcvlt.com/trackBus.html\" target=\"_blank\" rel=\"noopener\">Open Margdarshi: Track My Bus</a></div></div>\n<p><strong>Quick answer:</strong> open <a href=\"https://margdarshi.upsrtcvlt.com/trackBus.html\" target=\"_blank\" rel=\"noopener\">Margdarshi</a>, type the bus number, pick it from the list and press Track. No login is needed. It is the page that opens from Track My Bus on <a href=\"https://upsrtc.up.gov.in/\" target=\"_blank\" rel=\"noopener\">upsrtc.up.gov.in</a>. In May 2026 UPSRTC said <a href=\"https://www.freepressjournal.in/uttar-pradesh/upsrtc-live-tracking-system-enhances-passenger-safety-for-over-16-lakh-daily-travellers\" target=\"_blank\" rel=\"noopener\">more than 13,500 of its buses</a> carry tracking devices.</p>\n<h2>Three ways to find your bus on Margdarshi</h2>\n<table><tr><th>Tool</th><th>Use it when</th></tr><tr><td><a href=\"https://margdarshi.upsrtcvlt.com/trackBus.html\" target=\"_blank\" rel=\"noopener\">Track My Bus</a></td><td>You know the bus number</td></tr><tr><td><a href=\"https://margdarshi.upsrtcvlt.com/live_arrival_departure.html\" target=\"_blank\" rel=\"noopener\">Live Arrival/Departure</a></td><td>You are waiting at a stop and want to see what is coming</td></tr><tr><td><a href=\"https://margdarshi.upsrtcvlt.com/travellerInformation.html\" target=\"_blank\" rel=\"noopener\">Buses Between Stops</a></td><td>You know only the two places and the date; you can filter by bus type</td></tr></table>\n<h2>How to track a UP Roadways bus by bus number</h2>\n<ol><li>Open Track My Bus.</li><li>Type the number plate without spaces, for example UP32 and the letters and digits after it. A list of matching buses drops down.</li><li>Click your bus in the list. This works better than typing all of it.</li><li>Press Track. The bus appears on the map, with its stops in order on the left.</li></ol>\n<h2>What STA, ETA and Upcoming mean</h2>\n<table><tr><th>On screen</th><th>Meaning</th></tr><tr><td>STA</td><td>Scheduled time of arrival: when the bus should reach that stop</td></tr><tr><td>ETA</td><td>Expected time of arrival, worked out from where the bus is now</td></tr><tr><td>ETA with only dashes</td><td>No live estimate for that stop at the moment. Go by the scheduled time and check again later</td></tr><tr><td>Upcoming</td><td>The bus has not reached that stop yet</td></tr></table><p>When we tested a bus late in the evening, it showed on the map with scheduled times, but its ETA column had only dashes. Seeing a bus on the map does not always mean it is on its way to you.</p>\n<h2>UPSRTC bus tracking by PNR: is it possible?</h2>\n<p>Not on Margdarshi. Track My Bus has one box and it asks for the bus number. With only a PNR, do this:</p><ol><li>On the booking site, press Know Your Bus Details and enter the PNR. Steps are in our <a href=\"/uttar-pradesh/upsrtc-pnr-status\">UPSRTC PNR guide</a>. If a bus number is shown, use it on Margdarshi.</li><li>Use Buses Between Stops with your route, date and bus type to find your service.</li><li>Near departure time, open Live Arrival/Departure for your boarding stop.</li><li>Once someone is on board, get the number plate from them. Family at home can then follow that bus.</li></ol>\n<h2>Tracking Janrath, Shatabdi and other AC buses</h2>\n<p>The steps are the same: Margdarshi searches by bus number, whatever the class. In Buses Between Stops, use the Bus Type filter to narrow the list to your service first.</p>\n<h2>UP Margdarshi app or website?</h2>\n<p>There is an app on <a href=\"https://play.google.com/store/apps/details?id=com.itspe.matis.upsrtc\" target=\"_blank\" rel=\"noopener\">Android</a> and <a href=\"https://apps.apple.com/in/app/up-margdarshi/id6484068976\" target=\"_blank\" rel=\"noopener\">iPhone</a>. The iPhone listing is under an individual developer name. The app adds a stop alarm, favourite routes and emergency numbers. The Android app was rated 3.1, and a December 2026 review says no live bus appeared, so we suggest starting with the website.</p>\n<h2>Bus not showing on Margdarshi?</h2>\n<ol><li>Pick the number from the drop-down list instead of typing it fully.</li><li>Try Live Arrival/Departure for your stop in place of the single bus.</li><li>Check that the bus has started. See the first and last bus times below.</li><li>Call the UPSRTC helpline on <a href=\"tel:18001802877\">1800-180-2877</a> (toll free).</li><li>Call the bus station you are leaving from, using the list below.</li></ol><div lang=\"hi\"><h2>UP Roadways bus ko track kaise kare (हिंदी में)</h2><ol><li>Margdarshi वेबसाइट पर Track My Bus खोलें।</li><li>बस का नंबर लिखें और सूची में से अपनी बस चुनें।</li><li>Track दबाएँ। नक्शे पर बस और नीचे उसके स्टॉप दिखेंगे।</li><li>बस नंबर नहीं पता हो तो Buses Between Stops में कहाँ से और कहाँ तक भरें।</li><li>बस न दिखे तो 1800-180-2877 पर कॉल करें।</li></ol></div><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for UPSRTC. Live positions come only from the official apps and websites linked above. App steps follow the official listings, so a button may be named slightly differently on your phone. Details, ratings and links were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "How can I track a UP Roadways bus live?",
        "a": "Open margdarshi.upsrtcvlt.com, choose Track My Bus, type the bus number, pick it from the list and press Track. No login is needed."
      },
      {
        "q": "Can I track a UPSRTC bus by PNR number?",
        "a": "Not on the map: Margdarshi has no PNR box. Enter the PNR under Know Your Bus Details on onlineupsrtc.co.in, or use Buses Between Stops for your route and date, or Live Arrival/Departure for your boarding stop."
      },
      {
        "q": "How do I find the bus number of my UPSRTC bus?",
        "a": "It is the number plate. Ask at the enquiry counter near departure time, or ask someone already on the bus."
      },
      {
        "q": "Is there an official UP Roadways tracking app?",
        "a": "Yes, UP-MARGDARSHI on Google Play. The Margdarshi website does the same job without an install."
      },
      {
        "q": "What does ETA with dashes mean on Margdarshi?",
        "a": "There is no live estimate for that stop at the moment. Use the scheduled time (STA) and check again later."
      },
      {
        "q": "Can I track a Janrath bus?",
        "a": "Yes, in the same way, by bus number on Margdarshi. Use the Bus Type filter in Buses Between Stops to find the service."
      },
      {
        "q": "What is the UP Roadways helpline number?",
        "a": "The UPSRTC helpline is 1800-180-2877, toll free."
      }
    ]
  },
  ...PNR['uttar-pradesh'],
];

export const guideSlug = (slug) => slug;
