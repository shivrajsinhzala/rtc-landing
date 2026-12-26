/** Which portal snapshot and which words a state's route and stand pages use. */
import { UPSRTC } from './portal.mjs';
import { RSRTC } from './rsrtc.mjs';

export const CORPS = {
  'uttar-pradesh': {
    portal: UPSRTC, corp: 'UPSRTC', roadways: 'UP Roadways', short: 'UP',
    bookingSite: 'onlineupsrtc.co.in', bookingUrl: 'https://www.onlineupsrtc.co.in',
    directoryUrl: 'https://upsrtc.up.gov.in/en/page/helpline-directory', directoryName: 'UPSRTC enquiry directory',
    guides: { booking: 'upsrtc-online-ticket-booking', fare: 'upsrtc-bus-fare', timetable: 'upsrtc-bus-timetable', helpline: 'upsrtc-helpline-number' },
    seat: 'ordinary non-AC', seatShort: 'ordinary', nonAcHeading: 'Ordinary and Rajdhani, non-AC', nonAcColumn: 'Ordinary', fareWord: 'basic fare',
    fareNote: 'Basic fare per seat as shown on the UPSRTC portal.',
    helplineNote: 'Toll free, 24 hours', helplineAdvice: (n) => `If nobody answers, call the UPSRTC helpline ${n}, which is open 24 hours.`,
  },
  'rajasthan': {
    portal: RSRTC, corp: 'RSRTC', roadways: 'Rajasthan Roadways', short: 'Rajasthan',
    bookingSite: 'rsrtconline.rajasthan.gov.in', bookingUrl: 'https://rsrtconline.rajasthan.gov.in',
    directoryUrl: 'https://transport.rajasthan.gov.in/content/transportportal/en/RSRTC/directory/Depot-Enquiry.html', directoryName: 'RSRTC depot enquiry list',
    guides: { booking: 'rsrtc-online-ticket-booking', fare: 'rsrtc-bus-fare', timetable: 'rsrtc-bus-timetable', helpline: 'rsrtc-helpline-number' },
    seat: 'non-AC', seatShort: 'non-AC', nonAcHeading: 'Express, Ordinary and Semi Deluxe, non-AC', nonAcColumn: 'Non-AC', fareWord: 'adult fare',
    fareNote: 'Total adult fare on the RSRTC portal, with toll and other charges. The portal adds 5% GST on Super Luxury and AC Sleeper seats.',
    helplineNote: 'Control room, toll free, open 24 hours. RSRTC lists it for complaints.', helplineAdvice: (n) => `If nobody answers, the RSRTC control room is ${n}, open 24 hours, though RSRTC lists it for complaints.`,
  },
};
export const corpFor = (stateId) => CORPS[stateId] || null;
