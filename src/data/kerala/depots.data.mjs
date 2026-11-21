/**
 * Sourced directly from Kerala State Road Transport Corporation (Kerala RTC / KSRTC)
 * official directory and passenger helpline records (online.keralartc.com / keralartc.com).
 * 24x7 Control Room: 0471-2463799 / Helpline: 149.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'thiruvananthapuram', region: 'Thiruvananthapuram', alsoKnownAs: 'Trivandrum', stands: [
    { label: 'Thampanoor Central Bus Station (Terminal 1 & 2)', numbers: ['0471-2323886', '0471-2323887'] },
    { label: 'Kerala RTC Central Control Room (24x7)', numbers: ['0471-2463799'] },
    { label: 'East Fort City Bus Stand (Kizhakke Kotta)', numbers: ['0471-2575495'] },
  ] },
  { city: 'ernakulam', region: 'Ernakulam', alsoKnownAs: 'Kochi', stands: [
    { label: 'Ernakulam Central KSRTC Bus Stand (Karikkamuri)', numbers: ['0484-2372033', '0484-2360531'] },
    { label: 'Vyttila Mobility Hub (Interstate & Suburban Terminus)', numbers: ['0484-2980800'] },
  ] },
  { city: 'kozhikode', region: 'Kozhikode', alsoKnownAs: 'Calicut', stands: [
    { label: 'Kozhikode KSRTC Bus Terminal Complex (Mavoor Road)', numbers: ['0495-2723796', '0495-2723797'] },
  ] },
  { city: 'thrissur', region: 'Thrissur', stands: [
    { label: 'Thrissur KSRTC Central Bus Stand (Near Railway Station)', numbers: ['0487-2421150', '0487-2421151'] },
    { label: 'Thrissur Sakthan Thampuran Bus Stand', numbers: ['0487-2421000'] },
  ] },
  { city: 'kollam', region: 'Kollam', stands: [
    { label: 'Kollam KSRTC Bus Station (Asramam Link Road)', numbers: ['0474-2752008'] },
  ] },
  { city: 'alappuzha', region: 'Alappuzha', alsoKnownAs: 'Alleppey', stands: [
    { label: 'Alappuzha KSRTC Bus Station (Boat Jetty Road)', numbers: ['0477-2252501'] },
  ] },
  { city: 'kottayam', region: 'Kottayam', stands: [
    { label: 'Kottayam KSRTC Central Bus Station (TB Road)', numbers: ['0481-2562908'] },
  ] },
  { city: 'palakkad', region: 'Palakkad', stands: [
    { label: 'Palakkad KSRTC Bus Station (Shastri Nagar)', numbers: ['0491-2520098'] },
  ] },
  { city: 'kannur', region: 'Kannur', stands: [
    { label: 'Kannur KSRTC Bus Station (Caltex Junction)', numbers: ['0497-2707777'] },
  ] },
  { city: 'malappuram', region: 'Malappuram', stands: [
    { label: 'Malappuram KSRTC Bus Station (Up Hill)', numbers: ['0483-2734950'] },
  ] },
  { city: 'kasaragod', region: 'Kasaragod', stands: [
    { label: 'Kasaragod KSRTC Bus Station (Near Railway Station)', numbers: ['04994-225677'] },
  ] },
  { city: 'pathanamthitta', region: 'Pathanamthitta', stands: [
    { label: 'Pathanamthitta KSRTC Bus Station (Sabarimala Transit Hub)', numbers: ['0468-2222366'] },
  ] },
  { city: 'sulthan-bathery', region: 'Wayanad', alsoKnownAs: 'Wayanad', stands: [
    { label: 'Sulthan Bathery KSRTC Bus Station (Interstate Hub)', numbers: ['04936-220217'] },
  ] },
  { city: 'munnar', region: 'Idukki', alsoKnownAs: 'Munnar', stands: [
    { label: 'Munnar KSRTC Bus Station (Old Munnar)', numbers: ['04865-230201'] },
  ] },
  { city: 'guruvayur', region: 'Thrissur', alsoKnownAs: 'Guruvayoor', stands: [
    { label: 'Guruvayur KSRTC Bus Station (Temple Complex)', numbers: ['0487-2556450'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
