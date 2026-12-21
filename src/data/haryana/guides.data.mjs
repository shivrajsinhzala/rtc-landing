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
    navLabel: 'Haryana Roadways bus time table',
    title: 'Haryana Roadways Bus Time Table 2026: Timings, Routes & Fare',
    description: 'Check Haryana Roadways Bus Time Table 2026: first & last bus timings, depot schedules, Volvo AC & Ordinary fares for Delhi, Chandigarh, Hisar & Rohtak.',
    h1: 'Haryana Roadways Bus Time Table 2026: Timings, Depots &amp; Fares',
    bodyHtml: `
      <p>Complete <strong>Haryana Roadways Bus Time Table 2026</strong> covering peak daytime intervals, 24×7 night express corridors, depot-wise schedules, and indicative Ordinary to Volvo AC Saarthi fares across Haryana, Chandigarh, and Delhi-NCR. Use the instant route filter below to check first bus, last bus, and ticket prices in one second.</p>

      <h2>Depot-Wise Haryana Roadways Timetable Matrix (2026)</h2>
      <p>Haryana State Transport operates 24 depots with high-frequency departures on NH-44 (GT Road), NH-9 (Rohtak–Hisar–Sirsa), and NH-48 (Gurugram–Jaipur). Typical operating windows across major depots:</p>
      <div class="table-container">
        <table class="depot-table">
          <thead>
            <tr>
              <th>Major Depot / Hub</th>
              <th>Key Corridors</th>
              <th>First–Last Window</th>
              <th>Peak Interval</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Chandigarh (ISBT 17 &amp; 43)</strong></td><td>Delhi, Gurugram, Hisar, Rohtak, Ambala, Shimla</td><td>00:15 AM – 11:55 PM</td><td>10–15 mins (Delhi)</td></tr>
            <tr><td><strong>Delhi (ISBT Kashmere Gate)</strong></td><td>Chandigarh, Panipat, Karnal, Ambala, Rohtak, Hisar, Sirsa</td><td>00:15 AM – 11:55 PM</td><td>10–20 mins</td></tr>
            <tr><td><strong>Gurugram Bus Stand</strong></td><td>Delhi, Jaipur, Chandigarh, Faridabad, Rewari, Hisar</td><td>04:30 AM – 11:30 PM</td><td>10–20 mins</td></tr>
            <tr><td><strong>Rohtak General Bus Stand</strong></td><td>Delhi, Chandigarh, Hisar, Bhiwani, Jind, Panipat</td><td>04:30 AM – 11:00 PM</td><td>15–20 mins</td></tr>
            <tr><td><strong>Hisar General Bus Stand</strong></td><td>Delhi, Chandigarh, Rohtak, Sirsa, Bhiwani, Jaipur</td><td>04:00 AM – 11:00 PM</td><td>20–30 mins</td></tr>
            <tr><td><strong>Panipat &amp; Karnal (GT Road)</strong></td><td>Delhi, Chandigarh, Ambala, Kurukshetra, Rohtak</td><td>04:15 AM – 11:55 PM</td><td>10–15 mins</td></tr>
            <tr><td><strong>Ambala Cantt Bus Stand</strong></td><td>Delhi, Chandigarh, Karnal, Yamunanagar, Shimla</td><td>04:00 AM – 11:55 PM</td><td>10–20 mins</td></tr>
            <tr><td><strong>Faridabad, Rewari &amp; Sirsa</strong></td><td>Delhi, Gurugram, Jaipur, Hisar, Chandigarh</td><td>04:30 AM – 10:30 PM</td><td>15–30 mins</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Haryana Roadways Volvo AC, Haryana Shakti &amp; Ordinary Fare Guide (2026)</h2>
      <p>Indicative 2026 Haryana Roadways one-way ticket ranges by bus class (confirm exact fare at the depot counter or on <a href="https://ors.hartrans.gov.in" target="_blank" rel="noopener">ors.hartrans.gov.in</a>):</p>
      <div class="table-container">
        <table class="depot-table">
          <thead>
            <tr>
              <th>Bus Class</th>
              <th>Indicative Rate / Km</th>
              <th>Typical 150–250 km Fare</th>
              <th>Booking Mode</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Ordinary / Haryana Shakti</strong></td><td>₹1.05 – ₹1.20 / km</td><td>₹170 – ₹300</td><td>Walk-in counter or onboard conductor</td></tr>
            <tr><td><strong>Haryana Gaurav / AC Express</strong></td><td>₹1.55 – ₹1.95 / km</td><td>₹280 – ₹480</td><td>Online (ors.hartrans.gov.in) or counter</td></tr>
            <tr><td><strong>Volvo AC Saarthi (2×2)</strong></td><td>₹2.40 – ₹2.85 / km</td><td>₹620 – ₹700 (Delhi–Chd)</td><td>Advance online booking recommended</td></tr>
          </tbody>
        </table>
      </div>
      <p>Need the full corridor directory with highway distances and fare breakdowns? Browse the <a href="/haryana/routes">Haryana Roadways bus routes &amp; fare list</a>, or find direct stand phone numbers in our <a href="/haryana">Haryana bus station directory</a>.</p>`,
    faq: [
      { q: 'What is the Haryana Roadways bus time table for Delhi to Chandigarh?', a: 'Haryana Roadways runs Delhi ISBT Kashmere Gate to Chandigarh ISBT Sector 17 buses 24x7 every 10–15 minutes, including Ordinary Haryana Shakti, AC Express, and Volvo AC Saarthi coaches.' },
      { q: 'What are the first and last Haryana Roadways bus timings on major routes?', a: 'NH-44 corridors like Delhi–Chandigarh and Delhi–Ambala run 24 hours a day. District corridors such as Delhi–Hisar, Delhi–Rohtak, Gurugram–Jaipur, and Hisar–Chandigarh start between 04:00 AM and 05:00 AM and operate until 10:30 PM – 11:55 PM.' },
      { q: 'How much is the Haryana Roadways Volvo AC vs Ordinary bus fare in 2026?', a: 'Indicative 2026 Haryana Roadways fares start around ₹1.05–₹1.20 per km for Ordinary/Haryana Shakti buses and ₹2.40–₹2.85 per km for Volvo AC Saarthi coaches (e.g., Delhi to Chandigarh is roughly ₹295 Ordinary and ₹650–₹680 Volvo AC).' },
      { q: 'How can I check today’s Haryana Roadways bus timing by phone?', a: 'Call the originating depot enquiry counter listed in the depot directory below, or dial the 24x7 Haryana Roadways helpline at 1800-180-2345 or Chandigarh HQ at 0172-2704014.' },
      { q: 'Where can I book Haryana Roadways Volvo and AC tickets online?', a: 'Advance tickets for Volvo AC Saarthi and AC Express buses can be booked online at the official Haryana Roadways portal (ors.hartrans.gov.in). Ordinary buses are boarded directly at the platform.' }
    ]
  }
];
