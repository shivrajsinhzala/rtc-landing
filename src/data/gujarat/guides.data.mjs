/**
 * State-level utility guides for Gujarat (GSRTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Gujarat State Road Transport Corporation records (https://gsrtc.in).
 */

export const GUIDES = [
  {
    slug: 'gsrtc-helpline-number',
    navLabel: 'GSRTC helpline & customer care',
    title: 'GSRTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'GSRTC official helpline 1800-233-666666 for Gujarat bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'GSRTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">GSRTC 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'1800-233-666666'.replace(/[^0-9]/g, '')}">Call 1800-233-666666</a></div>
      </div>
      <p>The primary statewide contact line for Gujarat State Road Transport Corporation (GSRTC) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'1800-233-666666'.replace(/[^0-9]/g, '')}">1800-233-666666</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'1800-233-666666'.replace(/[^0-9]/g, '')}">1800-233-666666</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'079-25463409'.replace(/[^0-9]/g, '')}">079-25463409</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://gsrtc.in" target="_blank" rel="noopener">gsrtc.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>customercare@gsrtc.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'1800-233-666666'.replace(/[^0-9]/g, '')}">1800-233-666666</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://gsrtc.in" target="_blank" rel="noopener">gsrtc.in</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/gujarat">Gujarat bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the GSRTC customer care telephone number?', a: 'The primary customer care phone number for GSRTC in Gujarat is 1800-233-666666, assisted by control room line 079-25463409.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 1800-233-666666 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Log in to gsrtc.in with your PNR, navigate to Manage Bookings, and select Cancel Ticket. Refunds are credited to the original payment mode.' }
    ]
  },
  {
    slug: 'gsrtc-bus-fare',
    navLabel: 'GSRTC bus fare & ticket pricing',
    title: 'GSRTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How GSRTC bus fares are calculated across Gujarat: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'GSRTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Gujarat State Road Transport Corporation (GSRTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Gujarat. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>GSRTC Bus Service Classes</h2>
      <ul>
        <li><strong>Express (Ordinary):</strong> High-frequency intercity buses connecting all talukas, villages, and district headquarters.</li>
        <li><strong>Gurjarnagari Express:</strong> Long-distance fast intercity buses with distinct silver-blue livery and limited commercial stops.</li>
        <li><strong>Sleeper Coach (Non-AC):</strong> Comfortable 2x1 sleeper berths operating on overnight routes to Saurashtra and Kutch.</li>
        <li><strong>Gurjarnagari Sleeper & Seater:</strong> Hybrid seating and sleeping arrangement for intermediate passenger convenience.</li>
        <li><strong>Volvo & Intercity AC Bus:</strong> Premium air-conditioned luxury services on Ahmedabad-Surat, Ahmedabad-Rajkot, and Vadodara corridors.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Free passes for girl students (Kanya Kelavani scheme); 75% subsidized student bus pass for boys; 100% free travel for Divyang passengers with attendants; senior citizen concessions.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://gsrtc.in" target="_blank" rel="noopener">gsrtc.in</a> or review our point-to-point <a href="/gujarat/routes">Gujarat intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is GSRTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Gujarat buses?', a: 'Free passes for girl students (Kanya Kelavani scheme); 75% subsidized student bus pass for boys; 100% free travel for Divyang passengers with attendants; senior citizen concessions.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through gsrtc.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'gsrtc-online-ticket-booking',
    navLabel: 'GSRTC online ticket booking',
    title: 'GSRTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve GSRTC bus tickets online on gsrtc.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'GSRTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://gsrtc.in" target="_blank" rel="noopener">Visit gsrtc.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on GSRTC express, deluxe, and AC bus services across Gujarat through the official ticketing portal <a href="https://gsrtc.in" target="_blank" rel="noopener">gsrtc.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://gsrtc.in" target="_blank" rel="noopener">gsrtc.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book GSRTC tickets online?', a: 'The official booking portal is gsrtc.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by GSRTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'gsrtc-bus-timetable',
    navLabel: 'GSRTC bus timetable & schedules',
    title: 'GSRTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for GSRTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Gujarat.',
    h1: 'GSRTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Gujarat State Road Transport Corporation (GSRTC) buses operating from central bus terminals and district transport hubs across Gujarat.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/gujarat">Gujarat bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/gujarat/routes">Gujarat intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'1800-233-666666'.replace(/[^0-9]/g, '')}">1800-233-666666</a> for live bus running updates.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily GSRTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /gujarat/routes.' },
      { q: 'Do GSRTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 1800-233-666666.' }
    ]
  }
];
