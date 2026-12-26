/**
 * State-level utility guides for Rajasthan (RSRTC).
 * High-intent informational queries: helpline, bus fare, online booking, timetable.
 * Every fact here comes from transport.rajasthan.gov.in/rsrtc or rsrtconline.rajasthan.gov.in
 * (checked 26 December 2026). Do not add anything without an official source.
 */

const DIR = 'https://transport.rajasthan.gov.in/content/transportportal/en/RSRTC/directory';
const HOME = 'https://transport.rajasthan.gov.in/rsrtc';
const BOOK = 'https://rsrtconline.rajasthan.gov.in';
const CONCESSIONS = 'https://transport.rajasthan.gov.in/content/dam/transport/RSRTC/pdf/Traffic/concessional_12092025.pdf';

const tel = (n) => `<a href="tel:${n.replace(/[^0-9+]/g, '')}">${n}</a>`;
const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;

export const GUIDES = [
  {
    slug: 'rsrtc-helpline-number',
    navLabel: 'RSRTC helpline & customer care',
    title: 'RSRTC Helpline Number — 24x7 Customer Care, Enquiry & Complaints',
    description: 'RSRTC control room 0141-2373044 and toll free 1800-2000-103 for complaints. Enquiry and online ticket refund numbers for Rajasthan Roadways.',
    h1: 'RSRTC helpline numbers: complaints, enquiry and refunds',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">RSRTC control room, Jaipur (24 hours, complaints)</p>
        <div class="call-btns"><a href="tel:01412373044">Call 0141-2373044</a> <a href="tel:18002000103">Toll free 1800-2000-103</a></div>
      </div>
      <p>RSRTC lists these numbers for complaints. For bus times or platforms, call a bus stand enquiry number below.</p>

      <h2>Complaints and online tickets</h2>
      <table>
        <tr><th>Need</th><th>Contact</th></tr>
        <tr><td>Complaint (24 hours)</td><td>${tel('0141-2373044')}, ${tel('1800-2000-103')} (toll free), ${tel('9549456745')}</td></tr>
        <tr><td>Online ticket, refund, cancellation or technical problem</td><td>${tel('+91 7412069719')}, ${tel('+91 7412069699')}</td></tr>
        <tr><td>Head office email</td><td style="overflow-wrap:anywhere;"><a href="mailto:helpdesk.rsrtc@rajasthan.gov.in">helpdesk.rsrtc@rajasthan.gov.in</a></td></tr>
        <tr><td>Complaint email</td><td style="overflow-wrap:anywhere;"><a href="mailto:emcomplaint.rsrtc@rajasthan.gov.in">emcomplaint.rsrtc@rajasthan.gov.in</a></td></tr>
      </table>

      <h2>Sindhi Camp bus stand, Jaipur</h2>
      <table>
        <tr><th>Desk</th><th>Phone</th></tr>
        <tr><td>General enquiry</td><td>${tel('0141-2207902')}</td></tr>
        <tr><td>Platform 1: Ajmer, Pali, Jodhpur, Chittorgarh, Ahmedabad</td><td>${tel('0141-2207907')}</td></tr>
        <tr><td>Platform 3: Delhi, Alwar, Kota, Baran, Indore, Malpura, Kekri</td><td>${tel('0141-2207906')}</td></tr>
        <tr><td>Platform 4: Nagaur, Sikar, Churu, Hisar, Hanumangarh, Bikaner, Ganganagar, Khetri, Srimadhopur</td><td>${tel('0141-2207914')}</td></tr>
        <tr><td>Platform 5: Hindaun, Bharatpur, Dholpur, Agra</td><td>${tel('0141-2207912')}</td></tr>
        <tr><td>Deluxe bus reservation</td><td>${tel('0141-2205790')}</td></tr>
      </table>

      <h2>Enquiry numbers at other depots</h2>
      <table>
        <tr><th>Depot</th><th>Enquiry</th></tr>
        <tr><td>Ajmer (central bus stand)</td><td>${tel('0145-2429398')}</td></tr>
        <tr><td>Alwar</td><td>${tel('0144-2334984')}</td></tr>
        <tr><td>Bikaner</td><td>${tel('0151-2523800')}</td></tr>
        <tr><td>Jodhpur</td><td>${tel('0291-2544686')}</td></tr>
        <tr><td>Kota</td><td>${tel('0744-2451020')}</td></tr>
        <tr><td>Sikar</td><td>${tel('01572-270339')}</td></tr>
        <tr><td>Udaipur</td><td>${tel('0294-2484191')}</td></tr>
        <tr><td>Delhi</td><td>${tel('011-23864470')}</td></tr>
      </table>
      <p>More numbers are in our <a href="/rajasthan">Rajasthan bus station directory</a>.</p>

      <h2>How to make a complaint</h2>
      <ol>
        <li>Call the control room on ${tel('0141-2373044')} or ${tel('1800-2000-103')}.</li>
        <li>Or write it in the complaint book, or use the complaint box, at the bus station.</li>
        <li>Or email <a href="mailto:emcomplaint.rsrtc@rajasthan.gov.in">emcomplaint.rsrtc@rajasthan.gov.in</a>.</li>
      </ol>
      <p>Official pages: ${link(`${DIR}/contactus.html`, 'RSRTC contact us')}, ${link(`${DIR}/general-enquiry.html`, 'general enquiry numbers')} and ${link(`${DIR}/Depot-Enquiry.html`, 'depot enquiry numbers')}.</p>`,
    faq: [
      { q: 'What is the RSRTC helpline number?', a: 'The 24 hour control room in Jaipur is 0141-2373044, and the toll free number is 1800-2000-103. RSRTC lists both for complaints.' },
      { q: 'Which number do I call about an online ticket refund?', a: 'For e-ticketing, refund, cancellation and technical problems with online tickets, RSRTC lists +91 7412069719 and +91 7412069699.' },
      { q: 'What is the Sindhi Camp Jaipur enquiry number?', a: 'The general enquiry number at Sindhi Camp central bus stand is 0141-2207902.' }
    ]
  },
  {
    slug: 'rsrtc-bus-fare',
    navLabel: 'RSRTC bus fare & ticket pricing',
    title: 'RSRTC Bus Fare — Rates, Service Classes & Concession Rules',
    description: 'What makes up an RSRTC bus fare, how to check it for your trip, and the main free and discounted travel rules as listed on 12 September 2025.',
    h1: 'RSRTC bus fare and concessions',
    bodyHtml: `
      <p>The fare depends on your trip and the type of bus. To see it, search your trip on the ${link(BOOK, 'official booking portal')} and open the fare details. You can also check our <a href="/rajasthan/routes">Rajasthan bus route pages</a>.</p>

      <h2>What the fare can include</h2>
      <ul>
        <li>Adult fare</li>
        <li>Reservation charge, IT charge and HR charge</li>
        <li>Accident surcharge and toll tax</li>
        <li>Sleeper charge, where it applies</li>
        <li>5% GST on Super Luxury and AC Sleeper buses</li>
        <li>Any discount is taken off before the total</li>
      </ul>

      <h2>Bus types on the portal</h2>
      <p>Ordinary, Express, Semi Deluxe, Semi Deluxe sleeper, AC Deluxe, AC Sleeper and Super Luxury (Volvo).</p>

      <h2>Main concessions (list dated 12 September 2025)</h2>
      <table>
        <tr><th>Passenger</th><th>Concession</th><th>Buses and area</th></tr>
        <tr><td>Women</td><td>50% off</td><td>All bus types, within Rajasthan</td></tr>
        <tr><td>Senior citizens aged 60 to 80</td><td>50% off</td><td>All bus types, within Rajasthan</td></tr>
        <tr><td>Aged 80 and above</td><td>Free, and 50% off for one companion</td><td>All bus types, within Rajasthan</td></tr>
        <tr><td>Students</td><td>50% off</td><td>Ordinary and express, home to school or college, up to 75 km</td></tr>
        <tr><td>Competitive exam candidates</td><td>Free</td><td>Ordinary and express, home to exam centre</td></tr>
        <tr><td>Blind, or with a mental disability</td><td>Free, with one companion</td><td>Ordinary and express</td></tr>
        <tr><td>Hearing or locomotor disability, low vision</td><td>Free</td><td>Ordinary and express</td></tr>
        <tr><td>Cancer patients</td><td>75% off, and 50% off for one companion</td><td>Ordinary and express, home to hospital and back</td></tr>
        <tr><td>Pilgrims to listed religious fairs (such as Khatu Shyamji, Pushkar, Ramdevra)</td><td>50% off</td><td>Ordinary and express, within Rajasthan</td></tr>
      </table>
      <p>Proof is needed, such as an age document, certificate or RSRTC RFID card. The list has more categories and conditions: read the ${link(CONCESSIONS, 'official concession list (PDF, in Hindi)')}.</p>`,
    faq: [
      { q: 'Do women get a discount on RSRTC buses?', a: 'Yes. The list dated 12 September 2025 gives women 50% off the fare in all bus types, for travel within Rajasthan.' },
      { q: 'What is the senior citizen concession?', a: 'Ages 60 to 80 get 50% off in all bus types within Rajasthan. Those aged 80 and above travel free, and one companion gets 50% off.' },
      { q: 'Is GST charged on RSRTC tickets?', a: 'The booking portal shows 5% GST added on Super Luxury and AC Sleeper buses.' },
      { q: 'Can I book a concession ticket online?', a: 'The portal FAQ says a few concession tickets can be booked online. You must show the original proof during the journey.' }
    ]
  },
  {
    slug: 'rsrtc-online-ticket-booking',
    navLabel: 'RSRTC online ticket booking',
    title: 'RSRTC Online Ticket Booking — How to Reserve Bus Seats Online',
    description: 'Book RSRTC tickets on rsrtconline.rajasthan.gov.in up to 30 days ahead. Steps, ID rule, extra charges, cancellation charges and refunds.',
    h1: 'RSRTC online bus ticket booking guide',
    bodyHtml: `
      <div class="card">
        <p style="margin:0 0 .5rem;font-weight:600;">Official RSRTC booking portal</p>
        <div class="call-btns"><a href="${BOOK}" target="_blank" rel="noopener">Visit rsrtconline.rajasthan.gov.in</a></div>
      </div>
      <p>RSRTC also lists its reservation app for ${link('https://play.google.com/store/apps/details?id=com.ebix.rsrtcmobileapp', 'Android')} and ${link('https://apps.apple.com/in/app/rsrtc-reservation-app/id1509303843', 'iPhone')}.</p>

      <h2>Booking rules</h2>
      <ul>
        <li>Book up to 30 days before the journey date (not counting the journey date).</li>
        <li>Online booking for a bus closes half an hour before departure.</li>
        <li>Booking and cancellation work from 00:30 to 23:30 IST.</li>
      </ul>

      <h2>How to book</h2>
      <ol>
        <li>Register and sign in on the portal.</li>
        <li>Enter the boarding stop, destination, journey date and bus type, then search.</li>
        <li>Check the fare and seats, then choose Book Ticket.</li>
        <li>Enter passenger details and pick your seat.</li>
        <li>Pay, then print your e-ticket.</li>
      </ol>
      <p><strong>Carry a printout.</strong> The terms ask for a printed e-ticket and an original photo ID during the journey. Without them the ticket is treated as invalid.</p>
      <p>The terms list an extra charge for debit or credit card payments: 1.2% of the total fare and Rs 10 per transaction.</p>

      <h2>Cancellation charges</h2>
      <table>
        <tr><th>When you cancel</th><th>Base fare refunded</th></tr>
        <tr><td>More than 24 hours before departure</td><td>95%</td></tr>
        <tr><td>24 hours to 1 hour before</td><td>80%</td></tr>
        <tr><td>1 hour to 30 minutes before</td><td>50%</td></tr>
        <tr><td>Within 30 minutes of departure</td><td>No refund</td></tr>
      </table>
      <p>HR charge, accident surcharge and toll tax are refunded in full if you cancel before the last 30 minutes. No refund is given if you miss the bus. Money goes back to the bank account, not in cash. You cannot change the date, time, name, gender or age: cancel and book again.</p>

      <h2>If RSRTC cancels or changes the bus</h2>
      <p>If the service is cancelled, breaks down or is changed to another bus type, give a printout of the e-ticket to the Chief Manager of the RSRTC depot concerned. The portal FAQ says the refund reaches your bank account within a week.</p>
      <p>Help with online tickets: ${tel('+91 7412069719')}, ${tel('+91 7412069699')}. Rules can change, so read the terms on the ${link(BOOK, 'portal')} before paying.</p>`,
    faq: [
      { q: 'How many days in advance can I book an RSRTC ticket?', a: 'Up to 30 days before the journey date. Online booking closes half an hour before the bus departs.' },
      { q: 'Is an SMS enough to travel on an online ticket?', a: 'No. The portal terms ask for a printout of the e-ticket and an original photo ID.' },
      { q: 'What are the RSRTC cancellation charges?', a: '5% of the base fare if more than 24 hours before departure, 20% from 24 hours to 1 hour, and 50% from 1 hour to 30 minutes. There is no refund within the last 30 minutes.' },
      { q: 'Can I change my journey date after booking?', a: 'No. You have to cancel the e-ticket and book a new one.' }
    ]
  },
  {
    slug: 'rsrtc-bus-timetable',
    navLabel: 'RSRTC bus timetable & schedules',
    title: 'RSRTC Bus Timetable — Daily Departure Schedules & Routes',
    description: 'RSRTC bus times by route, how to check your travel date on the official portal, and Jaipur Sindhi Camp enquiry numbers.',
    h1: 'RSRTC bus timetable: how to find bus times',
    bodyHtml: `
      <p>Bus times are on our <a href="/rajasthan/routes">Rajasthan bus route pages</a>. They were read from the official RSRTC booking portal for one travel day, so they are not live. Times can differ on your date, and a route page may not have every bus.</p>

      <h2>Check times for your date</h2>
      <ol>
        <li>Open the ${link(BOOK, 'official RSRTC portal')}.</li>
        <li>Enter the boarding stop, destination and journey date, then search.</li>
        <li>Check the departure time and bus type. Online booking opens up to 30 days ahead.</li>
      </ol>

      <h2>Ask at the bus stand</h2>
      <p>RSRTC says time table boards are put up at its major bus stands. At Sindhi Camp, Jaipur, call ${tel('0141-2207902')} for enquiry. Numbers for each platform are in our <a href="/rajasthan">bus station directory</a> and on the ${link(`${DIR}/general-enquiry.html`, 'official enquiry page')}.</p>
      <p>Other depot enquiry numbers are on the ${link(`${DIR}/Depot-Enquiry.html`, 'depot enquiry page')}.</p>`,
    faq: [
      { q: 'Where can I see RSRTC bus times?', a: 'On our route pages, on rsrtconline.rajasthan.gov.in for your journey date, and on time table boards at major bus stands.' },
      { q: 'Are the times on your route pages live?', a: 'No. They were read from the official booking portal for one travel day. Check your own date before you travel.' },
      { q: 'Who do I call for a bus enquiry in Jaipur?', a: 'Call Sindhi Camp enquiry on 0141-2207902.' }
    ]
  }
];
