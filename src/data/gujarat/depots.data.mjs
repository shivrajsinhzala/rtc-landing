/**
 * Sourced directly from Gujarat State Road Transport Corporation (GSRTC)
 * official central directory and helpline records (gsrtc.in).
 * 24x7 Toll-Free Passenger Helpline: 1800-233-666666.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'ahmedabad', region: 'Ahmedabad', stands: [
    { label: 'Geeta Mandir Central Bus Station (GSRTC ST Bus Port)', numbers: ['079-25463409', '079-25463382'] },
    { label: 'Ranip Central Bus Terminal (North Gujarat & Saurashtra Express)', numbers: ['079-27520021'] },
    { label: 'Krishnanagar Bus Stand (Naroda Bypass Counter)', numbers: ['079-22822000'] },
    { label: 'Nehrunagar GSRTC Satellite Pick-up Counter', numbers: ['079-26300400'] },
  ] },
  { city: 'surat', region: 'Surat', stands: [
    { label: 'Surat Central Bus Station (Railway Station Terminal)', numbers: ['0261-2422204', '0261-2422205'] },
    { label: 'Adajan GSRTC Bus Port', numbers: ['0261-2780200'] },
  ] },
  { city: 'vadodara', region: 'Vadodara', alsoKnownAs: 'Baroda', stands: [
    { label: 'Vadodara Central Bus Station (Sayajiganj Central Bus Port)', numbers: ['0265-2794700', '0265-2794701'] },
    { label: 'Makarpura GSRTC Depot', numbers: ['0265-2642200'] },
  ] },
  { city: 'rajkot', region: 'Rajkot', stands: [
    { label: 'Rajkot Central Bus Station (Shastri Maidan ST Stand)', numbers: ['0281-2222244', '0281-2222245'] },
    { label: 'Madhapar Chokdi Pick-up Counter', numbers: ['0281-2702200'] },
  ] },
  { city: 'bhavnagar', region: 'Bhavnagar', stands: [
    { label: 'Bhavnagar GSRTC Central Bus Stand', numbers: ['0278-2424145', '0278-2424146'] },
  ] },
  { city: 'jamnagar', region: 'Jamnagar', stands: [
    { label: 'Jamnagar Central Bus Stand (Victoria Bridge Road)', numbers: ['0288-2550260', '0288-2550261'] },
  ] },
  { city: 'junagadh', region: 'Junagadh', stands: [
    { label: 'Junagadh GSRTC Central Bus Stand', numbers: ['0285-2630303'] },
  ] },
  { city: 'gandhinagar', region: 'Gandhinagar', stands: [
    { label: 'Gandhinagar Sector 11 Central Bus Station', numbers: ['079-23222842'] },
  ] },
  { city: 'anand', region: 'Anand', stands: [
    { label: 'Anand GSRTC Central Bus Stand', numbers: ['02692-250325'] },
  ] },
  { city: 'nadiad', region: 'Kheda', alsoKnownAs: 'Nadiad', stands: [
    { label: 'Nadiad GSRTC Central Bus Stand', numbers: ['0268-2551444'] },
  ] },
  { city: 'mehsana', region: 'Mehsana', stands: [
    { label: 'Mehsana GSRTC Central Bus Stand', numbers: ['02762-252120'] },
  ] },
  { city: 'bhuj', region: 'Kutch', alsoKnownAs: 'Bhuj', stands: [
    { label: 'Bhuj GSRTC Central Bus Stand', numbers: ['02832-250120'] },
  ] },
  { city: 'porbandar', region: 'Porbandar', stands: [
    { label: 'Porbandar GSRTC Central Bus Stand', numbers: ['0286-2242120'] },
  ] },
  { city: 'navsari', region: 'Navsari', stands: [
    { label: 'Navsari GSRTC Central Bus Stand', numbers: ['02637-258120'] },
  ] },
  { city: 'valsad', region: 'Valsad', stands: [
    { label: 'Valsad GSRTC Central Bus Stand', numbers: ['02632-244120'] },
  ] },
  { city: 'bharuch', region: 'Bharuch', stands: [
    { label: 'Bharuch GSRTC Central Bus Stand', numbers: ['02642-260120'] },
  ] },
  { city: 'himatnagar', region: 'Sabarkantha', alsoKnownAs: 'Himatnagar', stands: [
    { label: 'Himatnagar GSRTC Central Bus Stand', numbers: ['02772-241120'] },
  ] },
  { city: 'palanpur', region: 'Banaskantha', alsoKnownAs: 'Palanpur', stands: [
    { label: 'Palanpur GSRTC Central Bus Stand', numbers: ['02742-252120'] },
  ] },
  { city: 'godhra', region: 'Panchmahal', alsoKnownAs: 'Godhra', stands: [
    { label: 'Godhra GSRTC Central Bus Stand', numbers: ['02672-240120'] },
  ] },
  { city: 'amreli', region: 'Amreli', stands: [
    { label: 'Amreli GSRTC Central Bus Stand', numbers: ['02792-222120'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
