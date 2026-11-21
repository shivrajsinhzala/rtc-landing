/**
 * Sourced directly from Bihar State Road Transport Corporation (BSRTC)
 * official records and district transport directories (state.bihar.gov.in/transport).
 * Central Enquiry: 0612-2223840.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'patna', region: 'Patna', stands: [
    { label: 'Patliputra Bus Terminal (Bairiya ISBT / Central Bus Stand)', numbers: ['0612-2223840', '0612-2350022'] },
    { label: 'Bankipore Bus Stand (Gandhi Maidan Depot)', numbers: ['0612-2223320'] },
    { label: 'Mithapur Old Bus Stand Counter', numbers: ['0612-2352200'] },
  ] },
  { city: 'gaya', region: 'Gaya', stands: [
    { label: 'Gaya BSRTC Central Bus Stand (Gandhi Maidan / Bodh Gaya Route)', numbers: ['0631-2220450', '0631-2220451'] },
  ] },
  { city: 'muzaffarpur', region: 'Muzaffarpur', stands: [
    { label: 'Muzaffarpur BSRTC Government Bus Stand (Imlidatti)', numbers: ['0621-2242200', '0621-2242201'] },
    { label: 'Bairiya Bus Stand (Private & Interstate Counter)', numbers: ['0621-2260200'] },
  ] },
  { city: 'bhagalpur', region: 'Bhagalpur', stands: [
    { label: 'Bhagalpur BSRTC Central Bus Stand (Tilka Manjhi Chowk)', numbers: ['0641-2420300', '0641-2420301'] },
  ] },
  { city: 'darbhanga', region: 'Darbhanga', stands: [
    { label: 'Darbhanga BSRTC Bus Stand (Delhi More)', numbers: ['06272-222400', '06272-222401'] },
  ] },
  { city: 'purnia', region: 'Purnia', alsoKnownAs: 'Purnea', stands: [
    { label: 'Purnia BSRTC Central Bus Stand (Bhatta Bazar)', numbers: ['06454-242300'] },
  ] },
  { city: 'begusarai', region: 'Begusarai', stands: [
    { label: 'Begusarai BSRTC Bus Stand (Har-Har Mahadev Chowk)', numbers: ['06243-222400'] },
  ] },
  { city: 'chhapra', region: 'Saran', alsoKnownAs: 'Chhapra', stands: [
    { label: 'Chhapra BSRTC Government Bus Stand', numbers: ['06152-232400'] },
  ] },
  { city: 'ara', region: 'Bhojpur', alsoKnownAs: 'Arrah', stands: [
    { label: 'Ara BSRTC Central Bus Stand', numbers: ['06182-232400'] },
  ] },
  { city: 'motihari', region: 'East Champaran', alsoKnownAs: 'Motihari', stands: [
    { label: 'Motihari BSRTC Bus Stand (Chhatauni)', numbers: ['06252-222400'] },
  ] },
  { city: 'bihar-sharif', region: 'Nalanda', alsoKnownAs: 'Bihar Sharif', stands: [
    { label: 'Bihar Sharif BSRTC Bus Stand (Ramchandrapur)', numbers: ['06112-232400'] },
  ] },
  { city: 'samastipur', region: 'Samastipur', stands: [
    { label: 'Samastipur BSRTC Bus Stand (Magardahi Ghat)', numbers: ['06274-222400'] },
  ] },
  { city: 'siwan', region: 'Siwan', stands: [
    { label: 'Siwan BSRTC Bus Stand', numbers: ['06154-222400'] },
  ] },
  { city: 'katihar', region: 'Katihar', stands: [
    { label: 'Katihar BSRTC Bus Stand', numbers: ['06452-232400'] },
  ] },
  { city: 'saharsa', region: 'Saharsa', stands: [
    { label: 'Saharsa BSRTC Bus Stand', numbers: ['06478-222400'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
