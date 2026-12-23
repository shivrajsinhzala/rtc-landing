/**
 * PNR (ticket) status guides, one per state that has a public lookup we could open.
 * Every field name below was read on the corporation's own page on 24 December 2026.
 * No live ticket was looked up, so nothing here claims what a result screen shows.
 * Rajasthan is left out: its booking site showed only a maintenance notice that day.
 * PNR_TABLE feeds /bus-pnr-status; PNR[state] is spread into that state's GUIDES.
 */
const CHECKED = '24 December 2026';
const a = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
const tel = (n) => `<a href="tel:${n.replace(/[^0-9]/g, '')}">${n}</a>`;
const button = (note, href, label) => `<div class="card"><p style="margin:0 0 .5rem;font-weight:600;">${note}</p><div class="call-btns">${a(href, label)}</div></div>`;
const ol = (...items) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
const table = (head, ...rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const about = (corp) => `<p><strong>About this page:</strong> this is an independent guide, not the ${corp} website. We cannot see your booking, and you should enter your PNR only on the official pages linked above. We opened those pages on ${CHECKED} and read what they ask for. We did not have a live ticket to look up, so the result screen may show more or less than you expect. Other states: <a href="/bus-pnr-status">bus PNR status for every state</a>.</p>`;

export const PNR = {
  'uttar-pradesh': [{
    slug: 'upsrtc-pnr-status',
    navLabel: 'UPSRTC PNR status & bus details',
    title: 'UPSRTC PNR Status: Check UP Roadways Bus Details',
    description: 'Check UPSRTC PNR status on the official site: open Know Your Bus Details, enter your PNR and the captcha. Plus how to reprint a UP Roadways ticket.',
    h1: 'UPSRTC PNR status: find your bus from your ticket',
    bodyHtml: `${button('Official UPSRTC booking site', 'https://www.onlineupsrtc.co.in/', 'Open onlineupsrtc.co.in')}
<p><strong>Quick answer:</strong> on ${a('https://www.onlineupsrtc.co.in/', 'onlineupsrtc.co.in')}, press the orange <b>Know Your Bus Details</b> button on the home page. A small box opens. Enter your PNR number and the captcha, then press Submit. It does not ask for a login or a mobile number.</p>
<h2>How to check a UP Roadways PNR</h2>
${ol('Open the booking site. The button is on the left, under the welcome text.', 'Press Know Your Bus Details.', 'Type the PNR number from your e-ticket or SMS.', 'Type the letters and digits in the picture, then press Submit.', 'If the captcha is hard to read, close the box and open it again for a new one.')}
<h2>Which page do you need?</h2>
${table(['You want to', 'Use', 'It asks for'], ['See the bus for your booking', 'Know Your Bus Details', 'PNR and captcha'], ['Get your ticket again', 'Reprint Booked eTicket', 'Guest: mobile number, captcha and OTP. Member: email or phone and password'], ['Cancel', 'Cancel Booked eTicket', 'The account or mobile number you booked with'], ['See the bus on a map', a('https://margdarshi.upsrtcvlt.com/trackBus.html', 'Margdarshi'), 'Bus number, not PNR'])}
<h2>From PNR to live location</h2>
<p>These are two separate systems. The booking site knows your PNR. Margdarshi, the live map, knows only bus numbers. So check your PNR close to departure, and if a bus number is shown, type that number into Margdarshi. Our <a href="/uttar-pradesh/upsrtc-bus-tracking">UPSRTC bus tracking guide</a> covers that step.</p>
<h2>Lost the SMS with your PNR?</h2>
<p>Use Reprint Booked eTicket. If you booked as a guest, it verifies the mobile number used for the booking with an OTP, so you need that phone with you. The page heading there says "Continue Ticket Cancellation as", which looks wrong but is the page the Reprint menu opens.</p>
<h2>PNR not working, or money taken without a ticket</h2>
<p>Call ${tel('1800-180-2877')} (toll free, 24 hours) or write to online.support@upsrtc.com. UPSRTC says its staff never ask for an OTP or card details, so do not share them with anyone who calls.</p>
<div lang="hi"><h2>UPSRTC PNR status kaise check kare (हिंदी में)</h2>${ol('onlineupsrtc.co.in खोलें।', 'Know Your Bus Details दबाएँ।', 'टिकट या SMS से PNR नंबर भरें और कैप्चा लिखें।', 'Submit दबाएँ।', 'दिक्कत हो तो 1800-180-2877 पर कॉल करें।')}</div>
${about('UPSRTC')}`,
    faq: [
      { q: 'How do I check my UPSRTC PNR status?', a: 'Open onlineupsrtc.co.in, press Know Your Bus Details, enter your PNR and the captcha, and press Submit. No login is needed.' },
      { q: 'Can I find my UP Roadways bus number from the PNR?', a: 'Know Your Bus Details is the official page for that. Try it close to departure. We could not test it with a live ticket, so ask at the counter if no bus number appears.' },
      { q: 'How do I download my UPSRTC ticket again?', a: 'Use Reprint Booked eTicket on onlineupsrtc.co.in. Guests verify the booking mobile number by OTP; members sign in.' },
      { q: 'Can I track a UPSRTC bus on a map by PNR?', a: 'No. The Margdarshi map searches by bus number only.' },
    ],
  }],

  'tamil-nadu': [{
    slug: 'tnstc-pnr-status',
    navLabel: 'TNSTC & SETC PNR status',
    title: 'TNSTC PNR Status: Check SETC Ticket & Bus Details',
    description: 'Check TNSTC and SETC PNR status on tnstc.in with your PNR and mobile number. Also: view or print a ticket without the PNR, and Know Your Bus.',
    h1: 'TNSTC and SETC PNR status check',
    bodyHtml: `${button('Official TNSTC ticket status page', 'https://www.tnstc.in/OTRSOnline/preALLPNRStatus.do', 'Check PNR status on tnstc.in')}
<p><strong>Quick answer:</strong> open ${a('https://www.tnstc.in/OTRSOnline/preALLPNRStatus.do', 'Ticket Status')} on tnstc.in, enter your PNR number and the mobile number used for the booking, and press Submit. SETC long-distance tickets are booked on the same site, so the same page is used for both.</p>
<h2>Three TNSTC pages that take a PNR</h2>
${table(['Page', 'It asks for', 'Use it to'], [a('https://www.tnstc.in/OTRSOnline/preALLPNRStatus.do', 'Ticket Status'), 'PNR and mobile number', 'Check whether the booking is confirmed'], [a('https://www.tnstc.in/OTRSOnline/preGuestViewBookingHistory.do', 'View / Print Ticket'), 'PNR, or the booking date with mobile number or email', 'Get the ticket again'], [a('https://www.tnstc.in/OTRSOnline/preKnowYourConductor.do', 'Know Your Bus'), 'PNR, or trip code', 'Look up the bus for your trip'])}
<h2>Forgot your PNR?</h2>
<p>TNSTC is one of the few corporations that lets you search without it. On View / Print Ticket, choose the second option, then give the booking date and either the mobile number or the email you booked with. The date asked for is the day you <em>booked</em>, not the day you travel.</p>
<h2>Bus number for your SETC ticket</h2>
<p>Use Know Your Bus with your PNR. If someone has sent you only the trip code printed on the ticket, choose Search by Tripcode in the same place. Buses are assigned near departure, so an early search may find nothing. The <a href="/tamil-nadu/tnstc-bus-tracking">TNSTC and SETC tracking guide</a> explains what to do next.</p>
<h2>Payment made but no PNR</h2>
<p>There is a separate Refund / Transaction Status entry in the Services menu. For refunds on e-tickets the site says to allow three bank working days, then to call SETC on ${tel('7825812626')} (toll free) or write to commercial@tnstc.org. For bank questions it lists BillDesk on ${tel('044-49076316')} and ${tel('044-49076326')}.</p>
<div lang="ta"><h2>TNSTC PNR நிலை பார்ப்பது எப்படி? (தமிழ்)</h2>${ol('tnstc.in தளத்தில் Ticket Status பக்கத்தைத் திறக்கவும்.', 'PNR எண்ணையும் முன்பதிவு செய்த மொபைல் எண்ணையும் உள்ளிடவும்.', 'Submit அழுத்தவும்.', 'பேருந்து விவரத்திற்கு Know Your Bus பக்கத்தைப் பயன்படுத்தவும்.')}</div>
${about('TNSTC')}`,
    faq: [
      { q: 'How do I check SETC PNR status?', a: 'Use Ticket Status on tnstc.in. Enter the PNR and the mobile number used for booking. SETC and TNSTC share this page.' },
      { q: 'Can I get my TNSTC ticket without the PNR?', a: 'Yes. View / Print Ticket can search by booking date with your mobile number or email.' },
      { q: 'How do I find my SETC bus number from the PNR?', a: 'Open Know Your Bus on tnstc.in and enter the PNR. Try again closer to departure if nothing is found.' },
      { q: 'What is the TNSTC reservation helpline?', a: 'The site lists 7825812626 as the toll-free number for online reservation.' },
    ],
  }],

  karnataka: [{
    slug: 'ksrtc-pnr-status',
    navLabel: 'KSRTC PNR status (Karnataka)',
    title: 'KSRTC PNR Status Karnataka: Check Bus Ticket Online',
    description: 'KSRTC PNR status for Karnataka buses: enter PNR and mobile number on ksrtc.in. No PNR? Search by mobile or email. How to view or cancel a ticket.',
    h1: 'KSRTC PNR status check (Karnataka)',
    bodyHtml: `${button('Official KSRTC booking enquiry', 'https://www.ksrtc.in/status', 'Check PNR on ksrtc.in')}
<p><strong>Quick answer:</strong> open ${a('https://www.ksrtc.in/status', 'Booking Enquiry')} on ksrtc.in. Bus PNR Enquiry is already selected. Enter your PNR number and mobile number, then press Search.</p>
<p>Travelling in Kerala? That is a different KSRTC with its own site. Use the <a href="/kerala/kerala-ksrtc-pnr-status">Kerala KSRTC PNR guide</a>.</p>
<h2>Four searches on the KSRTC enquiry page</h2>
${table(['Option', 'When to use it'], ['Bus PNR Enquiry', 'You have the PNR and the mobile number'], ['OB Reference Enquiry', 'Payment went through but the ticket did not arrive, and you have the OB reference'], ['Mobile/Email ID Based Enquiry', 'You lost the PNR'], ['Bus Service Enquiry', 'You want to look up a service, not a booking'])}
<h2>How to write the PNR: with or without the ticket number?</h2>
<p>This confuses many people. The View Booking and Cancel Ticket pages want the PNR and the ticket number joined by a hyphen, like <b>123456-87654</b>. That is KSRTC's own example. If a page rejects your number, check whether you left out the second part.</p>
<h2>View, change or cancel the booking</h2>
<ul><li>${a('https://www.ksrtc.in/ticket/mybooking', 'View Booking')} asks for the PNR and ticket number, plus your mobile number.</li><li>Changes to a booking need an OTP, and the page says a change is allowed only once per PNR.</li><li>${a('https://www.ksrtc.in/ticket/cancel', 'Cancel Ticket')} asks for the PNR and ticket number.</li></ul>
<h2>Does the PNR show where the bus is?</h2>
<p>No. It is about your booking. See <a href="/karnataka/ksrtc-bus-tracking">KSRTC bus tracking in Karnataka</a> for finding the bus itself. For help with a booking, KSRTC lists ${tel('080-26252625')} at the top of its site.</p>
<div lang="kn"><h2>KSRTC PNR ಸ್ಥಿತಿ ನೋಡುವುದು ಹೇಗೆ? (ಕನ್ನಡ)</h2>${ol('ksrtc.in ನಲ್ಲಿ Booking Enquiry ತೆರೆಯಿರಿ.', 'PNR ಸಂಖ್ಯೆ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.', 'Search ಒತ್ತಿ.', 'PNR ಇಲ್ಲದಿದ್ದರೆ Mobile/Email ID Based Enquiry ಬಳಸಿ.')}</div>
${about('KSRTC')}`,
    faq: [
      { q: 'How can I check my KSRTC ticket status by PNR?', a: 'Open ksrtc.in/status, enter the PNR and mobile number under Bus PNR Enquiry, and press Search.' },
      { q: 'What if I lost my KSRTC PNR number?', a: 'Use Mobile/Email ID Based Enquiry on the same page with the contact details used for booking.' },
      { q: 'What is the KSRTC PNR format?', a: 'For viewing or cancelling, KSRTC wants the PNR and ticket number together, for example 123456-87654.' },
      { q: 'Is the Karnataka page valid for Kerala KSRTC tickets?', a: 'No. Kerala tickets are checked on onlineksrtcswift.com.' },
    ],
  }],

  kerala: [{
    slug: 'kerala-ksrtc-pnr-status',
    navLabel: 'Kerala KSRTC PNR status',
    title: 'Kerala KSRTC PNR Status: Booking & Trip Check',
    description: 'Kerala KSRTC and Swift PNR status: use Status Check to look up your booking, trip, payment or waiting list, with a PNR, phone, email or payment ID.',
    h1: 'Kerala KSRTC and Swift PNR status',
    bodyHtml: `${button('Official Kerala KSRTC status page', 'https://onlineksrtcswift.com/status', 'Open Status Check')}
<p><strong>Quick answer:</strong> open ${a('https://onlineksrtcswift.com/status', 'Status Check')} on onlineksrtcswift.com. Choose <b>Booking</b>, then <b>PNR-Ticket</b>, and enter the number from your ticket. To ask about the bus run and not the seat, choose <b>Trip</b> instead.</p>
<h2>Booking, Trip, Payment or Waiting List?</h2>
${table(['Choose', 'What you are asking', 'Search by'], ['Booking', 'Is my seat booked?', 'Indian phone number, email ID, PNR-Ticket, or payment gateway transaction ID'], ['Trip', 'What about this bus run?', 'PNR-Ticket or trip code'], ['Payment', 'Did my payment go through?', 'Shown after you select it'], ['Waiting List Booking', 'Has my waiting list ticket moved?', 'Shown after you select it'])}
<p>The Trip option is easy to miss. It is separate from the booking search, and it is the one to open on the day you travel.</p>
<h2>How to enter a Kerala KSRTC PNR</h2>
<p>The site's example is <b>123456-87654</b>: the PNR, a hyphen, then the ticket number. Copy both parts from your ticket.</p>
<h2>No PNR because the payment got stuck?</h2>
<p>Choose Booking and search with the payment gateway transaction ID. You will find that ID in the message from your bank or UPI app. If a booking exists, this is the way to find it without a PNR.</p>
<h2>View or cancel a ticket</h2>
<ul><li>${a('https://onlineksrtcswift.com/ticket/mybooking', 'View Confirm Booking')} needs the PNR with ticket number and your mobile number.</li><li>${a('https://onlineksrtcswift.com/ticket/cancel', 'Confirm Cancellation')} needs the PNR with ticket number.</li><li>Waiting list tickets have their own view and cancel pages under Manage Booking and Cancellation.</li></ul>
<h2>Who to call</h2>
<p>For route enquiries the site lists ${tel('0471-2463799')}, ${tel('9447071021')} and the toll-free ${tel('18005994011')}. For a problem with the website it gives rsnksrtc@kerala.gov.in. To see your bus on a map, read <a href="/kerala/kerala-ksrtc-bus-tracking">Kerala KSRTC bus tracking</a>.</p>
<div lang="ml"><h2>KSRTC PNR സ്റ്റാറ്റസ് എങ്ങനെ നോക്കാം? (മലയാളം)</h2>${ol('onlineksrtcswift.com ൽ Status Check തുറക്കുക.', 'Booking തിരഞ്ഞെടുത്ത് PNR-Ticket അമർത്തുക.', 'ടിക്കറ്റിലെ നമ്പർ നൽകുക.', 'യാത്രാ ദിവസം Trip എന്ന ഓപ്ഷനും നോക്കുക.')}</div>
${about('Kerala KSRTC')}`,
    faq: [
      { q: 'How do I check Kerala KSRTC PNR status?', a: 'Open onlineksrtcswift.com/status, choose Booking, then PNR-Ticket, and enter the PNR and ticket number.' },
      { q: 'Is KSRTC Swift PNR checked on the same site?', a: 'Yes. onlineksrtcswift.com is the Kerala KSRTC booking site, including Swift services.' },
      { q: 'What is the difference between Booking and Trip status?', a: 'Booking is about your seat. Trip is about the bus run, and can be searched by PNR-Ticket or trip code.' },
      { q: 'Can I check a KSRTC booking with only the payment ID?', a: 'Yes. Under Booking there is an option for the payment gateway transaction ID.' },
    ],
  }],

  'andhra-pradesh': [{
    slug: 'apsrtc-pnr-status',
    navLabel: 'APSRTC ticket (PNR) status',
    title: 'APSRTC PNR Status: Check Ticket by Ticket Number',
    description: 'Check APSRTC PNR status on apsrtconline.in with your ticket number and mobile number. What Transaction Status and Service Status mean, and the UID.',
    h1: 'APSRTC PNR status: ticket enquiry',
    bodyHtml: `${button('Official APSRTC ticket status page', 'https://www.apsrtconline.in/oprs-web/ticket/waitlist.do', 'Check ticket status')}
<p><strong>Quick answer:</strong> open ${a('https://www.apsrtconline.in/oprs-web/ticket/waitlist.do', 'Ticket Status')} on apsrtconline.in, keep Ticket Enquiry selected, enter your ticket number and mobile number, and press Submit. APSRTC's page says "Ticket No.", not PNR.</p>
<h2>Ticket Enquiry, Transaction Status, Service Status</h2>
${table(['Option', 'Pick it when'], ['Ticket Enquiry', 'You have a ticket number and want to check the booking'], ['Transaction Status', 'Money was deducted but no ticket came'], ['Service Status', 'Your question is about the bus service, not your seat'])}
<h2>Three numbers on an APSRTC ticket</h2>
<ul><li><b>Ticket number</b>: for checking and cancelling the booking.</li><li><b>UID number</b>: the Cancel Ticket page asks for this along with the ticket number and mobile number, so do not delete the message that has it.</li><li><b>Service number</b>: for live tracking. The APSRTC tracker does not accept a ticket number.</li></ul>
<p>That last one catches many passengers. To see the bus on a map, copy the service number and follow our <a href="/andhra-pradesh/apsrtc-bus-tracking">APSRTC bus tracking guide</a>.</p>
<h2>Cancel an APSRTC ticket</h2>
${ol(`Open ${a('https://www.apsrtconline.in/oprs-web/guest/ticket/cancel.do', 'Cancel Ticket')}.`, 'Enter the ticket number, UID number and mobile number.', 'Booked a return? There is a Cancel Return Journey choice on the same page. Check it before you submit.')}
<h2>Ticket number not found</h2>
<p>Check that you are using the mobile number given at booking. Tickets bought in another app may need to be checked in that app. APSRTC customer support is on ${tel('0866-2570005')}, 24 hours.</p>
<div lang="te"><h2>APSRTC టికెట్ స్టేటస్ ఎలా చూడాలి? (తెలుగు)</h2>${ol('apsrtconline.in లో Ticket Status తెరవండి.', 'టికెట్ నంబర్, మొబైల్ నంబర్ నమోదు చేయండి.', 'Submit నొక్కండి.', 'బస్సు ఎక్కడ ఉందో చూడడానికి సర్వీస్ నంబర్ వాడండి.')}</div>
${about('APSRTC')}`,
    faq: [
      { q: 'How do I check APSRTC PNR status?', a: 'Use Ticket Status on apsrtconline.in. Enter the ticket number and the mobile number used for booking.' },
      { q: 'What is the UID number on an APSRTC ticket?', a: 'It is a second number that the Cancel Ticket page asks for, together with the ticket number and mobile number.' },
      { q: 'Can I track an APSRTC bus with my ticket number?', a: 'No. Live tracking works by service number or vehicle number.' },
      { q: 'Payment was deducted but I have no APSRTC ticket. What now?', a: 'Choose Transaction Status on the Ticket Status page, or call 0866-2570005.' },
    ],
  }],

  telangana: [{
    slug: 'tgsrtc-pnr-status',
    navLabel: 'TGSRTC (TSRTC) ticket status',
    title: 'TGSRTC PNR Status: Check TSRTC Ticket Online',
    description: 'TGSRTC (TSRTC) PNR status: use Manage/Cancel on tgsrtcbus.in with your ticket number and the email or phone used for booking. What to carry on the bus.',
    h1: 'TGSRTC (TSRTC) PNR and ticket status',
    bodyHtml: `${button('Official TGSRTC booking page', 'https://www.tgsrtcbus.in/manage-bookings.html', 'Open Manage/Cancel')}
<p><strong>Quick answer:</strong> TGSRTC has no page called PNR status. Open ${a('https://www.tgsrtcbus.in/manage-bookings.html', 'Manage/Cancel')} on tgsrtcbus.in and enter your ticket number with the email or phone number used for booking.</p>
<p>The page is shared by viewing and cancelling. Read each button before you press it, so that you do not cancel by mistake.</p>
<h2>How to look up a TSRTC ticket</h2>
${ol('Find the ticket number in your confirmation email or SMS.', 'Open Manage/Cancel from the top menu.', 'Enter the ticket number in the first box.', 'Enter the email or phone number in the second box. Use the one given at booking, even if someone else booked for you.', 'Press Submit.')}
<h2>Old TSRTC site or new TGSRTC site?</h2>
<p>The corporation changed its name from TSRTC to TGSRTC. Bookings are now on tgsrtcbus.in. If an old message or bookmark takes you to a TSRTC address that does not open, start from the new site.</p>
<h2>What you must carry</h2>
<p>The site's terms ask for a copy of the e-ticket and the photo ID named on it. They also say an e-ticket cannot be passed to another person, and that TGSRTC may change a seat number. If your seat is different when you board, ask the conductor.</p>
<h2>Failed payment or refund</h2>
<p>The terms give online.support@tsrtcbus.in for money deducted without a ticket. Include the ticket or transaction number. The call centre is ${tel('040-69440000')}.</p>
<p>To find the bus on the day, use the service number from the same ticket: see <a href="/telangana/tgsrtc-bus-tracking">TGSRTC bus tracking with Gamyam</a>.</p>
<div lang="te"><h2>TGSRTC టికెట్ స్టేటస్ (తెలుగు)</h2>${ol('tgsrtcbus.in లో Manage/Cancel తెరవండి.', 'టికెట్ నంబర్ నమోదు చేయండి.', 'బుకింగ్ సమయంలో ఇచ్చిన ఈమెయిల్ లేదా ఫోన్ నంబర్ ఇవ్వండి.', 'Submit నొక్కండి.')}</div>
${about('TGSRTC')}`,
    faq: [
      { q: 'How do I check TSRTC PNR status?', a: 'Open Manage/Cancel on tgsrtcbus.in and enter the ticket number with the email or phone number used for booking.' },
      { q: 'Is there a separate PNR page for TGSRTC?', a: 'We did not find one. Manage/Cancel is the page that looks up a ticket.' },
      { q: 'Can I give my TGSRTC e-ticket to someone else?', a: 'No. The terms say an e-ticket is not transferable and ask for the photo ID named on it.' },
      { q: 'What is the TGSRTC call centre number?', a: '040-69440000.' },
    ],
  }],

  'himachal-pradesh': [{
    slug: 'hrtc-pnr-status',
    navLabel: 'HRTC ticket (PNR) enquiry',
    title: 'HRTC PNR Status: Himachal Bus Ticket Enquiry',
    description: 'HRTC PNR status: enter ticket number and mobile number in Ticket Enquiry. No ticket number? Search by mobile, email or OB reference on the HRTC site.',
    h1: 'HRTC PNR status: ticket enquiry',
    bodyHtml: `${button('Official HRTC ticket enquiry', 'https://online.hrtchp.com/oprs-web/ticket/waitlist.do', 'Open Ticket Enquiry')}
<p><strong>Quick answer:</strong> open ${a('https://online.hrtchp.com/oprs-web/ticket/waitlist.do', 'Ticket Enquiry')} on online.hrtchp.com, enter the ticket number and mobile number, and press Submit. HRTC calls it a ticket number, not a PNR.</p>
<h2>Paid, but no ticket number?</h2>
<p>Choose <b>Transaction Status</b> on the same page. HRTC gives three ways to search:</p>
${table(['Search by', 'You also need'], ['OB reference number', 'Nothing else'], ['Mobile number', 'The date you booked'], ['Email ID', 'The date you booked'])}
<p>So keep the booking date in mind as well as the travel date. If you paid by UPI, the payment time in your UPI app tells you the booking date.</p>
<h2>Check the bus service, not the seat</h2>
<p>Choose <b>Service Status</b>. It takes a ticket number, or a service number with the departure date. This helps in the monsoon and in snow, when hill routes are changed or stopped at short notice. We could not confirm how quickly it is updated, so call the bus stand before leaving home in bad weather.</p>
<h2>Cancel an HRTC ticket</h2>
<p>${a('https://online.hrtchp.com/oprs-web/guest/ticket/cancel.do', 'Cancel Tickets')} asks for the ticket number and mobile number. No login is asked for on that page.</p>
<h2>Seats that are sold only at the counter</h2>
<p>A note on the site says services with a star are booked at the HRTC counter. If a bus you know does not appear online, that may be the reason, and the counter will have the details of that ticket.</p>
<p>The ticket page does not show where the bus is. For that, see <a href="/himachal-pradesh/hrtc-bus-tracking">HRTC bus tracking in Himachal</a>, which lists control room numbers.</p>
<div lang="hi"><h2>HRTC टिकट स्टेटस कैसे देखें (हिंदी में)</h2>${ol('online.hrtchp.com पर Ticket Enquiry खोलें।', 'टिकट नंबर और मोबाइल नंबर भरें।', 'Submit दबाएँ।', 'टिकट नंबर न हो तो Transaction Status में मोबाइल नंबर और बुकिंग की तारीख भरें।')}</div>
${about('HRTC')}`,
    faq: [
      { q: 'How can I check HRTC PNR status?', a: 'Open Ticket Enquiry on online.hrtchp.com and enter the ticket number and mobile number.' },
      { q: 'Can I find an HRTC booking without the ticket number?', a: 'Yes. Under Transaction Status, search by OB reference, or by mobile number or email with the booking date.' },
      { q: 'Does HRTC ticket enquiry show the live bus location?', a: 'No. It is about the booking or the service, not a map.' },
      { q: 'How do I cancel an HRTC ticket?', a: 'Use Cancel Tickets on online.hrtchp.com with your ticket number and mobile number.' },
    ],
  }],

  uttarakhand: [{
    slug: 'utc-pnr-status',
    navLabel: 'UTC PNR (ticket) status',
    title: 'UTC PNR Status: Uttarakhand Roadways Ticket Check',
    description: 'Check Uttarakhand Roadways (UTC) PNR status with only the PNR and captcha. Works for website, counter, agent, RedBus and AbhiBus tickets.',
    h1: 'UTC PNR status: Uttarakhand Roadways ticket',
    bodyHtml: `${button('Official UTC PNR status page', 'https://utconline.uk.gov.in/downloadTicket.aspx', 'Check PNR(Ticket) Status')}
<p><strong>Quick answer:</strong> open ${a('https://utconline.uk.gov.in/downloadTicket.aspx', 'PNR(Ticket) Status')} on utconline.uk.gov.in, enter the PNR and the text in the picture, and press View. No mobile number is asked for.</p>
<h2>It works even if you did not book on the UTC website</h2>
<p>This is the useful part. UTC says the page covers tickets from its website or app, from booking counters, from agents, and from other platforms such as RedBus and AbhiBus. It also covers attempts that failed.</p>
${table(['Where you booked', 'Check status', 'Download the ticket'], ['UTC website or app', 'UTC PNR page', 'UTC website or app'], ['RedBus, AbhiBus or similar', 'UTC PNR page', 'The same app you booked in'], ['Counter or agent', 'UTC PNR page', 'Ask that counter or agent'])}
<p>UTC says a confirmed ticket can be downloaded only from the platform where it was booked.</p>
<h2>Steps</h2>
${ol('Copy the PNR from your ticket or SMS. If you booked through an app, look for the UTC PNR and not only that app\'s own booking ID.', 'Open the PNR(Ticket) Status page.', 'Enter the PNR and the picture text exactly as shown.', 'Press View. Use Reset if you made a mistake.')}
<h2>Booking failed at the payment step?</h2>
<p>Check the PNR before you pay again. The page also covers unsuccessful attempts, so it can save you from booking the same seat twice.</p>
<h2>Cancel, or find the bus</h2>
<ul><li>${a('https://utconline.uk.gov.in/cancelTicket.aspx', 'Cancel Ticket')} is in the same menu. For a ticket from RedBus or AbhiBus, start in that app.</li><li>UTC also has a ${a('https://utconline.uk.gov.in/trackMyBus.aspx', 'Track My Bus')} page.</li><li>For help, call ${tel('8476007605')}, or a stand from the <a href="/uttarakhand">Uttarakhand bus stand directory</a>.</li></ul>
<div lang="hi"><h2>उत्तराखंड रोडवेज PNR स्टेटस कैसे देखें (हिंदी में)</h2>${ol('utconline.uk.gov.in पर PNR(Ticket) Status खोलें।', 'PNR नंबर और तस्वीर में लिखे अक्षर भरें।', 'View दबाएँ।', 'RedBus या AbhiBus से लिया टिकट भी यहाँ देख सकते हैं।')}</div>
${about('UTC')}`,
    faq: [
      { q: 'How do I check Uttarakhand Roadways PNR status?', a: 'Open PNR(Ticket) Status on utconline.uk.gov.in, enter the PNR and the picture text, and press View.' },
      { q: 'Can I check a UTC ticket booked on RedBus?', a: 'Yes. UTC says its status page covers tickets booked on third-party platforms. Download the ticket from RedBus itself.' },
      { q: 'Do I need my mobile number for UTC PNR status?', a: 'No. The page asks only for the PNR and the picture text.' },
    ],
  }],

  punjab: [{
    slug: 'punbus-pnr-status',
    navLabel: 'PUNBUS PNR status',
    title: 'PUNBUS PNR Status: Punjab Roadways Ticket Check',
    description: 'Check PUNBUS and Punjab Roadways PNR status with your PNR and ticket number on punbusonline.com, plus the depot refund email addresses.',
    h1: 'PUNBUS PNR status: Punjab Roadways ticket',
    bodyHtml: `${button('Official PUNBUS booking page', 'https://www.punbusonline.com/ticket/mybooking', 'Open View Booking')}
<p><strong>Quick answer:</strong> open ${a('https://www.punbusonline.com/ticket/mybooking', 'View Booking')} on punbusonline.com, enter the PNR in the first box and the ticket number in the second, and press View Booking. You need both numbers. A mobile number will not do instead.</p>
<h2>How to check a PUNBUS ticket</h2>
${ol('Open your e-ticket or SMS and find two numbers: PNR and Ticket No.', 'Enter each in its own box. Do not join them with a hyphen here.', 'Press View Booking.')}
<h2>Refund not received: write to the depot first</h2>
<p>PUNBUS handles refunds by depot. The site asks you to email the depot named on your ticket. If it is not settled in seven days, write to refund@punbusonline.com.</p>
${table(['Depot', 'Refund email'], ['Chandigarh', 'refundchd@punbusonline.com'], ['Amritsar 1', 'refundasr1@punbusonline.com'], ['Amritsar 2', 'refundasr2@punbusonline.com'], ['Jalandhar 1', 'refundprj1@punbusonline.com'], ['Ludhiana', 'refundldh@punbusonline.com'], ['Pathankot', 'refundptk@punbusonline.com'], ['Hoshiarpur', 'refundhsr@punbusonline.com'], ['Ropar', 'refundrpr@punbusonline.com'], ['Muktsar', 'refundmkt@punbusonline.com'])}
<p>More depots are listed under the form on the official page. Put your PNR, ticket number, travel date and bank reference in the email.</p>
<h2>PRTC tickets</h2>
<p>PRTC (Patiala) is a separate corporation. A PRTC ticket may not be found on the PUNBUS site, so look at the name printed on your ticket first.</p>
<h2>Cancel or call</h2>
<p>${a('https://www.punbusonline.com/ticket/cancel', 'Cancellation')} asks for the same two numbers. The helpline shown on the site is ${tel('08065927755')}. To follow the bus on the day, see <a href="/punjab/punbus-bus-tracking">PUNBUS and PRTC bus tracking</a>.</p>
<div lang="pa"><h2>PUNBUS PNR ਸਟੇਟਸ ਕਿਵੇਂ ਦੇਖੀਏ? (ਪੰਜਾਬੀ)</h2>${ol('punbusonline.com ਤੇ View Booking ਖੋਲ੍ਹੋ।', 'PNR ਨੰਬਰ ਅਤੇ ਟਿਕਟ ਨੰਬਰ ਭਰੋ।', 'View Booking ਦਬਾਓ।', 'ਰਿਫੰਡ ਲਈ ਪਹਿਲਾਂ ਆਪਣੇ ਡਿਪੂ ਨੂੰ ਈਮੇਲ ਕਰੋ।')}</div>
${about('PUNBUS')}`,
    faq: [
      { q: 'How do I check PUNBUS PNR status?', a: 'Open View Booking on punbusonline.com and enter both the PNR and the ticket number.' },
      { q: 'I have only the PNR. Can I check my Punjab Roadways ticket?', a: 'The page requires the ticket number too. It is on the same e-ticket or SMS.' },
      { q: 'Where do I complain about a PUNBUS refund?', a: 'Email the depot on your ticket first. After seven days, write to refund@punbusonline.com.' },
      { q: 'What is the PUNBUS helpline number?', a: 'The booking site shows 08065927755.' },
    ],
  }],

  maharashtra: [{
    slug: 'msrtc-pnr-status',
    navLabel: 'MSRTC PNR & ticket status',
    title: 'MSRTC PNR Status: Check ST Bus Ticket Online',
    description: 'MSRTC PNR status: the site has no open PNR search, so sign in and open My Tickets. Cancellation charges by hour, and help if money was cut.',
    h1: 'MSRTC PNR status: where to find your ST ticket',
    bodyHtml: `${button('Official MSRTC booking site', 'https://npublic.msrtcors.com/reservation-home?faces-redirect=true&deviceType=browser', 'Open MSRTC booking')}
<p><strong>Quick answer:</strong> we found no box on the MSRTC booking site where anyone can type a PNR. Your ticket is kept inside your account. Press <b>Login</b>, sign in with the account you booked with, and open <b>My Tickets</b>.</p>
<h2>How to see your MSRTC ticket</h2>
${ol('Open the MSRTC booking site and press Login at the top right.', 'Sign in with the account used for the booking.', 'Open My Tickets in the menu on the left.', 'Select the ticket to view or cancel it.')}
<p>Booked through another app or an agent? The ticket will not be in your MSRTC account. Check in that app, or ask the agent.</p>
<h2>Money cut, but no ticket</h2>
<p>MSRTC says to look in My Tickets first. If the ticket is not there, its FAQ gives these times:</p>
${table(['You paid by', 'Refund time in the MSRTC FAQ'], ['Bank account', 'Within 7 working days'], ['Credit or debit card', 'Within 14 days'])}
<p>After that, MSRTC asks you to follow up with your bank or card company.</p>
<h2>MSRTC cancellation charges</h2>
${table(['When you cancel', 'Cut from the fare'], ['24 hours before departure', '10%'], ['12 hours before departure', '25%'], ['4 hours before departure', '50%'], ['Less than 4 hours before', 'Cancellation is not allowed'])}
<p>The time is counted from when the bus leaves its <b>first</b> stand, not yours. If you board halfway, your last chance to cancel comes earlier than you may expect. Reservation and convenience charges are not returned. The date, time and passenger name on a ticket cannot be changed: you have to cancel and book again.</p>
<h2>MSRTC cancelled the bus</h2>
<p>The FAQ says to give a print of the e-ticket to the depot's Chief Manager. If the refund does not come, email msrtchelpdesk@gmail.com with your transaction ID, PNR and the date you gave the ticket. That is where the PNR is really needed, so keep it. The helpline is ${tel('1800-22-1250')}.</p>
<p>Booking for the first time? See <a href="/maharashtra/msrtc-online-ticket-booking">how to book an MSRTC ticket online</a>.</p>
<div lang="mr"><h2>MSRTC तिकीट कसे पाहावे? (मराठी)</h2>${ol('MSRTC च्या बुकिंग साइटवर Login करा.', 'My Tickets उघडा.', 'आपले तिकीट निवडा.', 'पैसे गेले पण तिकीट मिळाले नाही तर आधी My Tickets तपासा.')}</div>
${about('MSRTC')}`,
    faq: [
      { q: 'How do I check my MSRTC PNR status?', a: 'Sign in to the MSRTC booking site and open My Tickets. We found no public PNR search on the site.' },
      { q: 'Can I cancel an MSRTC ticket 2 hours before departure?', a: 'No. MSRTC allows cancellation only up to 4 hours before the bus leaves its first stand.' },
      { q: 'How much is cut when I cancel an MSRTC ticket?', a: '10% at 24 hours, 25% at 12 hours and 50% at 4 hours before departure, according to the MSRTC FAQ.' },
      { q: 'Can I change the date on an MSRTC ticket?', a: 'No. You have to cancel it and book again.' },
    ],
  }],
};

/** One row per state on /bus-pnr-status. `href` is our own guide, or the official page. */
export const PNR_TABLE = [
  { state: 'Uttar Pradesh', corp: 'UPSRTC', needs: 'PNR and captcha', page: 'Know Your Bus Details', official: 'https://www.onlineupsrtc.co.in/', guide: '/uttar-pradesh/upsrtc-pnr-status' },
  { state: 'Gujarat', corp: 'GSRTC', needs: 'PNR', page: 'gsrtc.in', official: 'https://gsrtc.in/', guide: 'https://gsrtc.shivrajsinh.in/gsrtc-online-booking-pnr-tracking' },
  { state: 'Maharashtra', corp: 'MSRTC', needs: 'Account login', page: 'My Tickets', official: 'https://npublic.msrtcors.com/reservation-home?faces-redirect=true&deviceType=browser', guide: '/maharashtra/msrtc-pnr-status' },
  { state: 'Karnataka', corp: 'KSRTC', needs: 'PNR and mobile number', page: 'Booking Enquiry', official: 'https://www.ksrtc.in/status', guide: '/karnataka/ksrtc-pnr-status' },
  { state: 'Kerala', corp: 'KSRTC / Swift', needs: 'PNR with ticket number, phone, email or payment ID', page: 'Status Check', official: 'https://onlineksrtcswift.com/status', guide: '/kerala/kerala-ksrtc-pnr-status' },
  { state: 'Tamil Nadu', corp: 'TNSTC / SETC', needs: 'PNR and mobile number', page: 'Ticket Status', official: 'https://www.tnstc.in/OTRSOnline/preALLPNRStatus.do', guide: '/tamil-nadu/tnstc-pnr-status' },
  { state: 'Andhra Pradesh', corp: 'APSRTC', needs: 'Ticket number and mobile number', page: 'Ticket Status', official: 'https://www.apsrtconline.in/oprs-web/ticket/waitlist.do', guide: '/andhra-pradesh/apsrtc-pnr-status' },
  { state: 'Telangana', corp: 'TGSRTC', needs: 'Ticket number and email or phone', page: 'Manage/Cancel', official: 'https://www.tgsrtcbus.in/manage-bookings.html', guide: '/telangana/tgsrtc-pnr-status' },
  { state: 'Himachal Pradesh', corp: 'HRTC', needs: 'Ticket number and mobile number', page: 'Ticket Enquiry', official: 'https://online.hrtchp.com/oprs-web/ticket/waitlist.do', guide: '/himachal-pradesh/hrtc-pnr-status' },
  { state: 'Uttarakhand', corp: 'UTC', needs: 'PNR and captcha', page: 'PNR(Ticket) Status', official: 'https://utconline.uk.gov.in/downloadTicket.aspx', guide: '/uttarakhand/utc-pnr-status' },
  { state: 'Punjab', corp: 'PUNBUS', needs: 'PNR and ticket number', page: 'View Booking', official: 'https://www.punbusonline.com/ticket/mybooking', guide: '/punjab/punbus-pnr-status' },
  { state: 'Haryana', corp: 'Haryana Roadways', needs: 'Use Reprint Booked eTicket', page: 'Reprint Booked eTicket', official: 'https://ebooking.hrtransport.gov.in/', guide: null },
  { state: 'Rajasthan', corp: 'RSRTC', needs: 'Site was under maintenance when we checked', page: 'rsrtconline', official: 'https://rsrtconline.rajasthan.gov.in/', guide: null },
];
