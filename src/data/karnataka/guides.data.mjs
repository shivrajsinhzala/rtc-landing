/**
 * State-level utility guides for Karnataka (KSRTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Karnataka State Road Transport Corporation records (https://ksrtc.in).
 */

import { PNR } from '../pnr.data.mjs';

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
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Open Cancel Ticket on ksrtc.in and enter the PNR and ticket number joined by a hyphen, for example 123456-87654.' }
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
      <p>Already waiting? See <a href="/karnataka/ksrtc-bus-tracking">how to track a KSRTC bus</a>.</p>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily KSRTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /karnataka/routes.' },
      { q: 'Do KSRTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 080-26252625.' }
    ]
  },
  {
    "slug": "ksrtc-bus-tracking",
    "navLabel": "KSRTC bus tracking",
    "title": "KSRTC Bus Tracking Karnataka: PNR, Live Location, App",
    "description": "KSRTC bus tracking in Karnataka: no official live map is open yet. See what your PNR shows, how to find your bus number, and who to call if it is late.",
    "h1": "KSRTC bus tracking in Karnataka: what works today",
    "bodyHtml": "\n<p><strong>Quick answer:</strong> Karnataka KSRTC does not have a live bus map open to passengers yet. We looked on 23 December 2026: the menu on <a href=\"https://www.ksrtc.in/\" target=\"_blank\" rel=\"noopener\">ksrtc.in</a> has no tracking option and the official KSRTC AWATAR app does not list one. For now, use your ticket details, the bus stand and the helpline <a href=\"tel:08026252625\">080-26252625</a>. City buses in Bengaluru are different: they have the Namma BMTC app.</p>\n<h2>What you can check, and where</h2>\n<table><tr><th>You want to know</th><th>Where to look</th></tr><tr><td>Is my ticket confirmed?</td><td>PNR Enquiry in the KSRTC AWATAR app, or Booking Enquiry on ksrtc.in</td></tr><tr><td>Which bus is mine?</td><td>The message KSRTC sends before departure, if you get one; otherwise the bus stand enquiry counter</td></tr><tr><td>Has my bus left?</td><td>The bus stand it starts from, or the helpline</td></tr><tr><td>Where is a Bengaluru city bus?</td><td>The Namma BMTC app</td></tr></table>\n<h2>KSRTC bus tracking by PNR number</h2>\n<p>PNR Enquiry shows your booking, not the position of the bus. It is still worth opening before you travel, because it confirms the boarding point and time.</p><ol><li>Open KSRTC AWATAR on <a href=\"https://play.google.com/store/apps/details?id=com.ksrtc.awatar.new\" target=\"_blank\" rel=\"noopener\">Android</a> or <a href=\"https://apps.apple.com/in/app/ksrtc-awatar-2-0/id1250082402\" target=\"_blank\" rel=\"noopener\">iPhone</a>.</li><li>Choose PNR Enquiry and enter the number from your ticket.</li><li>Note the boarding point and departure time.</li><li>Call the bus stand if the bus is not at the platform by then.</li></ol>\n<h2>How to find your KSRTC bus number</h2>\n<p>One passenger wrote in December 2026 that KSRTC used to message the conductor's mobile number and the bus number in good time, but that the details now sometimes arrive only at the last minute. So keep checking your messages. If nothing has come 30 minutes before departure, ask at the enquiry counter for the vehicle number of your service.</p><p>With the conductor's number, a short call is the quickest way to learn where the bus is.</p>\n<h2>Tracking an Airavat, Ambaari or Rajahamsa bus</h2>\n<p>Premium buses follow the same rule: we found no separate official tracker for them. If you booked through a private booking site, open the trip there on the day of travel, as some of those sites show tracking for selected buses.</p>\n<h2>Can another app show KSRTC buses live?</h2>\n<p><a href=\"https://play.google.com/store/apps/details?id=com.trackmyksrtc.app\" target=\"_blank\" rel=\"noopener\">Track My Bus</a> is an independent Android app covering KSRTC, NWKRTC and KKRTC. It says clearly that it is not connected to them. It shows a live position only while riders on board share theirs, and otherwise a predicted one. It is new, with just over a thousand installs, so check whether the position is marked LIVE before you rely on it.</p>\n<h2>When will official KSRTC live tracking start?</h2>\n<p>It is planned. In January 2026 KSRTC was <a href=\"https://newsfirstprime.com/karnataka/real-time-bus-tracking-coming-to-ksrtc-passengers-to-get-live-updates-on-mobile-app-11017324\" target=\"_blank\" rel=\"noopener\">reported to be preparing a tracking system</a> for nearly 8,000 buses with a passenger app, expected by the end of March. In September 2026 a <a href=\"https://newskarnataka.com/mysuru/ksrtc-to-introduce-vehicle-tracking-in-mysuru/27092026/\" target=\"_blank\" rel=\"noopener\">second report</a> spoke of Mysuru city buses getting it by the end of the year. We found no announcement that either is open to passengers.</p>\n<h2>Karnataka KSRTC or Kerala KSRTC?</h2>\n<p>Both states use the name KSRTC, and many apps and videos about \"KSRTC live tracking\" are about Kerala. If your bus belongs to Kerala, read <a href=\"/kerala/kerala-ksrtc-bus-tracking\">Kerala KSRTC bus tracking</a> instead.</p>\n<h2>Bus late? Do this</h2>\n<ol><li>Confirm the boarding point on your ticket. Bengaluru has more than one KSRTC terminal.</li><li>Check the first and last bus times below.</li><li>Call KSRTC on <a href=\"tel:08026252625\">080-26252625</a>.</li><li>Call the stand where the bus starts, using the list below.</li></ol><div lang=\"kn\"><h2>KSRTC ಬಸ್ ಟ್ರ್ಯಾಕ್ ಮಾಡುವುದು ಹೇಗೆ? (ಕನ್ನಡ)</h2><ol><li>KSRTC ಬಸ್‌ಗಳಿಗೆ ಸದ್ಯ ಅಧಿಕೃತ ಲೈವ್ ಮ್ಯಾಪ್ ಇಲ್ಲ.</li><li>AWATAR ಆ್ಯಪ್‌ನಲ್ಲಿ PNR ಮೂಲಕ ನಿಮ್ಮ ಟಿಕೆಟ್ ವಿವರ ನೋಡಿ.</li><li>ಬಸ್ ತಡವಾದರೆ 080-26252625 ಗೆ ಕರೆ ಮಾಡಿ.</li></ol></div><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for KSRTC. Apps, links and numbers were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "Can I track a Karnataka KSRTC bus live?",
        "a": "Not on an official KSRTC map. We found no tracking option on ksrtc.in or in the KSRTC AWATAR listing on 23 December 2026."
      },
      {
        "q": "Can I track a KSRTC bus by PNR number?",
        "a": "A PNR shows your booking details, not the location of the bus. Use PNR Enquiry in the AWATAR app to confirm the boarding point and time."
      },
      {
        "q": "How do I get my KSRTC bus number?",
        "a": "Watch for the message sent before departure, or ask the enquiry counter at your boarding stand."
      },
      {
        "q": "Is there an app for Bengaluru city buses?",
        "a": "Yes, Namma BMTC, the official app for BMTC city buses. It does not cover KSRTC intercity buses."
      },
      {
        "q": "Does the Chalo app show Karnataka KSRTC buses?",
        "a": "The Chalo listing names Kerala KSRTC, not Karnataka KSRTC."
      },
      {
        "q": "What is the KSRTC enquiry number?",
        "a": "080-26252625 is shown at the top of ksrtc.in."
      }
    ]
  },
  ...PNR['karnataka'],
];
