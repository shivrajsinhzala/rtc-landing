/**
 * State-level utility guides for Kerala (Kerala RTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Kerala State Road Transport Corporation records (https://online.keralartc.com).
 */

import { PNR } from '../pnr.data.mjs';

export const GUIDES = [
  {
    slug: 'kerala-rtc-helpline-number',
    navLabel: 'Kerala RTC helpline & customer care',
    title: 'Kerala RTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'Kerala RTC official helpline 0471-2463799 for Kerala bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'Kerala RTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Kerala RTC 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'0471-2463799'.replace(/[^0-9]/g, '')}">Call 0471-2463799</a></div>
      </div>
      <p>The primary statewide contact line for Kerala State Road Transport Corporation (Kerala RTC) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'0471-2463799'.replace(/[^0-9]/g, '')}">0471-2463799</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'0471-2463799'.replace(/[^0-9]/g, '')}">0471-2463799</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'0471-2323886'.replace(/[^0-9]/g, '')}">0471-2323886</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://online.keralartc.com" target="_blank" rel="noopener">online.keralartc.com</a></td></tr>
        <tr><td>Online reservation support email</td><td>rsnksrtc@kerala.gov.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'0471-2463799'.replace(/[^0-9]/g, '')}">0471-2463799</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://online.keralartc.com" target="_blank" rel="noopener">online.keralartc.com</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/kerala">Kerala bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the Kerala RTC customer care telephone number?', a: 'The primary customer care phone number for Kerala RTC in Kerala is 0471-2463799, assisted by control room line 0471-2323886.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 0471-2463799 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Open Cancellation on onlineksrtcswift.com and enter the PNR and ticket number joined by a hyphen, for example 123456-87654.' }
    ]
  },
  {
    slug: 'kerala-rtc-bus-fare',
    navLabel: 'Kerala RTC bus fare & ticket pricing',
    title: 'Kerala RTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How Kerala RTC bus fares are calculated across Kerala: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'Kerala RTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Kerala State Road Transport Corporation (Kerala RTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Kerala. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>Kerala RTC Bus Service Classes</h2>
      <ul>
        <li><strong>Ordinary Bus:</strong> City and rural town services linking coastal and highland settlements.</li>
        <li><strong>Fast Passenger (FP):</strong> Inter-district express transit with limited stops along MC Road and NH-66.</li>
        <li><strong>Super Fast (SF):</strong> High-speed express services connecting Thiruvananthapuram, Kochi, and Kozhikode.</li>
        <li><strong>Minnal (Lightning Non-Stop):</strong> Special night express buses with minimal bypass-only stops for rapid transit.</li>
        <li><strong>Garuda Maharaja & KSRTC SWIFT:</strong> Modern air-conditioned luxury Volvo, Scania, and hybrid sleeper coaches connecting Kerala with Bengaluru and Chennai.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Subsidized student concession passes with up to 70% discount; free and discounted travel schemes for senior citizens and persons with physical disabilities.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://online.keralartc.com" target="_blank" rel="noopener">online.keralartc.com</a> or review our point-to-point <a href="/kerala/routes">Kerala intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is Kerala RTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Kerala buses?', a: 'Subsidized student concession passes with up to 70% discount; free and discounted travel schemes for senior citizens and persons with physical disabilities.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through online.keralartc.com may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'kerala-rtc-online-ticket-booking',
    navLabel: 'Kerala RTC online ticket booking',
    title: 'Kerala RTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve Kerala RTC bus tickets online on online.keralartc.com: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'Kerala RTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://online.keralartc.com" target="_blank" rel="noopener">Visit online.keralartc.com</a></div>
      </div>
      <p>Passengers can reserve advance seats on Kerala RTC express, deluxe, and AC bus services across Kerala through the official ticketing portal <a href="https://online.keralartc.com" target="_blank" rel="noopener">online.keralartc.com</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://online.keralartc.com" target="_blank" rel="noopener">online.keralartc.com</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book Kerala RTC tickets online?', a: 'The official booking portal is online.keralartc.com. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by Kerala RTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'kerala-rtc-bus-timetable',
    navLabel: 'Kerala RTC bus timetable & schedules',
    title: 'Kerala RTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for Kerala RTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Kerala.',
    h1: 'Kerala RTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Kerala State Road Transport Corporation (Kerala RTC) buses operating from central bus terminals and district transport hubs across Kerala.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/kerala">Kerala bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/kerala/routes">Kerala intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'0471-2463799'.replace(/[^0-9]/g, '')}">0471-2463799</a> for live bus running updates.</li>
      </ul>
      <p>Already waiting? See <a href="/kerala/kerala-ksrtc-bus-tracking">how to track a Kerala KSRTC bus</a>.</p>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily Kerala RTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /kerala/routes.' },
      { q: 'Do Kerala RTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 0471-2463799.' }
    ]
  },
  {
    "slug": "kerala-ksrtc-bus-tracking",
    "navLabel": "Kerala KSRTC bus tracking",
    "title": "Kerala KSRTC Bus Tracking: Live Location on Chalo App",
    "description": "Kerala KSRTC bus tracking with the Chalo app: see live location by route, Swift and Priyadarshini buses, what your PNR can do, and fixes if no bus shows.",
    "h1": "Kerala KSRTC bus tracking: live location in the Chalo app",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">App with live Kerala KSRTC buses</p><div class=\"call-btns\"><a href=\"https://play.google.com/store/apps/details?id=app.zophop\" target=\"_blank\" rel=\"noopener\">Get Chalo for Android</a></div></div>\n<p><strong>Quick answer:</strong> install <strong>Chalo</strong> for <a href=\"https://play.google.com/store/apps/details?id=app.zophop\" target=\"_blank\" rel=\"noopener\">Android</a> or <a href=\"https://apps.apple.com/in/app/chalo-live-bus-tracking-app/id1607824800\" target=\"_blank\" rel=\"noopener\">iPhone</a>, select Kerala, and search your route or stop. Chalo is a private company that works with KSRTC, and its listing names Kerala KSRTC for live tracking and mobile tickets. Not every bus appears.</p>\n<h2>Chalo or Ente KSRTC Neo: which app do you need?</h2>\n<table><tr><th>App</th><th>Use it for</th></tr><tr><td>Chalo</td><td>Seeing where a bus is and when it should reach your stop</td></tr><tr><td>Ente KSRTC Neo-oprs</td><td>Reserving seats on long-distance and Swift buses</td></tr><tr><td>keralartc.com</td><td>Depot enquiry numbers and general information</td></tr></table>\n<h2>How to track a Kerala KSRTC bus</h2>\n<ol><li>Open Chalo and choose Kerala (KSRTC) as your place.</li><li>Allow location, or type the name of your stop.</li><li>Search your route or destination and pick your bus.</li><li>Look at the expected time at your stop, then check once more just before you leave.</li></ol>\n<h2>Can you track a KSRTC Swift bus?</h2>\n<p>Try Chalo first. In June 2024 Chalo's system was <a href=\"https://www.onmanorama.com/travel/travel-news/2024/06/25/ksrtc-chalo-app-live-ticket-booking-long-distance-buses.html\" target=\"_blank\" rel=\"noopener\">reported to be in use on KSRTC Swift buses</a> and at a few Thiruvananthapuram depots, before spreading further. We could not confirm that every Swift service is on the live map, so for a night bus also keep the depot number handy.</p>\n<h2>Tracking Priyadarshini buses</h2>\n<p>Since July 2026, Priyadarshini services are <a href=\"https://keralakaumudi.com/en/kerala/general/track-priyadarshini-buses-using-chalo-app-1778287\" target=\"_blank\" rel=\"noopener\">also in the Chalo app</a>, with location, route and expected arrival at the next stops. Select the bus route or service in the app.</p>\n<h2>Kerala KSRTC tracking with a PNR number</h2>\n<p>Your PNR belongs to the booking site, <a href=\"https://onlineksrtcswift.com/\" target=\"_blank\" rel=\"noopener\">onlineksrtcswift.com</a>, and the Ente KSRTC Neo app. We found no place on either to follow the bus on a map by PNR. Take the route and departure time from the ticket and look for that bus in Chalo.</p>\n<h2>Tracking by bus number</h2>\n<p>Kerala buses show a depot code and fleet number as well as the KL number plate. Chalo's listing describes finding a bus by route and stop, not by plate. The number is still useful at the enquiry desk, because it tells them which depot owns the bus.</p>\n<h2>Bus not showing in Chalo?</h2>\n<ol><li>Make sure the app is set to Kerala and not another city.</li><li>Search by your stop instead of the route.</li><li>Check that the bus is due, using the first and last bus times below.</li><li>Call KSRTC on <a href=\"tel:04712463799\">0471-2463799</a>, the number on keralartc.com.</li><li>Call the depot your bus starts from, using the list below.</li></ol>\n<h2>Kerala KSRTC or Karnataka KSRTC?</h2>\n<p>Both are called KSRTC. A bus with a KL number plate is from Kerala, and one with a KA plate is from Karnataka. If yours is run by Karnataka, Chalo will not list it; see <a href=\"/karnataka/ksrtc-bus-tracking\">Karnataka KSRTC bus tracking</a>.</p><div lang=\"ml\"><h2>കെഎസ്ആർടിസി ബസ് എവിടെയെന്ന് എങ്ങനെ അറിയാം?</h2><ol><li>Chalo ആപ്പ് തുറന്ന് Kerala തിരഞ്ഞെടുക്കുക.</li><li>റൂട്ടോ സ്റ്റോപ്പോ തിരയുക.</li><li>ബസിന്റെ സ്ഥാനവും എത്തുന്ന സമയവും നോക്കുക.</li><li>ബസ് കാണുന്നില്ലെങ്കിൽ 0471-2463799 എന്ന നമ്പറിൽ വിളിക്കുക.</li></ol></div><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for KSRTC. App steps follow the Chalo listing and news reports, so a button may be named slightly differently on your phone. Apps, links and numbers were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "Which app shows Kerala KSRTC buses live?",
        "a": "Chalo. Its listing names Kerala KSRTC for live bus tracking and mobile tickets."
      },
      {
        "q": "Can I track a KSRTC Swift bus?",
        "a": "Try Chalo. Its system has been used on Swift buses since 2024, but we could not confirm that every Swift service appears on the map."
      },
      {
        "q": "Can I track a Kerala KSRTC bus with my PNR?",
        "a": "We found no official map search by PNR. Use the route and departure time on your ticket to find the bus in Chalo."
      },
      {
        "q": "Is Chalo an official KSRTC app?",
        "a": "It is made by a private company, Chalo Mobility, which works with KSRTC. Seats are reserved in the separate Ente KSRTC Neo app."
      },
      {
        "q": "Can I track Priyadarshini buses?",
        "a": "Yes, they were added to the Chalo app in July 2026."
      },
      {
        "q": "What is the Kerala KSRTC enquiry number?",
        "a": "0471-2463799 is shown on keralartc.com. Each depot also has its own number."
      }
    ]
  },
  ...PNR['kerala'],
];
