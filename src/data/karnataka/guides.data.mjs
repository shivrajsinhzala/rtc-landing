/**
 * State-level utility guides for Karnataka (KSRTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Karnataka State Road Transport Corporation records (https://ksrtc.in).
 */

export const GUIDES = [
  {
    slug: 'ksrtc-helpline-number',
    navLabel: 'KSRTC helpline & customer care',
    title: 'KSRTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'KSRTC official helpline 080-26252625 for Karnataka bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'KSRTC helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">KSRTC 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'080-26252625'.replace(/[^0-9]/g, '')}">Call 080-26252625</a></div>
      </div>
      <p>The primary statewide contact line for Karnataka State Road Transport Corporation (KSRTC) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'080-26252625'.replace(/[^0-9]/g, '')}">080-26252625</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'080-26252625'.replace(/[^0-9]/g, '')}">080-26252625</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'080-49596666'.replace(/[^0-9]/g, '')}">080-49596666</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://ksrtc.in" target="_blank" rel="noopener">ksrtc.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>customercare@ksrtc.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'080-26252625'.replace(/[^0-9]/g, '')}">080-26252625</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://ksrtc.in" target="_blank" rel="noopener">ksrtc.in</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/karnataka">Karnataka bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the KSRTC customer care telephone number?', a: 'The primary customer care phone number for KSRTC in Karnataka is 080-26252625, assisted by control room line 080-49596666.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 080-26252625 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Log in to ksrtc.in with your PNR, navigate to Manage Bookings, and select Cancel Ticket. Refunds are credited to the original payment mode.' }
    ]
  },
  {
    slug: 'ksrtc-bus-fare',
    navLabel: 'KSRTC bus fare & ticket pricing',
    title: 'KSRTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How KSRTC bus fares are calculated across Karnataka: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'KSRTC bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Karnataka State Road Transport Corporation (KSRTC) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Karnataka. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>KSRTC Bus Service Classes</h2>
      <ul>
        <li><strong>Karnataka Sarige:</strong> Standard red intercity express buses connecting all taluks and districts.</li>
        <li><strong>Rajahamsa Executive:</strong> Non-AC deluxe 2x2 pushback seating designed for comfortable overnight intercity journeys.</li>
        <li><strong>Airavat Club Class (Volvo):</strong> Multi-axle luxury air-conditioned coaches operating across intercity and interstate express routes.</li>
        <li><strong>Ambari Utsav (Dream Class):</strong> Premium Volvo 9600 luxury sleeper coaches connecting Bengaluru with Mumbai, Hyderabad, and Chennai.</li>
        <li><strong>Flybus:</strong> Dedicated non-stop air-conditioned luxury transit connecting Kempegowda International Airport with Mysuru, Coimbatore, and Madikeri.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Shakti Scheme provides 100% free travel for all domicile women and girl students across ordinary and Karnataka Sarige services; student concessions and senior citizen discounts available.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://ksrtc.in" target="_blank" rel="noopener">ksrtc.in</a> or review our point-to-point <a href="/karnataka/routes">Karnataka intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is KSRTC bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Karnataka buses?', a: 'Shakti Scheme provides 100% free travel for all domicile women and girl students across ordinary and Karnataka Sarige services; student concessions and senior citizen discounts available.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through ksrtc.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'ksrtc-online-ticket-booking',
    navLabel: 'KSRTC online ticket booking',
    title: 'KSRTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve KSRTC bus tickets online on ksrtc.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'KSRTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://ksrtc.in" target="_blank" rel="noopener">Visit ksrtc.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on KSRTC express, deluxe, and AC bus services across Karnataka through the official ticketing portal <a href="https://ksrtc.in" target="_blank" rel="noopener">ksrtc.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://ksrtc.in" target="_blank" rel="noopener">ksrtc.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book KSRTC tickets online?', a: 'The official booking portal is ksrtc.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by KSRTC?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'ksrtc-bus-timetable',
    navLabel: 'KSRTC bus timetable & schedules',
    title: 'KSRTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for KSRTC bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Karnataka.',
    h1: 'KSRTC bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Karnataka State Road Transport Corporation (KSRTC) buses operating from central bus terminals and district transport hubs across Karnataka.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/karnataka">Karnataka bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/karnataka/routes">Karnataka intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'080-26252625'.replace(/[^0-9]/g, '')}">080-26252625</a> for live bus running updates.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily KSRTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /karnataka/routes.' },
      { q: 'Do KSRTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 080-26252625.' }
    ]
  }
];
