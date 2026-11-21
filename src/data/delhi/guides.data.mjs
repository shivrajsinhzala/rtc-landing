/**
 * State-level utility guides for Delhi (Delhi ISBT).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Delhi Transport Corporation & Inter-State Bus Terminals (DTIDC) records (https://dtc.delhi.gov.in).
 */

export const GUIDES = [
  {
    slug: 'delhi-isbt-helpline-number',
    navLabel: 'Delhi ISBT helpline & customer care',
    title: 'Delhi ISBT Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'Delhi ISBT official helpline 011-23860290 for Delhi bus enquiries, timetable status, online booking refunds, and passenger assistance.',
    h1: 'Delhi ISBT helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Delhi ISBT 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'011-23860290'.replace(/[^0-9]/g, '')}">Call 011-23860290</a></div>
      </div>
      <p>The primary statewide contact line for Delhi Transport Corporation & Inter-State Bus Terminals (DTIDC) (Delhi ISBT) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'011-23860290'.replace(/[^0-9]/g, '')}">011-23860290</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'011-23860290'.replace(/[^0-9]/g, '')}">011-23860290</a></td></tr>
        <tr><td>Alternative / Control room line</td><td><a href="tel:${'011-23317600'.replace(/[^0-9]/g, '')}">011-23317600</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://dtc.delhi.gov.in" target="_blank" rel="noopener">dtc.delhi.gov.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>feedback-dtc@delhi.gov.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'011-23860290'.replace(/[^0-9]/g, '')}">011-23860290</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://dtc.delhi.gov.in" target="_blank" rel="noopener">dtc.delhi.gov.in</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/delhi">Delhi bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the Delhi ISBT customer care telephone number?', a: 'The primary customer care phone number for Delhi ISBT in Delhi is 011-23860290, assisted by control room line 011-23317600.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 011-23860290 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Log in to dtc.delhi.gov.in with your PNR, navigate to Manage Bookings, and select Cancel Ticket. Refunds are credited to the original payment mode.' }
    ]
  },
  {
    slug: 'delhi-isbt-bus-fare',
    navLabel: 'Delhi ISBT bus fare & ticket pricing',
    title: 'Delhi ISBT Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How Delhi ISBT bus fares are calculated across Delhi: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'Delhi ISBT bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Delhi Transport Corporation & Inter-State Bus Terminals (DTIDC) (Delhi ISBT) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Delhi. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>Delhi ISBT Bus Service Classes</h2>
      <ul>
        <li><strong>Interstate Express Desks:</strong> Terminating and departing long-distance express buses operated by UPSRTC, Haryana Roadways, RSRTC, HRTC, UTC, and PUNBUS.</li>
        <li><strong>DTC AC Electric Buses:</strong> Zero-emission low-floor air-conditioned buses connecting ISBT Kashmere Gate, Anand Vihar, and Sarai Kale Khan.</li>
        <li><strong>DTC Low Floor Non-AC:</strong> High-capacity intra-city transit linking interstate terminals with Delhi railway stations and Metro hubs.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Pink Ticket scheme allows 100% free travel for all women commuters across DTC and Cluster buses; subsidized student passes; senior citizen discounted transit passes.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://dtc.delhi.gov.in" target="_blank" rel="noopener">dtc.delhi.gov.in</a> or review our point-to-point <a href="/delhi/routes">Delhi intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is Delhi ISBT bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Delhi buses?', a: 'Pink Ticket scheme allows 100% free travel for all women commuters across DTC and Cluster buses; subsidized student passes; senior citizen discounted transit passes.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through dtc.delhi.gov.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'delhi-isbt-online-ticket-booking',
    navLabel: 'Delhi ISBT online ticket booking',
    title: 'Delhi ISBT Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve Delhi ISBT bus tickets online on dtc.delhi.gov.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'Delhi ISBT online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://dtc.delhi.gov.in" target="_blank" rel="noopener">Visit dtc.delhi.gov.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on Delhi ISBT express, deluxe, and AC bus services across Delhi through the official ticketing portal <a href="https://dtc.delhi.gov.in" target="_blank" rel="noopener">dtc.delhi.gov.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://dtc.delhi.gov.in" target="_blank" rel="noopener">dtc.delhi.gov.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book Delhi ISBT tickets online?', a: 'The official booking portal is dtc.delhi.gov.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by Delhi ISBT?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'delhi-isbt-bus-timetable',
    navLabel: 'Delhi ISBT bus timetable & schedules',
    title: 'Delhi ISBT Bus Timetable — Daily Departure Schedules & Routes',
    description: 'Directory reference for Delhi ISBT bus departure timings, first bus, last bus, night services, and intercity frequencies connecting Delhi.',
    h1: 'Delhi ISBT bus timetable, daily schedules & route frequency',
    bodyHtml: `
      <p>Comprehensive schedule reference for Delhi Transport Corporation & Inter-State Bus Terminals (DTIDC) (Delhi ISBT) buses operating from central bus terminals and district transport hubs across Delhi.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>District Station Timetables:</strong> Visit our <a href="/delhi">Delhi bus station directory</a> to view platform counters, station master numbers, and local departures.</li>
        <li><strong>Intercity Route Timetables:</strong> View our dedicated <a href="/delhi/routes">Delhi intercity bus routes directory</a> for departure intervals, distance, travel duration, and fare comparisons.</li>
        <li><strong>24x7 Customer Enquiry:</strong> Call the central helpline at <a href="tel:${'011-23860290'.replace(/[^0-9]/g, '')}">011-23860290</a> for live bus running updates.</li>
      </ul>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily Delhi ISBT bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /delhi/routes.' },
      { q: 'Do Delhi ISBT buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 011-23860290.' }
    ]
  }
];
