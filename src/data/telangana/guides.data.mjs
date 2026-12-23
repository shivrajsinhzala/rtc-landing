/**
 * State-level utility guides for Telangana (TGSRTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Telangana State Road Transport Corporation records (https://tgsrtc.telangana.gov.in).
 */

export const GUIDES = [
  {
    slug: 'tgsrtc-helpline-number',
    navLabel: 'TGSRTC helpline & customer care',
    title: 'TGSRTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'TGSRTC official helpline 040-69440000 for Telangana bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'TGSRTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">TGSRTC 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">Call 040-69440000</a></div>
      </div>
      <p>The primary statewide contact line for Telangana State Road Transport Corporation (TGSRTC) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">040-69440000</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">040-69440000</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'040-23450033'.replace(/[^0-9]/g, '')}">040-23450033</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://tgsrtc.telangana.gov.in" target="_blank" rel="noopener">tgsrtc.telangana.gov.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>online.support@tgsrtcbus.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">040-69440000</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://tgsrtc.telangana.gov.in" target="_blank" rel="noopener">tgsrtc.telangana.gov.in</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/telangana">Telangana bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the TGSRTC customer care telephone number?', a: 'The primary customer care phone number for TGSRTC in Telangana is 040-69440000, assisted by control room line 040-23450033.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 040-69440000 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Log in to tgsrtcbus.in with your PNR, navigate to Manage Bookings, and select Cancel Ticket. Refunds are credited to the original payment mode.' }
    ]
  },
  {
    slug: 'tgsrtc-bus-fare',
    navLabel: 'TGSRTC bus fare & ticket pricing',
    title: 'TGSRTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How TGSRTC bus fares are calculated across Telangana: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'TGSRTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Telangana State Road Transport Corporation (TGSRTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Telangana. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>TGSRTC Bus Service Classes</h2>
      <ul>
        <li><strong>Palle Velugu:</strong> Green rural transport buses connecting mandals and villages across all Telangana districts.</li>
        <li><strong>Express & Deluxe:</strong> Fast intercity buses connecting Hyderabad with Warangal, Nizamabad, Karimnagar, and Khammam.</li>
        <li><strong>Super Luxury:</strong> Non-AC 2x2 pushback seating buses operating on primary state and national highways.</li>
        <li><strong>Rajdhani AC:</strong> High-frequency air-conditioned intercity buses with executive pushback seating.</li>
        <li><strong>Garuda Plus & Lahari:</strong> Multi-axle Volvo and non-AC/AC sleeper buses operating long-distance routes across South India.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Maha Lakshmi Scheme provides 100% free bus travel for all domicile women, girls, and transgender persons in Palle Velugu and Express buses; subsidized student passes.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://tgsrtc.telangana.gov.in" target="_blank" rel="noopener">tgsrtc.telangana.gov.in</a> or review our point-to-point <a href="/telangana/routes">Telangana intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is TGSRTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Telangana buses?', a: 'Maha Lakshmi Scheme provides 100% free bus travel for all domicile women, girls, and transgender persons in Palle Velugu and Express buses; subsidized student passes.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through tgsrtcbus.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'tgsrtc-online-ticket-booking',
    navLabel: 'TGSRTC online ticket booking',
    title: 'TGSRTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve TGSRTC bus tickets online on tgsrtcbus.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'TGSRTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://tgsrtc.telangana.gov.in" target="_blank" rel="noopener">Visit tgsrtcbus.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on TGSRTC express, deluxe, and AC bus services across Telangana through the official ticketing portal <a href="https://tgsrtc.telangana.gov.in" target="_blank" rel="noopener">tgsrtcbus.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://tgsrtc.telangana.gov.in" target="_blank" rel="noopener">tgsrtcbus.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book TGSRTC tickets online?', a: 'The official booking portal is tgsrtcbus.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by TGSRTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'tgsrtc-bus-timetable',
    navLabel: 'TGSRTC bus timetable & schedules',
    title: 'TGSRTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for TGSRTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Telangana.',
    h1: 'TGSRTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Telangana State Road Transport Corporation (TGSRTC) buses operating from central bus terminals and district transport hubs across Telangana.</p>
      <p>Already waiting? See <a href="/telangana/tgsrtc-bus-tracking">how to track the bus live</a>.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/telangana">Telangana bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/telangana/routes">Telangana intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'040-69440000'.replace(/[^0-9]/g, '')}">040-69440000</a> for live bus running updates.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily TGSRTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /telangana/routes.' },
      { q: 'Do TGSRTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 040-69440000.' }
    ]
  },
  {
    "slug": "tgsrtc-bus-tracking",
    "navLabel": "TGSRTC bus tracking (Gamyam)",
    "title": "TGSRTC Bus Tracking: Gamyam App by Bus or Service Number",
    "description": "How to track a TGSRTC bus live in the Gamyam app by service number, bus number or route, which buses it covers in Hyderabad and districts, and what to do if it fails.",
    "h1": "TGSRTC bus tracking with the Gamyam app",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">Official TGSRTC tracking app</p><div class=\"call-btns\"><a href=\"https://play.google.com/store/apps/details?id=com.tsrtc\" target=\"_blank\" rel=\"noopener\">Get TGSRTC Gamyam for Android</a></div></div>\n<p>TGSRTC buses are tracked in the official <strong>TGSRTC Gamyam</strong> app, for <a href=\"https://play.google.com/store/apps/details?id=com.tsrtc\" target=\"_blank\" rel=\"noopener\">Android</a> and <a href=\"https://apps.apple.com/in/app/tgsrtc-gamyam/id6459445191\" target=\"_blank\" rel=\"noopener\">iPhone</a>. You can search by the service number on your reservation ticket, by bus number, by route, or by the two stops you are travelling between. <a href=\"https://tgsrtc.telangana.gov.in/\" target=\"_blank\" rel=\"noopener\">The TGSRTC website</a> points passengers to this app for tracking.</p>\n<h2>Which TGSRTC buses can be tracked</h2>\n<table><tr><th>Where</th><th>Services named in the app listing</th></tr><tr><td>Districts and intercity</td><td>Express and above: Express, Deluxe, Super Luxury, Rajadhani, Garuda Plus</td></tr><tr><td>Hyderabad city</td><td>Metro Express, Metro Deluxe, Metro Luxury</td></tr><tr><td>Airport</td><td>Pushpak AC buses to Rajiv Gandhi International Airport</td></tr></table>\n<p>Palle Velugu village buses and City Ordinary buses are not named in the listing. If yours is one of those, do not wait on the app; ask at the bus stand.</p>\n<h2>How to track, step by step</h2>\n<ol><li>Open Gamyam and choose <strong>Hyderabad City</strong> or <strong>District</strong> services. They are separate, so a district bus will not appear under City.</li><li>With a reservation, search the <strong>service number</strong> on your ticket.</li><li>To meet someone, ask them for the <strong>bus number</strong> and search that.</li><li>Without either, search from stop to stop, or by route number to see every active trip on that route.</li><li>Open the bus to see its place on the map and the expected arrival time at your stop.</li></ol>\n<h2>When Gamyam shows nothing or times out</h2>\n<p>Reviews from November and December 2026 complain of time-outs, and of buses that never came although the app listed them. Treat the arrival time as a guide and keep a second source ready:</p>\n<ul><li>Switch between City and District and search again.</li><li>Call the TGSRTC call centre on <a href=\"tel:04069440000\">040-69440000</a>.</li><li>Call the stand you are boarding from: <a href=\"/telangana/hyderabad-bus-station-contact-number\">Hyderabad</a>, <a href=\"/telangana/warangal-bus-station-contact-number\">Warangal</a>, <a href=\"/telangana/karimnagar-bus-station-contact-number\">Karimnagar</a>, <a href=\"/telangana/nizamabad-bus-station-contact-number\">Nizamabad</a> or <a href=\"/telangana/khammam-bus-station-contact-number\">Khammam</a>.</li></ul>\n<h2>Know the schedule first</h2>\n<p>Check when the bus should leave before you look for it: <a href=\"/telangana/routes/hyderabad-to-warangal-bus-time-table\">Hyderabad to Warangal</a>, <a href=\"/telangana/routes/hyderabad-to-karimnagar-bus-time-table\">Hyderabad to Karimnagar</a>, <a href=\"/telangana/routes/hyderabad-to-vijayawada-bus-time-table\">Hyderabad to Vijayawada</a>, <a href=\"/telangana/routes/hyderabad-to-bengaluru-bus-time-table\">Hyderabad to Bengaluru</a> or the full <a href=\"/telangana/tgsrtc-bus-timetable\">TGSRTC timetable</a>.</p><p>This is an independent guide. We do not run a live tracker for TGSRTC; live positions come only from the official app or website linked here. Checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "Which app is used to track TGSRTC buses?",
        "a": "TGSRTC Gamyam, on Android and iPhone. The TGSRTC website points passengers to this app for tracking."
      },
      {
        "q": "Can I track a TGSRTC bus by service number?",
        "a": "Yes. The app tracks reservation buses by the service number printed on your ticket. You can also search by bus number, route or stops."
      },
      {
        "q": "Does Gamyam show Hyderabad city buses?",
        "a": "It covers Metro Express, Metro Deluxe, Metro Luxury and Pushpak airport buses. City Ordinary buses are not named in the app listing."
      }
    ]
  },
];
