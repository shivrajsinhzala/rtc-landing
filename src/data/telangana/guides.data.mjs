/**
 * State-level utility guides for Telangana (TGSRTC).
 * Contacts: https://tgsrtc.telangana.gov.in/contact-us
 * Booking, fees and cancellation: https://www.tgsrtcbus.in/terms-and-conditions.html
 * Read on 27 December 2026.
 */

import { PNR } from '../pnr.data.mjs';
import { TG_ROUTES } from './routes.data.mjs';
import { CHECKED, TRAVEL_DAY, departuresFrom } from '../../lib/tgsrtc.mjs';
import { clock } from '../../lib/portal-core.mjs';

const link = (r) => `<a href="/telangana/routes/${r.slug}">${r.originCity} to ${r.destinationCity}</a>`;
// Buses that leave between 9 PM and 5 AM, counted from the portal snapshot
const night = TG_ROUTES.filter((r) => r.portal).map((r) => ({ r, n: r.portal.hours.reduce((s, x, h) => s + (h >= 21 || h < 5 ? x : 0), 0) })).filter((x) => x.n >= 5).sort((a, b) => b.n - a.n).slice(0, 10);
const stands = ['MGBS', 'JBS, Secunderabad', 'Uppal', 'KPHB, Kukatpally', 'LB Nagar'].map((s) => ({ s, to: departuresFrom('Hyderabad', s).filter((d) => d.n >= 5).slice(0, 8) })).filter((x) => x.to.length);

export const GUIDES = [
  {
    slug: 'tgsrtc-helpline-number',
    navLabel: 'TGSRTC helpline & customer care',
    title: 'TGSRTC Helpline Number: Call Centre, Enquiry and Complaints',
    description: 'TGSRTC call centre 040-69440000 and 040-23450033, online support email and bus stand enquiry numbers for Telangana.',
    h1: 'TGSRTC helpline number and call centre',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">TGSRTC Call Centre</p>
        <div class="call-btns"><a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">Call 040-69440000</a></div>
      </div>
      <p>The TGSRTC call centre numbers are <a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">040-69440000</a> and <a href="tel:${'040-23450033'.replace(/[^0-9]/g, '')}">040-23450033</a>.</p>

      <h2>Contacts</h2>
      <table>
        <tr><th>Requirement</th><th>Contact</th></tr>
        <tr><td>Call centre</td><td><a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">040-69440000</a>, <a href="tel:${'040-23450033'.replace(/[^0-9]/g, '')}">040-23450033</a></td></tr>
        <tr><td>Online support email</td><td>online.support@tgsrtcbus.in</td></tr>
        <tr><td>Official website</td><td><a href="https://tgsrtc.telangana.gov.in" target="_blank" rel="noopener">tgsrtc.telangana.gov.in</a></td></tr>
        <tr><td>Bus stand enquiry</td><td><a href="/telangana">Telangana bus station directory</a></td></tr>
      </table>

      <h2>Complaints and refunds</h2>
      <ol>
        <li><strong>Call:</strong> Dial <a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">040-69440000</a> and keep your ticket number ready.</li>
        <li><strong>Write online:</strong> Use the <a href="https://www.tgsrtcbus.in/contact.html" target="_blank" rel="noopener">contact form on tgsrtcbus.in</a>. It has options for complaints and for payments and refunds.</li>
      </ol>`,
    faq: [
      { q: 'What is the TGSRTC call centre number?', a: '040-69440000 or 040-23450033.' },
      { q: 'Is there a TGSRTC support email?', a: 'Yes, online.support@tgsrtcbus.in.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Open Manage/Cancel on tgsrtcbus.in and enter your ticket number with the email or phone number used for booking.' },
    ]
  },
  {
    slug: 'tgsrtc-bus-fare',
    navLabel: 'TGSRTC bus fare & ticket pricing',
    title: 'TGSRTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'Where to see the current TGSRTC bus fare, the extra fees on online tickets, main bus classes and the Maha Lakshmi free travel scheme.',
    h1: 'TGSRTC bus fare, online fees and free travel',
    bodyHtml: `
      <p>To see the current fare for a journey, search the route and date on <a href="https://www.tgsrtcbus.in/" target="_blank" rel="noopener">tgsrtcbus.in</a>. The search results show the fare for each bus and do not ask you to log in. The lowest fare on each main route is in our <a href="/telangana/tgsrtc-bus-timetable">TGSRTC time table</a>.</p>

      <h2>TGSRTC bus classes</h2>
      <ul>
        <li><strong>Village and city:</strong> Palle Velugu, City Ordinary, Metro Express, Metro Deluxe.</li>
        <li><strong>Intercity:</strong> Express, Deluxe, Super Luxury.</li>
        <li><strong>AC and sleeper:</strong> Rajadhani AC, Garuda Plus, Lahari.</li>
      </ul>

      <h2>Extra fees on online tickets</h2>
      <p>The <a href="https://www.tgsrtcbus.in/terms-and-conditions.html" target="_blank" rel="noopener">booking terms</a> list a service charge of 2.5% on the fare, a passenger fee of Rs 5 and a safety fee of Rs 1 per passenger. Reservation and service charges are not refunded when you cancel.</p>

      <h2>Maha Lakshmi free travel</h2>
      <p>Women, girls and transgender persons can travel free within Telangana on Palle Velugu and Express buses, as per the <a href="https://mulugu.telangana.gov.in/schemes/" target="_blank" rel="noopener">Telangana district scheme page</a>.</p>`,
    faq: [
      { q: 'Where can I check the current TGSRTC fare?', a: 'Search your route and date on tgsrtcbus.in.' },
      { q: 'Who can travel free on TGSRTC buses?', a: 'Under the Maha Lakshmi scheme, women, girls and transgender persons can travel free within Telangana on Palle Velugu and Express buses.' },
      { q: 'Do online tickets have extra fees?', a: 'Yes. The booking terms list a 2.5% service charge, a Rs 5 passenger fee and a Rs 1 safety fee.' },
    ]
  },
  {
    slug: 'tgsrtc-online-ticket-booking',
    navLabel: 'TGSRTC online ticket booking',
    title: 'TGSRTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve TGSRTC bus tickets online on tgsrtcbus.in: seat selection, payment, ticket and cancellation rules.',
    h1: 'TGSRTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://www.tgsrtcbus.in/" target="_blank" rel="noopener">Visit tgsrtcbus.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on TGSRTC express, deluxe, and AC bus services across Telangana through the official ticketing portal <a href="https://www.tgsrtcbus.in/" target="_blank" rel="noopener">tgsrtcbus.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://www.tgsrtcbus.in/" target="_blank" rel="noopener">tgsrtcbus.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Keep your ticket:</strong> Save or print the e-ticket. Carry it with your photo ID.</li>
      </ol>

      <h2>Cancellation rules</h2>
      <p>You can cancel an e-ticket only up to 1 hour before the bus is due to start from its first station. The charges in the <a href="https://www.tgsrtcbus.in/terms-and-conditions.html" target="_blank" rel="noopener">booking terms</a> are:</p>
      <table>
        <tr><th>When you cancel</th><th>Deducted</th></tr>
        <tr><td>More than 48 hours before</td><td>Reservation and service charges</td></tr>
        <tr><td>48 to 24 hours before</td><td>10% of fare, plus those charges</td></tr>
        <tr><td>24 to 2 hours before</td><td>25% of fare, plus those charges</td></tr>
        <tr><td>Up to 1 hour before</td><td>50% of fare, plus those charges</td></tr>
      </table>
      <p>If TGSRTC cancels the service, cancel your ticket within 15 days of the journey date to get the refund.</p>`,
    faq: [
      { q: 'What is the official website to book TGSRTC tickets online?', a: 'The official booking portal is tgsrtcbus.in.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'The booking terms accept the e-ticket copy, SMS or mail at boarding, with ID proof.' },
      { q: 'What happens if a bus service is cancelled by TGSRTC?', a: 'Cancel your ticket within 15 days of the journey date to get the refund.' }
    ]
  },
  {
    slug: 'tgsrtc-bus-timetable',
    navLabel: 'TGSRTC bus timetable & schedules',
    title: 'TGSRTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'TGSRTC (TSRTC) bus timings: first bus, last bus, night buses and fares on Telangana routes, which Hyderabad stand to use, and how to check any town.',
    h1: 'TGSRTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>The table on this page gives the first bus, last bus, number of buses and lowest fare on ${TG_ROUTES.filter((r) => r.portal).length} TGSRTC (earlier TSRTC) routes. We read them from the official booking site, <a href="https://www.tgsrtcbus.in/" target="_blank" rel="noopener">tgsrtcbus.in</a>, on ${CHECKED} for ${TRAVEL_DAY}.</p>
      <p>Already waiting? See <a href="/telangana/tgsrtc-bus-tracking">how to track the bus live</a>.</p>

      <h2>Check today's bus timings for any two towns</h2>
      <ol>
        <li>Open <a href="https://www.tgsrtcbus.in/" target="_blank" rel="noopener">tgsrtcbus.in</a> and pick the two towns and the date. No login is needed.</li>
        <li>Each bus is listed with its service number, departure and arrival time, bus type, seats left and fare.</li>
        <li>Tap "Boarding &amp; Dropping Points" to see the time at each stop, which matters in Hyderabad where one bus can call at several stands.</li>
        <li>No result? Local buses are not sold online. Call the <a href="/telangana">bus stand of the starting town</a>.</li>
      </ol>

      <h2>Hyderabad city bus timings</h2>
      <p>City buses are not on the booking site. See <a href="/telangana/hyderabad-city-bus">Hyderabad city bus routes and timings</a> for numbers such as 300, 219, 8A and 10H, with the first and last bus and every stop.</p>

      <h2>Which TGSRTC buses are not in the online time table</h2>
      <p>The booking site mostly lists Deluxe, Super Luxury, Rajadhani AC and Lahari buses. Short trips between nearby towns and villages usually run as Palle Velugu or Express buses, and you buy that ticket on the bus. So a short route can show very few buses online even when buses run through the day. For those timings ask at the bus stand.</p>

      <h2>Which Hyderabad bus stand to go to</h2>
      <table>
        <tr><th>Stand</th><th>Most buses to</th></tr>
        ${stands.map((x) => `<tr><td>${x.s}</td><td>${x.to.map((d) => `${d.to} (${d.n})`).join(', ')}</td></tr>`).join('')}
      </table>
      <p>The number is how many bookable buses call there in the day. One bus can call at more than one stand.</p>

      <h2>Night buses</h2>
      <p>These routes have the most bookable buses leaving between 9 PM and 5 AM:</p>
      <ul>
        ${night.map((x) => `<li>${link(x.r)}: ${x.n} night buses, last at ${clock(x.r.portal.last)}</li>`).join('')}
      </ul>

      <h2>Ask by phone</h2>
      <p>TGSRTC call centre: <a href="tel:04069440000">040-69440000</a> or <a href="tel:04023450033">040-23450033</a>. Bus stand numbers are in the <a href="/telangana">Telangana bus station directory</a>.</p>`,
    faq: [
      { q: 'Where can I check TGSRTC bus timings for today?', a: 'Search the two towns and the date on tgsrtcbus.in. It shows departure, arrival, bus type and fare without a login.' },
      { q: 'Is the TSRTC time table the same as the TGSRTC time table?', a: 'Yes. TSRTC was renamed TGSRTC, and the buses are the same service.' },
      { q: 'Why does the site show no bus between two nearby towns?', a: 'Local Palle Velugu and many Express buses cannot be booked online, so they are not listed. Ask at the bus stand of the starting town.' },
      { q: 'Do TGSRTC buses run at night?', a: `Yes, on the main routes. ${night[0].r.originCity} to ${night[0].r.destinationCity} had ${night[0].n} bookable buses between 9 PM and 5 AM on ${TRAVEL_DAY}.` },
      { q: 'What should I do if a bus is running late?', a: 'Track it in the TGSRTC Gamyam app, or call 040-69440000.' },
    ]
  },
  {
    "slug": "tgsrtc-bus-tracking",
    "navLabel": "TGSRTC (TSRTC) bus tracking",
    "title": "TGSRTC Bus Tracking (TSRTC): Gamyam App, Service Number",
    "description": "TGSRTC (TSRTC) bus tracking in the Gamyam app by service number, bus number or route. See which Hyderabad and district buses it covers, and fixes if it fails.",
    "h1": "TGSRTC (TSRTC) bus tracking with the Gamyam app",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">Official TGSRTC tracking app</p><div class=\"call-btns\"><a href=\"https://play.google.com/store/apps/details?id=com.tsrtc\" target=\"_blank\" rel=\"noopener\">Get TGSRTC Gamyam for Android</a></div></div>\n<p><strong>Quick answer:</strong> install <strong>TGSRTC Gamyam</strong> for <a href=\"https://play.google.com/store/apps/details?id=com.tsrtc\" target=\"_blank\" rel=\"noopener\">Android</a> or <a href=\"https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191\" target=\"_blank\" rel=\"noopener\">iPhone</a>, choose City or District, and search the service number printed on your ticket. You can also search by bus number, route or stops. TSRTC was renamed TGSRTC, so older posts about the TSRTC Gamyam app mean this same app.</p>\n<h2>Which TGSRTC buses can you track?</h2>\n<table><tr><th>Where</th><th>Services named in the app listing</th></tr><tr><td>Districts and intercity</td><td>Express and above: Express, Deluxe, Super Luxury, Rajadhani, Garuda Plus</td></tr><tr><td>Hyderabad city</td><td>Metro Express, Metro Deluxe, Metro Luxury</td></tr><tr><td>Airport</td><td>Pushpak AC electric buses to Rajiv Gandhi International Airport, day and night</td></tr></table><p>Palle Velugu village buses and City Ordinary buses are not named in the listing. If you use one of those, do not wait on the app; ask at the bus stand.</p>\n<h2>How to track a TGSRTC bus by service number</h2>\n<ol><li>Find the service number on your reservation ticket.</li><li>Open Gamyam and choose <strong>District</strong> for an intercity bus.</li><li>Search by service number and open the result.</li><li>Check the expected arrival time at <em>your</em> boarding stop. The bus may start from a different station.</li></ol>\n<h2>How to track by bus number</h2>\n<p>If you are picking someone up, ask them for the number plate and search by bus number. The app listing gives exactly this use: following a bus that a friend or relative is travelling in.</p>\n<h2>How to track a Hyderabad city bus</h2>\n<ol><li>Choose <strong>Hyderabad City</strong>, not District.</li><li>Search by route number to see every active trip on that route, or from stop to stop.</li><li>To see what is coming, open your stop. The app lists the active trips arriving there with an expected time.</li><li>For the airport, use the Pushpak search.</li></ol>\n<h2>Can you track a TGSRTC bus by PNR or ticket number?</h2>\n<p>The listing mentions service number, bus number, route and stops, but not a PNR. Your ticket has both, so read the service number from it.</p>\n<h2>Gamyam app not working? Try this</h2>\n<p>Reviews from November and December 2026 complain of time-outs when Hyderabad City is selected, and of buses that never arrived although the app listed them. Treat the arrival time as a guide.</p><ol><li>Switch between City and District. A bus appears only under its own section.</li><li>Search another way: route instead of service number, or bus number instead of stops.</li><li>Turn on location if you are looking for stops near you.</li><li>Update the app. The Android version was last updated on 24 November 2026.</li><li>Call the TGSRTC call centre on <a href=\"tel:04069440000\">040-69440000</a> or your bus stand from the list below.</li></ol>\n<h2>Tracking a TGSRTC cargo parcel</h2>\n<p>Gamyam is for passenger buses. For a parcel, keep the booking receipt and ask at the cargo counter, since the parcel can travel on a different bus from the one you expect.</p><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for TGSRTC. Live positions come only from the official apps and websites linked above. App steps follow the official listings, so a button may be named slightly differently on your phone. Details, ratings and links were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "Which app is used for TGSRTC bus tracking?",
        "a": "TGSRTC Gamyam, on Android and iPhone. The TGSRTC website points passengers to it."
      },
      {
        "q": "Is TSRTC bus tracking the same as TGSRTC bus tracking?",
        "a": "Yes. TSRTC was renamed TGSRTC, and the TSRTC Gamyam app is now listed as TGSRTC Gamyam."
      },
      {
        "q": "How do I track a TSRTC bus by service number?",
        "a": "Open Gamyam, choose District, and search the service number printed on your reservation ticket."
      },
      {
        "q": "Can I track a TGSRTC bus by bus number?",
        "a": "Yes. Gamyam has a search by bus number, which is useful when you are meeting someone."
      },
      {
        "q": "Can I track a TGSRTC bus by PNR?",
        "a": "The app listing does not mention a PNR search. Use the service number from the same ticket."
      },
      {
        "q": "Does Gamyam show Hyderabad city buses?",
        "a": "It covers Metro Express, Metro Deluxe, Metro Luxury and Pushpak airport buses. City Ordinary buses are not named in the listing."
      },
      {
        "q": "Why is the Gamyam app not working?",
        "a": "Recent reviews mention time-outs. Switch between City and District, search by another method, update the app, or call 040-69440000."
      }
    ]
  },
  ...PNR['telangana'],
];
