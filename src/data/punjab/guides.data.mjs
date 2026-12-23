/**
 * State-level utility guides for Punjab (PUNBUS).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Punjab Roadways & PUNBUS records (https://punbusonline.com).
 */

import { PNR } from '../pnr.data.mjs';

export const GUIDES = [
  {
    slug: 'punbus-helpline-number',
    navLabel: 'PUNBUS helpline & customer care',
    title: 'PUNBUS Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'PUNBUS official helpline 0172-2704790 for Punjab bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'PUNBUS helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">PUNBUS 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'0172-2704790'.replace(/[^0-9]/g, '')}">Call 0172-2704790</a></div>
      </div>
      <p>The primary statewide contact line for Punjab Roadways & PUNBUS (PUNBUS) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'0172-2704790'.replace(/[^0-9]/g, '')}">0172-2704790</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'0172-2704790'.replace(/[^0-9]/g, '')}">0172-2704790</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'0172-2704023'.replace(/[^0-9]/g, '')}">0172-2704023</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://punbusonline.com" target="_blank" rel="noopener">punbusonline.com</a></td></tr>
        <tr><td>Online reservation support email</td><td>helpdesk@punbusonline.com</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'0172-2704790'.replace(/[^0-9]/g, '')}">0172-2704790</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://punbusonline.com" target="_blank" rel="noopener">punbusonline.com</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/punjab">Punjab bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the PUNBUS customer care telephone number?', a: 'The primary customer care phone number for PUNBUS in Punjab is 0172-2704790, assisted by control room line 0172-2704023.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 0172-2704790 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Open Cancellation on punbusonline.com and enter the PNR and ticket number. For a late refund, email the depot named on your ticket first.' }
    ]
  },
  {
    slug: 'punbus-bus-fare',
    navLabel: 'PUNBUS bus fare & ticket pricing',
    title: 'PUNBUS Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How PUNBUS bus fares are calculated across Punjab: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'PUNBUS bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Punjab Roadways & PUNBUS (PUNBUS) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Punjab. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>PUNBUS Bus Service Classes</h2>
      <ul>
        <li><strong>Ordinary Express:</strong> Statewide point-to-point buses connecting all major cities, tehsils, and rural pockets.</li>
        <li><strong>HVAC AC Bus:</strong> Air-conditioned express services providing comfortable travel on national and state highways.</li>
        <li><strong>Kilometre Scheme Buses:</strong> Modern fleet operated under department oversight for high-frequency regional corridors.</li>
        <li><strong>Super Luxury Volvo AC:</strong> Direct luxury express services linking Amritsar, Jalandhar, Ludhiana, and Chandigarh to Delhi Airport.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Mata Tripta Scheme entitles all domicile women and girl students to 100% free travel on Punjab Roadways & PUNBUS ordinary buses across the state.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://punbusonline.com" target="_blank" rel="noopener">punbusonline.com</a> or review our point-to-point <a href="/punjab/routes">Punjab intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is PUNBUS bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Punjab buses?', a: 'Mata Tripta Scheme entitles all domicile women and girl students to 100% free travel on Punjab Roadways & PUNBUS ordinary buses across the state.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through punbusonline.com may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'punbus-online-ticket-booking',
    navLabel: 'PUNBUS online ticket booking',
    title: 'PUNBUS Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve PUNBUS bus tickets online on punbusonline.com: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'PUNBUS online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://punbusonline.com" target="_blank" rel="noopener">Visit punbusonline.com</a></div>
      </div>
      <p>Passengers can reserve advance seats on PUNBUS express, deluxe, and AC bus services across Punjab through the official ticketing portal <a href="https://punbusonline.com" target="_blank" rel="noopener">punbusonline.com</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://punbusonline.com" target="_blank" rel="noopener">punbusonline.com</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book PUNBUS tickets online?', a: 'The official booking portal is punbusonline.com. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by PUNBUS?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'punbus-bus-timetable',
    navLabel: 'Punjab Roadways & PUNBUS bus time table',
    title: 'Punjab Roadways Bus Time Table 2026: PUNBUS & PRTC Timings',
    description: 'Punjab Roadways, PUNBUS & PRTC bus time table: first and last bus, frequency and fare on every major route from Amritsar, Ludhiana, Jalandhar & Chandigarh.',
    h1: 'Punjab Roadways, PUNBUS &amp; PRTC bus time table',
    bodyHtml: `
      <p>Comprehensive schedule reference for Punjab Roadways & PUNBUS (PUNBUS) buses operating from central bus terminals and district transport hubs across Punjab.</p>
      <p>Already waiting? See <a href="/punjab/punbus-bus-tracking">how to track the bus live</a>.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/punjab">Punjab bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/punjab/routes">Punjab intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'0172-2704790'.replace(/[^0-9]/g, '')}">0172-2704790</a> for live bus running updates.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily PUNBUS bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /punjab/routes.' },
      { q: 'Do PUNBUS buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 0172-2704790.' }
    ]
  },
  {
    "slug": "punbus-bus-tracking",
    "navLabel": "PUNBUS & PRTC bus tracking",
    "title": "PUNBUS & PRTC Bus Tracking: Punjab Roadways Live",
    "description": "Punjab Roadways bus tracking explained: Punbus Tracker for long-route PUNBUS buses, the PRTC app for PRTC buses, tracking by PNR or bus number, and fixes.",
    "h1": "PUNBUS, PRTC and Punjab Roadways bus tracking",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">Live tracking for long-route PUNBUS buses</p><div class=\"call-btns\"><a href=\"https://play.google.com/store/apps/details?id=com.punbus\" target=\"_blank\" rel=\"noopener\">Get Punbus Tracker for Android</a></div></div>\n<p><strong>Quick answer:</strong> it depends on whose bus you are taking. For a long-route PUNBUS bus, use <strong>Punbus Tracker</strong> on <a href=\"https://play.google.com/store/apps/details?id=com.punbus\" target=\"_blank\" rel=\"noopener\">Android</a> or <a href=\"https://apps.apple.com/in/app/punbus-tracker/id1553760147\" target=\"_blank\" rel=\"noopener\">iPhone</a>. For a PRTC bus, use the official <strong>PRTC Bus Time Table</strong> app on <a href=\"https://play.google.com/store/apps/details?id=com.pepsurtc.prtctimetable\" target=\"_blank\" rel=\"noopener\">Android</a>, which also lists live tracking.</p>\n<h2>First check: PUNBUS, Punjab Roadways or PRTC?</h2>\n<table><tr><th>Operator</th><th>App to use</th><th>What the app offers</th></tr><tr><td>PUNBUS, long routes</td><td>Punbus Tracker</td><td>Live location, the route followed, expected arrival and departure</td></tr><tr><td>PRTC (Pepsu Road Transport Corporation, Patiala)</td><td>PRTC Bus Time Table</td><td>Timetable, live tracking, expected arrival at a stop</td></tr><tr><td>Punjab Roadways and PUNBUS local routes</td><td>No app we can point to</td><td>Punbus Tracker describes itself as covering long-route buses only, so call the bus stand</td></tr></table><p>Not sure? Look for the operator name on the bus or your ticket.</p>\n<h2>How to track a PUNBUS bus</h2>\n<ol><li>Install Punbus Tracker and open it.</li><li>Look for your bus by its route. If you know the number plate, keep the last four digits ready; one iPhone reviewer says the app works well with them.</li><li>Open the bus to see where it is and the route it has taken.</li><li>Check the expected arrival time (ETA) at your stop.</li></ol>\n<h2>How to track a PRTC bus</h2>\n<ol><li>Install the PRTC Bus Time Table app, published by the IT Cell of PRTC.</li><li>Find your route and choose your bus.</li><li>Open live tracking to see where it is, and the expected time at your stop.</li></ol><p>Be careful with its timetable. The listing says those times are based on data from <strong>November 2019</strong> and asks you to confirm with the bus stand. Reviews are mixed: a September 2026 one praises the live location, while another reports an \"unable to list\" error.</p>\n<h2>Punjab bus tracking by PNR or bus number</h2>\n<p>Neither app listing mentions a PNR search. If you booked on <a href=\"https://www.punbusonline.com/\" target=\"_blank\" rel=\"noopener\">punbusonline.com</a>, use the route and departure time on your ticket to find the bus. To follow a relative, ask for the number plate so you can be sure it is the right one.</p>\n<h2>PUNBUS Volvo tracking</h2>\n<p>Volvo buses to Delhi and other cities are long-route services, so Punbus Tracker is the place to look if PUNBUS runs the bus. Private Volvo operators use their own apps, so check the name on your ticket.</p>\n<h2>Tracker not working or bus missing</h2>\n<p>Punbus Tracker was rated 4.2 on Google Play when we checked. Even so, one September 2026 review says some buses arrive without ever showing, and one from December says the app stopped opening properly. An empty map does not mean the bus is cancelled.</p><ol><li>Close the app, update it and try again.</li><li>Make sure you are in the app of the right operator.</li><li>Check that the bus is due, using the first and last bus times below.</li><li>Call the PUNBUS helpline on <a href=\"tel:01722704790\">0172-2704790</a>.</li><li>Call your bus stand from the list below. It is the quickest answer for local buses.</li></ol>\n<h2>What is changing in 2026</h2>\n<p>In February 2026 Punjab <a href=\"https://www.rozanaspokesman.com/news/punjab/090226/punjab-approves-digital-ticketing-gps-tracking-for-state-run-bus-serv.html\" target=\"_blank\" rel=\"noopener\">approved digital ticketing with GPS tracking</a> for its state-run buses. We found no confirmation that passengers can use the new system yet. Until then, the two apps above are the ones to try.</p><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for PUNBUS, Punjab Roadways or PRTC. Live positions come only from the official apps and websites linked above. App steps follow the official listings, so a button may be named slightly differently on your phone. Details, ratings and links were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "How can I track a Punjab Roadways bus?",
        "a": "For long-route PUNBUS buses use Punbus Tracker. For PRTC buses use the PRTC Bus Time Table app. For local buses, call the bus stand."
      },
      {
        "q": "Is there a PRTC bus tracking app?",
        "a": "Yes. The official PRTC Bus Time Table app on Google Play lists live tracking and expected arrival times as well as timetables."
      },
      {
        "q": "Does Punbus Tracker show PRTC buses?",
        "a": "Its listing mentions only Punbus long-route buses. Use the PRTC app for PRTC buses."
      },
      {
        "q": "Can I track a PUNBUS or PRTC bus by PNR?",
        "a": "Neither app listing mentions a PNR search. Find the bus by route and departure time instead."
      },
      {
        "q": "Is Punbus Tracker available on iPhone?",
        "a": "Yes, it is on the App Store as well as Google Play."
      },
      {
        "q": "Why is my bus not showing in Punbus Tracker?",
        "a": "It may be a local route or a PRTC bus, or the app may have no signal from it. Call 0172-2704790 or your bus stand."
      }
    ]
  },
  ...PNR['punjab'],
];
