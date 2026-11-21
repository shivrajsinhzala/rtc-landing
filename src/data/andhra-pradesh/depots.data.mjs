/**
 * Sourced directly from Andhra Pradesh State Road Transport Corporation (APSRTC)
 * official directory and passenger helpline records (apsrtconline.in).
 * 24x7 Call Centre: 0866-2570005 / 149.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'vijayawada', region: 'Vijayawada', stands: [
    { label: 'Pandit Nehru Bus Station (PNBS Terminal 1 & 2)', numbers: ['0866-2523926', '0866-2570005'] },
    { label: 'APSRTC Central Control & Reservation Counter', numbers: ['0866-2574464'] },
  ] },
  { city: 'visakhapatnam', region: 'Visakhapatnam', alsoKnownAs: 'Vizag', stands: [
    { label: 'Dwaraka Bus Station (RTC Complex / South & North Terminal)', numbers: ['0891-2746400', '0891-2558500'] },
    { label: 'Maddilapalem Bus Station', numbers: ['0891-2551400'] },
  ] },
  { city: 'tirupati', region: 'Tirupati', stands: [
    { label: 'Tirupati Central Bus Station (CBS / Sri Hari Complex)', numbers: ['0877-2289900', '0877-2289901'] },
    { label: 'Balaji Link Bus Station (Alipiri Hill Foot)', numbers: ['0877-2289905'] },
  ] },
  { city: 'guntur', region: 'Guntur', stands: [
    { label: 'NTR Bus Station (APSRTC Central Complex)', numbers: ['0863-2224001', '0863-2224002'] },
  ] },
  { city: 'nellore', region: 'Nellore', stands: [
    { label: 'Nellore APSRTC Central Bus Station', numbers: ['0861-2321470', '0861-2321471'] },
  ] },
  { city: 'kurnool', region: 'Kurnool', stands: [
    { label: 'Kurnool APSRTC Central Bus Stand', numbers: ['08518-221566', '08518-221567'] },
  ] },
  { city: 'rajahmundry', region: 'East Godavari', alsoKnownAs: 'Rajahmundry', stands: [
    { label: 'Rajahmundry APSRTC Complex (Kotipalli Bus Stand)', numbers: ['0883-2462615', '0883-2462616'] },
  ] },
  { city: 'kakinada', region: 'Kakinada', stands: [
    { label: 'Kakinada APSRTC Bus Complex', numbers: ['0884-2373305', '0884-2373306'] },
  ] },
  { city: 'anantapur', region: 'Anantapur', alsoKnownAs: 'Anantapuram', stands: [
    { label: 'Anantapur APSRTC Central Bus Station', numbers: ['08554-220202', '08554-220203'] },
  ] },
  { city: 'kadapa', region: 'YSR Kadapa', alsoKnownAs: 'Cuddapah', stands: [
    { label: 'Kadapa APSRTC Central Bus Stand', numbers: ['08562-244588', '08562-244589'] },
  ] },
  { city: 'chittoor', region: 'Chittoor', stands: [
    { label: 'Chittoor APSRTC Central Bus Stand', numbers: ['08572-232400', '08572-232401'] },
  ] },
  { city: 'eluru', region: 'Eluru', stands: [
    { label: 'Eluru APSRTC Bus Complex', numbers: ['08812-230344'] },
  ] },
  { city: 'ongole', region: 'Prakasam', alsoKnownAs: 'Ongole', stands: [
    { label: 'Ongole APSRTC Central Bus Station', numbers: ['08592-233400', '08592-233401'] },
  ] },
  { city: 'vizianagaram', region: 'Vizianagaram', stands: [
    { label: 'Vizianagaram APSRTC Bus Complex', numbers: ['08922-276600'] },
  ] },
  { city: 'srikakulam', region: 'Srikakulam', stands: [
    { label: 'Srikakulam APSRTC Complex', numbers: ['08942-222400', '08942-222401'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
