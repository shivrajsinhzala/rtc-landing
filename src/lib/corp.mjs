/** Which portal snapshot and which words a state's route and stand pages use. */
import { UPSRTC } from './portal.mjs';
import { RSRTC } from './rsrtc.mjs';
import { TGSRTC } from './tgsrtc.mjs';

const TE = {
  Hyderabad: 'హైదరాబాద్', Warangal: 'వరంగల్', Nizamabad: 'నిజామాబాద్', Karimnagar: 'కరీంనగర్', Khammam: 'ఖమ్మం', Nalgonda: 'నల్గొండ',
  Mahabubnagar: 'మహబూబ్‌నగర్', Adilabad: 'ఆదిలాబాద్', Ramagundam: 'రామగుండం', Suryapet: 'సూర్యాపేట', Mancherial: 'మంచిర్యాల', Siddipet: 'సిద్దిపేట',
  Miryalaguda: 'మిర్యాలగూడ', Vijayawada: 'విజయవాడ', Bengaluru: 'బెంగళూరు', Tirupati: 'తిరుపతి', Visakhapatnam: 'విశాఖపట్నం', Srisailam: 'శ్రీశైలం',
  Guntur: 'గుంటూరు', Kurnool: 'కర్నూలు', Shirdi: 'షిర్డీ',
};
const te = (c) => TE[c] || c;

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
  'telangana': {
    portal: TGSRTC, corp: 'TGSRTC', roadways: 'TGSRTC', short: 'Telangana', fareQuestion: 'TGSRTC',
    bookingSite: 'tgsrtcbus.in', bookingUrl: 'https://www.tgsrtcbus.in',
    directoryUrl: 'https://tgsrtc.telangana.gov.in/contact-us', directoryName: 'TGSRTC contact page',
    guides: { booking: 'tgsrtc-online-ticket-booking', fare: 'tgsrtc-bus-fare', timetable: 'tgsrtc-bus-timetable', helpline: 'tgsrtc-helpline-number' },
    seat: 'non-AC', seatShort: 'non-AC', nonAcHeading: 'Non-AC', nonAcColumn: 'Non-AC', fareWord: 'fare',
    fareNote: 'Fare per seat as shown in the TGSRTC search results. The booking terms also list a service charge and small passenger fees on online tickets, so check the total before you pay.',
    boardNote: 'One bus can stop at several of these stands, so the counts overlap.',
    extraSource: 'The departure time is the one shown in the search results. The bus can reach some stands earlier or later than that, so check the stand table and your ticket.', countWord: 'to book online',
    helplineNote: 'TGSRTC call centre', helplineAdvice: (n) => `If nobody answers, call the TGSRTC call centre on ${n}.`,
    localLang: 'te', localRoute: (a, b) => `${te(a)} నుండి ${te(b)} బస్సు సమయాలు, ఛార్జీలు`, localStand: (c) => `${te(c)} బస్ స్టేషన్ ఫోన్ నంబర్`, localStandName: (c) => `${te(c)} బస్ స్టేషన్`,
  },
};
export const corpFor = (stateId) => CORPS[stateId] || null;
