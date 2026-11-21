/**
 * State-level utility guides for Tamil Nadu (TNSTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Tamil Nadu State Transport Corporation & SETC records (https://www.tnstc.in).
 */

export const GUIDES = [
  {
    slug: 'tnstc-helpline-number',
    navLabel: 'TNSTC helpline & customer care',
    title: 'TNSTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'TNSTC official helpline 9513508001 for Tamil Nadu bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'TNSTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">TNSTC 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'9513508001'.replace(/[^0-9]/g, '')}">Call 9513508001</a></div>
      </div>
      <p>The primary statewide contact line for Tamil Nadu State Transport Corporation & SETC (TNSTC) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'9513508001'.replace(/[^0-9]/g, '')}">9513508001</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'9513508001'.replace(/[^0-9]/g, '')}">9513508001</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'044-24796070'.replace(/[^0-9]/g, '')}">044-24796070</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://www.tnstc.in" target="_blank" rel="noopener">www.tnstc.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>commercial@tnstc.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'9513508001'.replace(/[^0-9]/g, '')}">9513508001</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://www.tnstc.in" target="_blank" rel="noopener">www.tnstc.in</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/tamil-nadu">Tamil Nadu bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the TNSTC customer care telephone number?', a: 'The primary customer care phone number for TNSTC in Tamil Nadu is 9513508001, assisted by control room line 044-24796070.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 9513508001 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Log in to tnstc.in with your PNR, navigate to Manage Bookings, and select Cancel Ticket. Refunds are credited to the original payment mode.' }
    ]
  },
  {
    slug: 'tnstc-bus-fare',
    navLabel: 'TNSTC bus fare & ticket pricing',
    title: 'TNSTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How TNSTC bus fares are calculated across Tamil Nadu: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'TNSTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Tamil Nadu State Transport Corporation & SETC (TNSTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Tamil Nadu. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>TNSTC Bus Service Classes</h2>
      <ul>
        <li><strong>Mofussil Ordinary / Express:</strong> Inter-district point-to-point buses linking rural junctions with taluk headquarters.</li>
        <li><strong>Deluxe 2x2:</strong> Comfortable pushback seating operating across medium-distance intercity highways.</li>
        <li><strong>Ultra Deluxe (SETC):</strong> Non-AC air-suspension luxury buses operating on long-distance interstate routes.</li>
        <li><strong>Classic Air Conditioned (AC):</strong> Modern air-conditioned express buses operating between Chennai, Coimbatore, and Madurai.</li>
        <li><strong>SETC AC Sleeper & Seater:</strong> Premium multi-axle overnight sleeper coaches connecting Tamil Nadu with Bengaluru, Kochi, and Hyderabad.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Vidiyal Payanam scheme guarantees free travel for all women commuters in ordinary town buses; free student travel passes issued statewide; senior citizen travel tokens.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://www.tnstc.in" target="_blank" rel="noopener">www.tnstc.in</a> or review our point-to-point <a href="/tamil-nadu/routes">Tamil Nadu intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is TNSTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Tamil Nadu buses?', a: 'Vidiyal Payanam scheme guarantees free travel for all women commuters in ordinary town buses; free student travel passes issued statewide; senior citizen travel tokens.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through tnstc.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'tnstc-online-ticket-booking',
    navLabel: 'TNSTC online ticket booking',
    title: 'TNSTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve TNSTC bus tickets online on tnstc.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'TNSTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://www.tnstc.in" target="_blank" rel="noopener">Visit tnstc.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on TNSTC express, deluxe, and AC bus services across Tamil Nadu through the official ticketing portal <a href="https://www.tnstc.in" target="_blank" rel="noopener">tnstc.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://www.tnstc.in" target="_blank" rel="noopener">tnstc.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book TNSTC tickets online?', a: 'The official booking portal is tnstc.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by TNSTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'tnstc-bus-timetable',
    navLabel: 'TNSTC bus timetable & schedules',
    title: 'TNSTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for TNSTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Tamil Nadu.',
    h1: 'TNSTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Tamil Nadu State Transport Corporation & SETC (TNSTC) buses operating from central bus terminals and district transport hubs across Tamil Nadu.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/tamil-nadu">Tamil Nadu bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/tamil-nadu/routes">Tamil Nadu intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'9513508001'.replace(/[^0-9]/g, '')}">9513508001</a> for live bus running updates.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily TNSTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /tamil-nadu/routes.' },
      { q: 'Do TNSTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 9513508001.' }
    ]
  }
];
