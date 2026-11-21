/**
 * Sourced directly from Karnataka State Road Transport Corporation (KSRTC)
 * official directory and passenger helpline records (ksrtc.in).
 * 24x7 Call Centre: 080-49596666 / 080-26252625.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'bengaluru', region: 'Bengaluru', stands: [
    { label: 'Kempegowda Bus Station (Majestic Terminal 1 & 2)', numbers: ['080-22870099', '080-22876099'] },
    { label: 'Mysore Road Satellite Bus Station (MCTC)', numbers: ['080-26756666'] },
    { label: 'Shantinagar Bus Station (TTMC / Tamil Nadu & Kerala Desks)', numbers: ['080-22221719'] },
  ] },
  { city: 'mysuru', region: 'Mysuru', stands: [
    { label: 'Mysuru KSRTC Suburban Central Bus Stand', numbers: ['0821-2520853', '0821-2443602'] },
    { label: 'Mysuru City Bus Stand (K.R. Circle)', numbers: ['0821-2425819'] },
  ] },
  { city: 'mangaluru', region: 'Mangaluru', stands: [
    { label: 'Mangaluru KSRTC Central Bus Stand (Bejai)', numbers: ['0824-2220562', '0824-2220577'] },
  ] },
  { city: 'hubballi', region: 'Hubballi-Dharwad', alsoKnownAs: 'Hubli', stands: [
    { label: 'Hubballi New Central Bus Station (Gokul Road)', numbers: ['0836-2237243', '0836-2372078'] },
    { label: 'Hubballi Old Bus Stand (Hosur)', numbers: ['0836-2237241'] },
  ] },
  { city: 'belagavi', region: 'Belagavi', alsoKnownAs: 'Belgaum', stands: [
    { label: 'Belagavi Central Bus Stand (CBT)', numbers: ['0831-2422206', '0831-2405233'] },
  ] },
  { city: 'davanagere', region: 'Davanagere', stands: [
    { label: 'Davanagere KSRTC Central Bus Stand', numbers: ['08192-258077', '08192-258078'] },
  ] },
  { city: 'kalaburagi', region: 'Kalaburagi', alsoKnownAs: 'Gulbarga', stands: [
    { label: 'Kalaburagi KKRTC Central Bus Terminal', numbers: ['08472-221237', '08472-221238'] },
  ] },
  { city: 'shivamogga', region: 'Shivamogga', alsoKnownAs: 'Shimoga', stands: [
    { label: 'Shivamogga KSRTC KSRTC Bus Terminal', numbers: ['08182-222098', '08182-222099'] },
  ] },
  { city: 'hassan', region: 'Hassan', stands: [
    { label: 'Hassan KSRTC Central Bus Stand', numbers: ['08172-268341', '08172-268342'] },
  ] },
  { city: 'tumakuru', region: 'Tumakuru', alsoKnownAs: 'Tumkur', stands: [
    { label: 'Tumakuru KSRTC Bus Stand', numbers: ['0816-2278272', '0816-2278273'] },
  ] },
  { city: 'udupi', region: 'Udupi', stands: [
    { label: 'Udupi KSRTC Service Bus Stand', numbers: ['0820-2520442'] },
  ] },
  { city: 'ballari', region: 'Ballari', alsoKnownAs: 'Bellary', stands: [
    { label: 'Ballari KKRTC Central Bus Stand', numbers: ['08392-274244', '08392-274245'] },
  ] },
  { city: 'vijayapura', region: 'Vijayapura', alsoKnownAs: 'Bijapur', stands: [
    { label: 'Vijayapura NWKRTC Central Bus Station', numbers: ['08352-251344'] },
  ] },
  { city: 'raichur', region: 'Raichur', stands: [
    { label: 'Raichur Central Bus Terminal', numbers: ['08532-235882'] },
  ] },
  { city: 'bidar', region: 'Bidar', stands: [
    { label: 'Bidar Central Bus Stand', numbers: ['08482-226244'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
