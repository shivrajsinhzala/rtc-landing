/**
 * State-level utility guides for Andhra Pradesh (APSRTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Andhra Pradesh State Road Transport Corporation records (https://apsrtconline.in).
 */

import { PNR } from '../pnr.data.mjs';

export const GUIDES = [
  {
    slug: 'apsrtc-helpline-number',
    navLabel: 'APSRTC helpline & customer care',
    title: 'APSRTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'APSRTC official helpline 0866-2570005 for Andhra Pradesh bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'APSRTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">APSRTC 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'0866-2570005'.replace(/[^0-9]/g, '')}">Call 0866-2570005</a></div>
      </div>
      <p>The primary statewide contact line for Andhra Pradesh State Road Transport Corporation (APSRTC) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'0866-2570005'.replace(/[^0-9]/g, '')}">0866-2570005</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'0866-2570005'.replace(/[^0-9]/g, '')}">0866-2570005</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'0866-2523926'.replace(/[^0-9]/g, '')}">0866-2523926</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://apsrtconline.in" target="_blank" rel="noopener">apsrtconline.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>online.support@apsrtc.gov.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'0866-2570005'.replace(/[^0-9]/g, '')}">0866-2570005</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://apsrtconline.in" target="_blank" rel="noopener">apsrtconline.in</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/andhra-pradesh">Andhra Pradesh bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the APSRTC customer care telephone number?', a: 'The primary customer care phone number for APSRTC in Andhra Pradesh is 0866-2570005, assisted by control room line 0866-2523926.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 0866-2570005 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Open Cancel Ticket on apsrtconline.in and enter the ticket number, UID number and mobile number from your ticket.' }
    ]
  },
  {
    slug: 'apsrtc-bus-fare',
    navLabel: 'APSRTC bus fare & ticket pricing',
    title: 'APSRTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How APSRTC bus fares are calculated across Andhra Pradesh: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'APSRTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Andhra Pradesh State Road Transport Corporation (APSRTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Andhra Pradesh. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>APSRTC Bus Service Classes</h2>
      <ul>
        <li><strong>Palle Velugu (Ordinary):</strong> Rural lifeline buses connecting every village and mandal to major district centres.</li>
        <li><strong>Ultra Deluxe:</strong> Comfortable 2x2 pushback non-AC seating operating on intercity highways.</li>
        <li><strong>Super Luxury:</strong> Air-suspension non-AC express buses equipped with reclining seats and LED passenger displays.</li>
        <li><strong>Indra AC:</strong> Affordable air-conditioned intercity express linking Vijayawada, Vizag, and Tirupati.</li>
        <li><strong>Garuda Plus & Amaravathi:</strong> Multi-axle luxury Volvo and Scania coaches operating between Vijayawada, Hyderabad, Bengaluru, and Chennai.</li>
        <li><strong>Vennela AC Sleeper:</strong> High-end air-conditioned sleeper services designed for comfortable overnight travel.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Stree Shakti scheme offers free bus travel for women commuters on ordinary services; student concession passes; 25% discount for senior citizens (age 60+).</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://apsrtconline.in" target="_blank" rel="noopener">apsrtconline.in</a> or review our point-to-point <a href="/andhra-pradesh/routes">Andhra Pradesh intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is APSRTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Andhra Pradesh buses?', a: 'Stree Shakti scheme offers free bus travel for women commuters on ordinary services; student concession passes; 25% discount for senior citizens (age 60+).' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through apsrtconline.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'apsrtc-online-ticket-booking',
    navLabel: 'APSRTC online ticket booking',
    title: 'APSRTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve APSRTC bus tickets online on apsrtconline.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'APSRTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://apsrtconline.in" target="_blank" rel="noopener">Visit apsrtconline.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on APSRTC express, deluxe, and AC bus services across Andhra Pradesh through the official ticketing portal <a href="https://apsrtconline.in" target="_blank" rel="noopener">apsrtconline.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://apsrtconline.in" target="_blank" rel="noopener">apsrtconline.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book APSRTC tickets online?', a: 'The official booking portal is apsrtconline.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by APSRTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'apsrtc-bus-timetable',
    navLabel: 'APSRTC bus timetable & schedules',
    title: 'APSRTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for APSRTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Andhra Pradesh.',
    h1: 'APSRTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Andhra Pradesh State Road Transport Corporation (APSRTC) buses operating from central bus terminals and district transport hubs across Andhra Pradesh.</p>
      <p>Already waiting? See <a href="/andhra-pradesh/apsrtc-bus-tracking">how to track the bus live</a>.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/andhra-pradesh">Andhra Pradesh bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/andhra-pradesh/routes">Andhra Pradesh intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'0866-2570005'.replace(/[^0-9]/g, '')}">0866-2570005</a> for live bus running updates.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily APSRTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /andhra-pradesh/routes.' },
      { q: 'Do APSRTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 0866-2570005.' }
    ]
  },
  {
    "slug": "apsrtc-bus-tracking",
    "navLabel": "APSRTC bus tracking",
    "title": "APSRTC Bus Tracking: Live Track by Service Number",
    "description": "APSRTC bus tracking by service number or bus number: official Live Track website and app, where to find your service number, and fixes for No Data Found.",
    "h1": "APSRTC bus tracking: live track by service number or bus number",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">Official APSRTC tracker, works in your browser</p><div class=\"call-btns\"><a href=\"https://apsrtclivetrack.com/\" target=\"_blank\" rel=\"noopener\">Open APSRTC Live Track</a></div></div>\n<p><strong>Quick answer:</strong> open <a href=\"https://apsrtclivetrack.com/\" target=\"_blank\" rel=\"noopener\">apsrtclivetrack.com</a>, type the service number from your ticket and press Search. If you have the number plate instead, tick <strong>By Vehicle No.</strong> first. You can do the same in the APSRTC LIVE TRACK app for <a href=\"https://play.google.com/store/apps/details?id=com.ionicframework.apsrtclivetrack555011\" target=\"_blank\" rel=\"noopener\">Android</a> or <a href=\"https://apps.apple.com/in/app/apsrtc-live-track/id1355667500\" target=\"_blank\" rel=\"noopener\">iPhone</a>.</p>\n<h2>Which number do you need? Service number, bus number, PNR or LR number</h2>\n<p>Most failed searches come from typing the wrong number. These are different things:</p><table><tr><th>Number</th><th>Where you see it</th><th>Does the tracker accept it?</th></tr><tr><td>Service number</td><td>Service Code/Name line on the ticket; after SRVC NO in the booking SMS</td><td>Yes</td></tr><tr><td>Vehicle (bus) number</td><td>The number plate, starting with AP</td><td>Yes, tick By Vehicle No.</td></tr><tr><td>Ticket number or PNR</td><td>Top of the ticket; after TKT NO in the SMS</td><td>No, there is no box for it</td></tr><tr><td>LR number</td><td>The receipt for a parcel</td><td>No, that is for cargo, not passenger buses</td></tr></table>\n<h2>How to track an APSRTC bus by service number</h2>\n<ol><li>Open your booking SMS or ticket and find the service number. It is the number before the route name in the Service Code/Name line.</li><li>Open the Live Track website or app. By Service No. is already ticked.</li><li>Type only the service number and press Search.</li><li>Choose your bus and check the stop nearest to you, not only the starting station.</li></ol>\n<h2>How to track an APSRTC bus by bus number</h2>\n<p>Use this to follow somebody who is already travelling. Ask them for the number plate, tick By Vehicle No., enter it and search. It is the surest way to see the right bus when several services run on the same road.</p>\n<h2>No ticket yet? Search by place</h2>\n<ul><li><strong>Buses between two locations:</strong> enter From and To, and choose a service type if you want one.</li><li><strong>Service Time Table:</strong> shows the schedule between two stations, with an optional depot filter.</li><li><strong>Airport Services:</strong> a separate search for airport buses.</li><li><strong>Stops near you:</strong> the app can look for bus stops around your location and show the next buses.</li></ul>\n<h2>Can you track Pallevelugu and other local buses?</h2>\n<p>Do not count on it. The Android listing speaks of near-accurate timings for reservation buses, while the iPhone listing says reservation and non-reservation buses. If a Pallevelugu bus does not come up by vehicle number, ask at the bus stand.</p>\n<h2>APSRTC Live Track not working or showing \"No Data Found\"</h2>\n<p>A Play Store review from November 2026 describes both \"No Data Found\" and \"Service not available\", and another says buses can run one to two hours behind. The message alone does not mean your bus is cancelled.</p><ol><li>Check that you entered the service number and not the ticket number.</li><li>Search by the two towns and pick your service from the list.</li><li>If the app fails, use the website, or the other way round.</li><li>Check the time. A bus that has not left its first station may have nothing to show.</li><li>Try <a href=\"https://www.abhibus.com/apsrtc-live-track\" target=\"_blank\" rel=\"noopener\">AbhiBus</a>, a private booking site that also offers APSRTC tracking by service or vehicle number.</li><li>Call the APSRTC call centre on <a href=\"tel:08662570005\">0866-2570005</a>, or your boarding bus stand from the list below.</li></ol>\n<h2>Tracking an APSRTC parcel</h2>\n<p>Live Track follows passenger buses. A parcel has its own LR number on the receipt, so keep that receipt and ask at the parcel counter where you booked it.</p><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for APSRTC. Live positions come only from the official apps and websites linked above. App steps follow the official listings, so a button may be named slightly differently on your phone. Details, ratings and links were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "How can I track my APSRTC bus by service number?",
        "a": "Open apsrtclivetrack.com or the APSRTC LIVE TRACK app, keep By Service No. ticked, enter the service number from your ticket or SMS and press Search."
      },
      {
        "q": "Can I track an APSRTC bus by PNR or ticket number?",
        "a": "No. The official tracker has boxes for a service number and a vehicle number only. Your service number is on the same ticket, on the Service Code/Name line."
      },
      {
        "q": "How do I find my APSRTC service number?",
        "a": "Look at the Service Code/Name line on the ticket, or after SRVC NO in the booking SMS."
      },
      {
        "q": "Can I track an APSRTC bus by bus number?",
        "a": "Yes. Tick By Vehicle No. on the Live Track page and enter the number plate."
      },
      {
        "q": "Is there an APSRTC tracking app for iPhone?",
        "a": "Yes. APSRTC LIVE TRACK is on the App Store as well as Google Play, published by APSRTC."
      },
      {
        "q": "Why is APSRTC Live Track not working today?",
        "a": "Check the number type first, then try the website instead of the app. If it still shows No Data Found, call 0866-2570005 or your boarding bus stand."
      },
      {
        "q": "Can I track an APSRTC bus without an app?",
        "a": "Yes. The Live Track website works in any phone or computer browser."
      }
    ]
  },
  ...PNR['andhra-pradesh'],
];
