/**
 * State-level utility guides for Haryana (Haryana Roadways).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Haryana Roadways State Transport records (https://hartrans.gov.in).
 */

export const GUIDES = [
  {
    slug: 'haryana-roadways-helpline-number',
    navLabel: 'Haryana Roadways helpline & customer care',
    title: 'Haryana Roadways Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'Haryana Roadways toll-free helpline 1800-180-2345 & HQ control room 0172-2704014 for bus enquiries, timetable status, online booking refunds & assistance.',
    h1: 'Haryana Roadways helpline number & 24x7 passenger customer care',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Haryana Roadways 24x7 Statewide Passenger Customer Care</p>
        <div class="call-btns"><a href="tel:${'1800-180-2345'.replace(/[^0-9]/g, '')}">Call 1800-180-2345</a></div>
      </div>
      <p>The primary statewide contact line for Haryana State Transport (Haryana Roadways) — covering bus timetables, platform inquiries, trip delays, cancellation refunds, and commuter grievances — is <a href="tel:${'1800-180-2345'.replace(/[^0-9]/g, '')}">1800-180-2345</a>, backed by Chandigarh HQ control room <a href="tel:${'0172-2704014'.replace(/[^0-9]/g, '')}">0172-2704014</a>.</p>

      <h2>Key Contact Desks & Helplines</h2>
      <table>
        <tr><th>Requirement</th><th>Contact Channel / Desk</th></tr>
        <tr><td>Statewide 24x7 passenger helpline</td><td><a href="tel:${'1800-180-2345'.replace(/[^0-9]/g, '')}">1800-180-2345</a></td></tr>
        <tr><td>HQ Control room / Online enquiry</td><td><a href="tel:${'0172-2704014'.replace(/[^0-9]/g, '')}">0172-2704014</a></td></tr>
        <tr><td>Official web portal</td><td><a href="https://hartrans.gov.in" target="_blank" rel="noopener">hartrans.gov.in</a></td></tr>
        <tr><td>Online reservation support email</td><td>transport.haryana@gov.in</td></tr>
        <tr><td>Specific bus stand enquiry</td><td>See regional bus stand directory below</td></tr>
      </table>

      <h2>How to lodge a grievance or request refund</h2>
      <ol>
        <li><strong>Call Customer Care:</strong> Dial <a href="tel:${'1800-180-2345'.replace(/[^0-9]/g, '')}">1800-180-2345</a> or HQ line <a href="tel:${'0172-2704014'.replace(/[^0-9]/g, '')}">0172-2704014</a> with your Ticket PNR or bus registration details.</li>
        <li><strong>Online Complaint Portal:</strong> Visit the official web portal at <a href="https://hartrans.gov.in" target="_blank" rel="noopener">hartrans.gov.in</a> and register your grievance under passenger assistance.</li>
        <li><strong>Station Master Office:</strong> At any central bus station, record your complaint in the official Complaint Register in the Station Master room.</li>
      </ol>
      <p>For station-specific enquiry counters, check the direct telephone numbers in our <a href="/haryana">Haryana bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the Haryana Roadways customer care telephone number?', a: 'The primary customer care phone number for Haryana Roadways in Haryana is 1800-180-2345, assisted by headquarters control room line 0172-2704014.' },
      { q: 'How can I enquire about bus delays or departure platform numbers?', a: 'You can call the 24x7 control line at 1800-180-2345 / 0172-2704014 or check the direct platform inquiry counters listed under each district bus station.' },
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Log in to ors.hartrans.gov.in with your PNR, navigate to Manage Bookings, and select Cancel Ticket. Refunds are credited to the original payment mode.' }
    ]
  },
  {
    slug: 'haryana-roadways-bus-fare',
    navLabel: 'Haryana Roadways bus fare & ticket pricing',
    title: 'Haryana Roadways Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'How Haryana Roadways bus fares are calculated across Haryana: distance slabs, service classes, online booking charges, and passenger welfare concessions.',
    h1: 'Haryana Roadways bus fare calculation, service classes & concessions',
    bodyHtml: `
      <p>Haryana Roadways State Transport (Haryana Roadways) determines passenger bus fares based on distance slabs (per kilometer tariff) approved by the State Transport Authority of Haryana. Total payable fares reflect service class, highway toll surcharges, passenger insurance cess, and valid government welfare concessions.</p>

      <h2>Haryana Roadways Bus Service Classes</h2>
      <ul>
        <li><strong>Ordinary Express (Saarthi):</strong> Standard 52-seater express buses forming the backbone of transit across Haryana and NCR.</li>
        <li><strong>Haryana Uday (CNG/Green):</strong> Eco-friendly suburban and regional transit buses operating across Delhi-NCR and satellite towns.</li>
        <li><strong>Haryana Gaurav:</strong> Deluxe cushioned bus service offering high-speed intercity connectivity.</li>
        <li><strong>Haryana Shakti:</strong> Superfast non-stop services linking Chandigarh with Delhi, Rohtak, Hisar, and Gurugram.</li>
        <li><strong>Volvo AC Saarthi:</strong> Premium multi-axle AC luxury buses operating from Chandigarh, Gurugram, and Faridabad to Delhi and hill stations.</li>
      </ul>

      <h2>Welfare Concessions & Free Travel Schemes</h2>
      <p>Senior citizens (age 60+ Haryana domicile) enjoy 50% fare discount; girl students travel free up to educational institutions; subsidized bus passes for daily commuters.</p>

      <h2>Important Fare Calculation Information</h2>
      <p>Ticket fares may undergo periodic regulatory revisions to align with fuel prices and toll gate tariff changes. For exact live ticket pricing, commuters are advised to use the official fare calculator on <a href="https://hartrans.gov.in" target="_blank" rel="noopener">hartrans.gov.in</a> or review our point-to-point <a href="/haryana/routes">Haryana intercity bus route schedules</a>.</p>`,
    faq: [
      { q: 'How is Haryana Roadways bus fare calculated?', a: 'Fares are calculated based on tariff per passenger-kilometer for the specific bus category (Ordinary, Deluxe, AC), plus toll fees and statutory passenger welfare cess.' },
      { q: 'What travel concessions are available in Haryana buses?', a: 'Senior citizens (age 60+ Haryana domicile) enjoy 50% fare discount; girl students travel free up to educational institutions; subsidized bus passes for daily commuters.' },
      { q: 'Do online ticket bookings attract extra convenience fees?', a: 'Online reservations made through ors.hartrans.gov.in may incur a nominal portal service charge or payment gateway fee.' }
    ]
  },
  {
    slug: 'haryana-roadways-online-ticket-booking',
    navLabel: 'Haryana Roadways online ticket booking',
    title: 'Haryana Roadways Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Step-by-step guide to reserve Haryana Roadways bus tickets online on ors.hartrans.gov.in: seat selection, digital payments, ticket download, and cancellation rules.',
    h1: 'Haryana Roadways online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official Online Passenger Reservation Portal</p>
        <div class="call-btns"><a href="https://hartrans.gov.in" target="_blank" rel="noopener">Visit ors.hartrans.gov.in</a></div>
      </div>
      <p>Passengers can reserve advance seats on Haryana Roadways express, deluxe, and AC bus services across Haryana through the official ticketing portal <a href="https://hartrans.gov.in" target="_blank" rel="noopener">ors.hartrans.gov.in</a> or official mobile applications.</p>

      <h2>Step-by-Step Ticket Reservation Process</h2>
      <ol>
        <li><strong>Open Official Website:</strong> Visit <a href="https://hartrans.gov.in" target="_blank" rel="noopener">ors.hartrans.gov.in</a> or launch the official mobile app.</li>
        <li><strong>Search Journey:</strong> Select your Origin city, Destination city, and Date of Journey. Click 'Search Services'.</li>
        <li><strong>Select Service & Seats:</strong> Filter departures by bus category (Express, Deluxe, AC Sleeper), select your preferred seat layout, and enter passenger names.</li>
        <li><strong>Digital Payment:</strong> Pay securely using UPI, Credit Card, Debit Card, or Net Banking.</li>
        <li><strong>Download Ticket:</strong> Receive your confirmation SMS and email with PNR details. Save the e-ticket PDF on your smartphone.</li>
      </ol>

      <h2>Cancellation & Rescheduling Guidelines</h2>
      <p>Cancellations can be made online before the scheduled trip departure from the originating station. Cancellation fees apply as per standard transport corporation slabs based on notice duration.</p>`,
    faq: [
      { q: 'What is the official website to book Haryana Roadways tickets online?', a: 'The official booking portal is ors.hartrans.gov.in. Avoid third-party unverified portals for direct official refunds.' },
      { q: 'Can I travel with an m-ticket or SMS confirmation?', a: 'Yes, showing the official SMS or m-ticket on your mobile phone alongside a valid government photo ID is accepted.' },
      { q: 'What happens if a bus service is cancelled by Haryana Roadways?', a: 'If a scheduled service is cancelled due to operational reasons, full ticket fare is refunded directly to your original bank account.' }
    ]
  },
  {
    slug: 'haryana-roadways-bus-timetable',
    navLabel: 'Haryana Roadways night bus & schedule rules',
    title: 'Haryana Roadways Night Bus, Volvo & Live Timing Guide',
    description: 'How Haryana Roadways daytime intervals, overnight Saarthi/Volvo schedules & live bus enquiry numbers work. See full corridor tables in our routes directory.',
    h1: 'Haryana Roadways night bus frequency & schedule rules',
    bodyHtml: `
      <p>Schedule guide explaining how <strong>Haryana Roadways</strong> operates peak daytime intervals, night express corridors, and Volvo AC Saarthi departures across all 24 Haryana depots and NCR terminals.</p>

      <h2>Finding Bus Schedules</h2>
      <p>Depending on whether you need terminal platform timings or point-to-point highway schedules:</p>
      <ul>
        <li><strong>Intercity Route Timetables &amp; Fares:</strong> View our complete corridor table with first bus, last bus, frequency, and fares in the <a href="/haryana/routes">Haryana Roadways bus routes directory</a>.</li>
        <li><strong>District Station Enquiry Desks:</strong> Visit our <a href="/haryana">Haryana bus station phone directory</a> to call platform counters directly in Rohtak, Hisar, Rewari, Sirsa, Karnal, Panipat, and Gurugram.</li>
        <li><strong>Central Control Helpline:</strong> Call <a href="tel:${'1800-180-2345'.replace(/[^0-9]/g, '')}">1800-180-2345</a> or HQ line <a href="tel:${'0172-2704014'.replace(/[^0-9]/g, '')}">0172-2704014</a> for schedule confirmations.</li>
      </ul>

      <h2>Daytime Frequency &amp; Overnight Operations</h2>
      <p>Major intercity corridors (Delhi–Chandigarh, Gurugram–Jaipur, Delhi–Rohtak, Delhi–Hisar) operate high-frequency departures every 10 to 30 minutes during peak daytime hours (05:30 AM to 10:00 PM). Overnight mail and express services connect Chandigarh ISBT, Delhi ISBT Kashmere Gate, and western Haryana district headquarters.</p>`,
    faq: [
      { q: 'Where can I see Haryana Roadways corridor-by-corridor departure tables?', a: 'Full corridor tables showing first bus, last bus, departure interval, and fares are published on /haryana/routes.' },
      { q: 'Do Haryana Roadways buses operate 24 hours a day?', a: 'Yes, high-density NH-44 and Delhi-NCR corridors operate round-the-clock including overnight express and AC services.' },
      { q: 'Who can I call if a scheduled Haryana Roadways bus is delayed?', a: 'Call the originating depot enquiry counter listed under /haryana, or dial 1800-180-2345 / 0172-2704014.' }
    ]
  }
];
