/**
 * State-level utility guides for Uttarakhand (UTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Uttarakhand Transport Corporation records (https://utc.uk.gov.in).
 */

import { PNR } from '../pnr.data.mjs';

export const GUIDES = [
  {
    slug: 'utc-helpline-number',
    navLabel: 'UTC helpline & customer care',
    title: 'UTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'UTC Uttarakhand passenger helpdesk 8476007605 & Dehradun control room 0135-2623435 for bus enquiries, timetable status, online booking refunds & assistance.',
    h1: 'UTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">UTC Uttarakhand Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'8476007605'}">Call 8476007605</a></div>
      </div>
      <p>The primary active customer support line published on utconline.uk.gov.in for Uttarakhand Transport Corporation (UTC) — covering bus timetables, online booking refunds, and commuter grievances — is <a href="tel:${'8476007605'}">8476007605</a>, backed by Dehradun control room <a href="tel:${'0135-2623435'.replace(/[^0-9]/g, '')}">0135-2623435</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>UTC online &amp; passenger helpline</td><td><a href="tel:${'8476007605'}">8476007605</a></td></tr>
        <tr><td>Dehradun control room line</td><td><a href="tel:${'0135-2623435'.replace(/[^0-9]/g, '')}">0135-2623435</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://utconline.uk.gov.in" target="_blank" rel="noopener">utconline.uk.gov.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>help.utconline@gmail.com</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'8476007605'}">8476007605</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://utconline.uk.gov.in" target="_blank" rel="noopener">utconline.uk.gov.in</a> and check passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/uttarakhand">Uttarakhand bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the UTC customer care telephone number?', a: 'The primary customer support phone number for UTC in Uttarakhand is 8476007605, assisted by control room line 0135-2623435.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the helpdesk at 8476007605 / 0135-2623435 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Use Cancel Ticket on utconline.uk.gov.in if you booked there. If you booked in another app, cancel in that app.' }
    ]
  },
  {
    slug: 'utc-bus-fare',
    navLabel: 'UTC bus fare & ticket pricing',
    title: 'UTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How UTC bus fares are calculated across Uttarakhand: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'UTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Uttarakhand Transport Corporation (UTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Uttarakhand. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>UTC Bus Service Classes</h2>
      <ul>
        <li><strong>Hill Ordinary Express:</strong> Specially built short-wheelbase rugged buses operating safely on steep Garhwal and Kumaon mountain roads.</li>
        <li><strong>Plains Express:</strong> Standard high-speed intercity services operating along the Haridwar, Dehradun, Roorkee, and Delhi routes.</li>
        <li><strong>Janrath 3x2 AC:</strong> Economical air-conditioned services linking Dehradun and Haldwani with Delhi and Lucknow.</li>
        <li><strong>Himgiri Luxury Volvo:</strong> Premium air-conditioned express buses operating between Dehradun, Rishikesh, Nainital, and Delhi ISBT.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Senior citizens, students, and residents of designated hill villages receive subsidized concession cards; freedom fighters and journalists travel under government quota.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://utc.uk.gov.in" target="_blank" rel="noopener">utc.uk.gov.in</a> or review our point-to-point <a href="/uttarakhand/routes">Uttarakhand intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is UTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Uttarakhand buses?', a: 'Senior citizens, students, and residents of designated hill villages receive subsidized concession cards; freedom fighters and journalists travel under government quota.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through utconline.uk.gov.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'utc-online-ticket-booking',
    navLabel: 'UTC online ticket booking',
    title: 'UTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve UTC bus tickets online on utconline.uk.gov.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'UTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://utc.uk.gov.in" target="_blank" rel="noopener">Visit utconline.uk.gov.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on UTC express, deluxe, and AC bus services across Uttarakhand through the official ticketing portal <a href="https://utc.uk.gov.in" target="_blank" rel="noopener">utconline.uk.gov.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://utc.uk.gov.in" target="_blank" rel="noopener">utconline.uk.gov.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book UTC tickets online?', a: 'The official booking portal is utconline.uk.gov.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by UTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'utc-bus-timetable',
    navLabel: 'UTC bus timetable & schedules',
    title: 'UTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for UTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Uttarakhand.',
    h1: 'UTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Uttarakhand Transport Corporation (UTC) buses operating from central bus terminals and district transport hubs across Uttarakhand.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/uttarakhand">Uttarakhand bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/uttarakhand/routes">Uttarakhand intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the UTC helpdesk at <a href="tel:${'8476007605'}">8476007605</a> or Dehradun control room <a href="tel:${'0135-2623435'.replace(/[^0-9]/g, '')}">0135-2623435</a>.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily UTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our corridor listings on /uttarakhand/routes.' },
      { q: 'Do UTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the UTC helpdesk at 8476007605.' }
    ]
  },
  ...PNR['uttarakhand'],
];
