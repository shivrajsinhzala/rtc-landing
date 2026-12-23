/**
 * State-level utility guides for Himachal Pradesh (HRTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Himachal Road Transport Corporation records (https://hrtchp.com).
 */

import { PNR } from '../pnr.data.mjs';

export const GUIDES = [
  {
    slug: 'hrtc-helpline-number',
    navLabel: 'HRTC helpline & customer care',
    title: 'HRTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'HRTC official helpline 0177-2803011 for Himachal Pradesh bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'HRTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">HRTC 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'0177-2803011'.replace(/[^0-9]/g, '')}">Call 0177-2803011</a></div>
      </div>
      <p>The primary statewide contact line for Himachal Road Transport Corporation (HRTC) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'0177-2803011'.replace(/[^0-9]/g, '')}">0177-2803011</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'0177-2803011'.replace(/[^0-9]/g, '')}">0177-2803011</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'0177-2656326'.replace(/[^0-9]/g, '')}">0177-2656326</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://hrtchp.com" target="_blank" rel="noopener">hrtchp.com</a></td></tr>
        <tr><td>Online reservation support email</td><td>hrtchp@gmail.com</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'0177-2803011'.replace(/[^0-9]/g, '')}">0177-2803011</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://hrtchp.com" target="_blank" rel="noopener">hrtchp.com</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/himachal-pradesh">Himachal Pradesh bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the HRTC customer care telephone number?', a: 'The primary customer care phone number for HRTC in Himachal Pradesh is 0177-2803011, assisted by control room line 0177-2656326.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 0177-2803011 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Open Cancel Tickets on online.hrtchp.com and enter your ticket number and mobile number.' }
    ]
  },
  {
    slug: 'hrtc-bus-fare',
    navLabel: 'HRTC bus fare & ticket pricing',
    title: 'HRTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How HRTC bus fares are calculated across Himachal Pradesh: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'HRTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Himachal Road Transport Corporation (HRTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Himachal Pradesh. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>HRTC Bus Service Classes</h2>
      <ul>
        <li><strong>Ordinary Hill Bus:</strong> Lifeline mountain services negotiating high-altitude passes and rural hill valleys.</li>
        <li><strong>Himgaura AC Deluxe:</strong> Comfortable air-conditioned intercity buses operating across Shimla, Kangra, Kullu, and Mandi.</li>
        <li><strong>Him Mani AC Express:</strong> Affordable AC intercity transit connecting Himachal towns with Chandigarh and Delhi.</li>
        <li><strong>Himsuta Super Luxury Volvo / Scania:</strong> Multi-axle luxury coaches connecting Manali, Dharamshala, and Shimla with Delhi ISBT and Chandigarh.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>50% fare discount for women on all intra-state ordinary buses; Green Card holders receive 30% fare discount; Smart Card offers 10% instant rebate on bus tickets.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://hrtchp.com" target="_blank" rel="noopener">hrtchp.com</a> or review our point-to-point <a href="/himachal-pradesh/routes">Himachal Pradesh intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is HRTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Himachal Pradesh buses?', a: '50% fare discount for women on all intra-state ordinary buses; Green Card holders receive 30% fare discount; Smart Card offers 10% instant rebate on bus tickets.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through hrtchp.com may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'hrtc-online-ticket-booking',
    navLabel: 'HRTC online ticket booking',
    title: 'HRTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve HRTC bus tickets online on hrtchp.com: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'HRTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://hrtchp.com" target="_blank" rel="noopener">Visit hrtchp.com</a></div>
      </div>
      <p>Passengers can reserve advance seats on HRTC express, deluxe, and AC bus services across Himachal Pradesh through the official ticketing portal <a href="https://hrtchp.com" target="_blank" rel="noopener">hrtchp.com</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://hrtchp.com" target="_blank" rel="noopener">hrtchp.com</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book HRTC tickets online?', a: 'The official booking portal is hrtchp.com. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by HRTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'hrtc-bus-timetable',
    navLabel: 'HRTC bus timetable & schedules',
    title: 'HRTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for HRTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Himachal Pradesh.',
    h1: 'HRTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Himachal Road Transport Corporation (HRTC) buses operating from central bus terminals and district transport hubs across Himachal Pradesh.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/himachal-pradesh">Himachal Pradesh bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/himachal-pradesh/routes">Himachal Pradesh intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'0177-2803011'.replace(/[^0-9]/g, '')}">0177-2803011</a> for live bus running updates.</li>
      </ul>
      <p>Already waiting? See <a href="/himachal-pradesh/hrtc-bus-tracking">how to track a HRTC bus</a>.</p>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily HRTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /himachal-pradesh/routes.' },
      { q: 'Do HRTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 0177-2803011.' }
    ]
  },
  {
    "slug": "hrtc-bus-tracking",
    "navLabel": "HRTC bus tracking",
    "title": "HRTC Bus Tracking: Himachal Bus Live Location Guide",
    "description": "HRTC bus tracking in Himachal: is there an official live map, can you track by PNR or bus number, Volvo buses, and the control room numbers that find your bus.",
    "h1": "HRTC bus tracking: how to find a Himachal bus",
    "bodyHtml": "\n<p><strong>Quick answer:</strong> we found no official HRTC live map for passengers. On 23 December 2026, <a href=\"https://www.hrtchp.com/\" target=\"_blank\" rel=\"noopener\">hrtchp.com</a> and the HRTC booking app listed no tracking option. The dependable way is to call: <a href=\"tel:18001808185\">1800-180-8185</a> from outside Himachal, or <a href=\"tel:1100\">1100</a> inside the state. An independent app, Marour, also offers Himachal bus tracking.</p>\n<h2>Numbers that can tell you where the bus is</h2>\n<p>These are on the HRTC customer support page. Call the place the bus started from or last passed.</p><table><tr><th>Desk</th><th>Number</th></tr><tr><td>HRTC helpline, outside Himachal</td><td><a href=\"tel:18001808185\">1800-180-8185</a></td></tr><tr><td>HRTC helpline, inside Himachal</td><td><a href=\"tel:1100\">1100</a></td></tr><tr><td>ISBT Tutikandi control room, Shimla</td><td><a href=\"tel:01772658765\">0177-2658765</a></td></tr><tr><td>ISBT Tutikandi enquiry, Shimla</td><td><a href=\"tel:01772657326\">0177-2657326</a></td></tr><tr><td>ISBT Kashmiri Gate, Delhi (HRTC)</td><td><a href=\"tel:01123868694\">011-23868694</a></td></tr><tr><td>ISBT Sector 43, Chandigarh (HRTC)</td><td><a href=\"tel:01722668943\">0172-2668943</a></td></tr></table>\n<h2>HRTC bus tracking by PNR</h2>\n<p>Ticket Enquiry on <a href=\"https://online.hrtchp.com/\" target=\"_blank\" rel=\"noopener\">online.hrtchp.com</a> is for your booking. It does not show where the bus is. Use it to confirm the boarding point and departure time, then call the stand if the bus is late.</p>\n<h2>HRTC bus tracking by vehicle number</h2>\n<p>There is no official box for a number plate. The number is still useful: tell it to the control room, along with the route and starting time, and they can ask the right depot. HRTC buses carry an HP number plate.</p>\n<h2>How to track an HRTC Volvo to Shimla, Manali or Dharamshala</h2>\n<ol><li>Before leaving home, call the stand where the Volvo starts.</li><li>If you booked on a private booking site, open the trip there on the day of travel.</li><li>Boarding on the highway? Ask the stand for the conductor's number when you call.</li><li>Someone already on the bus can share live location from their phone. In the hills, expect gaps where there is no signal.</li></ol><p><a href=\"https://www.abhibus.com/operator/784/HRTC\" target=\"_blank\" rel=\"noopener\">AbhiBus</a> says its tracking works on HRTC buses that have GPS. We have not tested it with a booking.</p>\n<h2>The Marour app: live Himachal bus tracking</h2>\n<p><a href=\"https://play.google.com/store/apps/details?id=com.marour\" target=\"_blank\" rel=\"noopener\">Marour</a> says it shows HRTC and private buses on a map with an expected arrival time, in English and Hindi. Two things to know first: it is independent, not run by HRTC or the government, and it is small, with about 500 installs. Try it, but do not miss a call to the stand because of it.</p>\n<h2>Has HRTC started GPS tracking?</h2>\n<p>Partly. In July 2025 HRTC was <a href=\"https://thenewshimachal.com/2025/07/hrtc-modernisation-drive-online-passes-gps-tracking-e-charging-and-new-revenue-plans/\" target=\"_blank\" rel=\"noopener\">reported to have launched GPS tracking on 82 buses in Shimla</a>, with a plan to cover the whole fleet. We found no public link or app that lets passengers see those buses.</p>\n<h2>Is the bus late or cancelled?</h2>\n<p>In Himachal a long delay is often the road, not the bus. Snow, landslides and one-way traffic can hold every bus on a route.</p><ol><li>Check the first and last bus times below.</li><li>Ask the stand whether <em>other</em> buses on that road are getting through.</li><li>In the monsoon and in winter, ask before you leave the hotel, not at the bus stop.</li><li>For the last bus of the day, reach the stand early. The next one may be in the morning.</li></ol><div lang=\"hi\"><h2>HRTC बस की लाइव लोकेशन कैसे देखें</h2><ol><li>HRTC का कोई सरकारी लाइव मैप हमें यात्रियों के लिए नहीं मिला।</li><li>हिमाचल के अंदर 1100 और बाहर से 1800-180-8185 पर कॉल करें।</li><li>बस का नंबर, रूट और चलने का समय बताएँ।</li><li>Marour एक निजी ऐप है, सरकारी नहीं।</li></ol></div><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for HRTC. Apps, links and numbers were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "Can I track an HRTC bus live?",
        "a": "We found no official HRTC live map for passengers. Call 1100 inside Himachal or 1800-180-8185 from outside. The independent Marour app also offers tracking."
      },
      {
        "q": "Can I track an HRTC bus by PNR?",
        "a": "No. Ticket Enquiry on the HRTC booking site shows your booking, not the location of the bus."
      },
      {
        "q": "Can I track an HRTC bus by vehicle number?",
        "a": "Not online. Give the number, route and starting time to the control room on 0177-2658765."
      },
      {
        "q": "Is Marour an official HRTC app?",
        "a": "No. Its listing says it is independent and not affiliated with HRTC or the Government of Himachal Pradesh."
      },
      {
        "q": "What is the HRTC helpline number?",
        "a": "1100 inside Himachal and 1800-180-8185 from outside the state."
      },
      {
        "q": "How do I check an HRTC bus from Delhi?",
        "a": "Call the HRTC desk at ISBT Kashmiri Gate on 011-23868694."
      }
    ]
  },
  ...PNR['himachal-pradesh'],
];
