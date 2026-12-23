/**
 * State-level utility guides for Tamil Nadu (TNSTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable schedule.
 * Sourced directly from official Tamil Nadu State Transport Corporation & SETC records (https://www.tnstc.in).
 */

import { PNR } from '../pnr.data.mjs';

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
      { q: 'How do I cancel my online bus ticket and get a refund?', a: 'Use Cancel Ticket in the Services menu on tnstc.in. For refund questions, call 7825812626 (toll free).' }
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
      <p>Already waiting? See <a href="/tamil-nadu/tnstc-bus-tracking">how to track a TNSTC or SETC bus</a>.</p>

      <h2>Frequency & Night Bus Operations</h2>
      <p>Major intercity corridors operate high-frequency departures with buses departing every 15 to 30 minutes during peak daytime hours (06:00 AM to 10:00 PM). Overnight sleeper and luxury express services run regularly between commercial capitals and industrial centers.</p>`,
    faq: [
      { q: 'Where can I find daily TNSTC bus departure timings?', a: 'Daily departure timings are published at station inquiry counters and through our verified route guides on /tamil-nadu/routes.' },
      { q: 'Do TNSTC buses operate 24 hours a day?', a: 'Yes, high-density intercity corridors and interstate express routes have regular 24x7 operations including night sleeper services.' },
      { q: 'What should I do if a scheduled bus is running late?', a: 'Contact the station master desk at your boarding terminal or call the central helpline at 9513508001.' }
    ]
  },
  {
    "slug": "tnstc-bus-tracking",
    "navLabel": "TNSTC & SETC bus tracking",
    "title": "TNSTC & SETC Bus Tracking: PNR, Bus Number, Live App",
    "description": "TNSTC and SETC bus tracking: use Know Your Bus with your PNR or trip code, see which buses show live in the Chennai apps, and what to do if yours does not.",
    "h1": "TNSTC and SETC bus tracking by PNR, trip code or app",
    "bodyHtml": "<div class=\"card\"><p style=\"margin:0 0 .5rem;font-weight:600;\">Official lookup for booked buses</p><div class=\"call-btns\"><a href=\"https://www.tnstc.in/OTRSOnline/preKnowYourConductor.do\" target=\"_blank\" rel=\"noopener\">Open Know Your Bus on tnstc.in</a></div></div>\n<p><strong>Quick answer:</strong> with a reservation, open <a href=\"https://www.tnstc.in/OTRSOnline/preKnowYourConductor.do\" target=\"_blank\" rel=\"noopener\">Know Your Bus</a> on the official site and enter your PNR. It looks up the bus for your booking; it is not a live map. Live maps exist for Chennai city buses in the Chennai One and Chennai Bus apps. For other TNSTC town and mofussil buses we found no official live tracker.</p>\n<h2>Which bus are you waiting for?</h2>\n<table><tr><th>Your bus</th><th>Best way to find it</th></tr><tr><td>SETC or TNSTC long distance, booked online</td><td>Know Your Bus with your PNR; also open any link in your ticket message</td></tr><tr><td>MTC city bus in Chennai</td><td>Chennai One or Chennai Bus app, live map</td></tr><tr><td>TNSTC town or mofussil bus, no booking</td><td>Bus stand enquiry number, listed below</td></tr></table>\n<h2>How to use Know Your Bus with your PNR</h2>\n<ol><li>Open Know Your Bus. It is also in the Services menu on tnstc.in.</li><li>Keep Search by PNR selected and enter the PNR from your ticket.</li><li>Press Get Details.</li><li>Try again closer to departure if nothing appears, since a bus may be assigned late.</li></ol><p>We opened the form but did not have a live booking to test it with, so we cannot promise exactly what it shows for every bus.</p>\n<h2>How to search by trip code</h2>\n<p>Choose <strong>Search by Tripcode</strong>, enter the booking date and the trip code on your ticket, then press Get Details. This helps when a relative has read you the trip code but not the PNR.</p>\n<h2>How to track an SETC bus live</h2>\n<p>In February 2023 the transport minister said <a href=\"https://www.dtnext.in/news/tamilnadu/soon-chennai-bus-app-to-be-expanded-to-setc\" target=\"_blank\" rel=\"noopener\">SETC buses would be added to the Chennai Bus app</a> once GPS devices were fitted. A 2024 review of that app mentions a tracking link inside a ticket message, though it sometimes opened the wrong route. So:</p><ol><li>Look for a link in your ticket message and open it on the day of travel.</li><li>Check that the route and time match your ticket before trusting the map.</li><li>If it shows another bus, go back to Know Your Bus or call the stand.</li></ol>\n<h2>Tracking Chennai city (MTC) buses</h2>\n<ul><li><strong><a href=\"https://play.google.com/store/apps/details?id=in.mobility.cumta\" target=\"_blank\" rel=\"noopener\">Chennai One</a></strong> comes from CUMTA, the city's transport authority. It has live bus tracking and tickets for bus, metro and suburban trains. An <a href=\"https://apps.apple.com/in/app/chennai-one/id6741205665\" target=\"_blank\" rel=\"noopener\">iPhone version</a> is available.</li><li><strong><a href=\"https://play.google.com/store/apps/details?id=io.ionic.starter67676\" target=\"_blank\" rel=\"noopener\">Chennai Bus</a></strong> shows live MTC buses and route timetables. A November 2026 review says many running buses do not appear.</li></ul><p>If one app shows nothing, try the other before you give up on the bus.</p>\n<h2>How to find your TNSTC or SETC bus number</h2>\n<p>Start with Know Your Bus. If it is empty, ask the enquiry counter for the vehicle number of your service, giving the destination and departure time. Tamil Nadu buses have a TN number plate. The big route number on the front is the route, not the vehicle.</p>\n<h2>What is coming next</h2>\n<p>In April 2026 it was <a href=\"https://www.dtnext.in/amp/story/news/tamilnadu/tnstc-buses-to-get-tracking-devices-panic-buttons-for-real-time-monitoring\" target=\"_blank\" rel=\"noopener\">reported that government buses across Tamil Nadu would get tracking devices</a> and panic buttons. That report describes monitoring by officials in a control centre. It does not promise a public map.</p>\n<h2>Bus not found or running late?</h2>\n<ol><li>Confirm the boarding terminal. In Chennai, many southbound buses leave from Kilambakkam (KCBT), not Koyambedu.</li><li>Check the first and last bus times below.</li><li>For a booking problem, call the reservation line on <a href=\"tel:7825812626\">7825812626</a>, shown on tnstc.in.</li><li>Call the stand your bus starts from, using the list below.</li></ol><div lang=\"ta\"><h2>அரசு பஸ் எங்கே வருகிறது என்று பார்ப்பது எப்படி?</h2><ol><li>tnstc.in தளத்தில் Know Your Bus பக்கத்தைத் திறக்கவும்.</li><li>உங்கள் PNR எண்ணை உள்ளிட்டு Get Details அழுத்தவும்.</li><li>சென்னை மாநகர பேருந்துகளுக்கு Chennai One செயலியைப் பயன்படுத்தவும்.</li><li>விவரம் கிடைக்காவிட்டால் பேருந்து நிலையத்தை அழைக்கவும்.</li></ol></div><p><strong>About this page:</strong> this is an independent guide and we do not run a live tracker for TNSTC, SETC or MTC. Apps, links and numbers were checked on 23 December 2026.</p>",
    "faq": [
      {
        "q": "How can I track an SETC bus using my PNR?",
        "a": "Enter the PNR in Know Your Bus on tnstc.in to look up the bus for your booking. It is not a live map."
      },
      {
        "q": "Can I see the live location of a TNSTC bus?",
        "a": "We found no official live map for TNSTC town and mofussil buses. Chennai city buses are live in the Chennai One and Chennai Bus apps."
      },
      {
        "q": "How do I find my SETC bus number?",
        "a": "Use Know Your Bus with your PNR or trip code near departure time, or ask the enquiry counter at your boarding stand."
      },
      {
        "q": "What is a trip code on a TNSTC ticket?",
        "a": "It identifies the service you booked. Know Your Bus accepts it together with the booking date."
      },
      {
        "q": "Which app tracks government buses in Chennai?",
        "a": "Chennai One and Chennai Bus. Both show MTC city buses live, though not every bus appears."
      },
      {
        "q": "What number do I call about a TNSTC booking?",
        "a": "7825812626 is shown as the online reservation number on tnstc.in."
      }
    ]
  },
  ...PNR['tamil-nadu'],
];
