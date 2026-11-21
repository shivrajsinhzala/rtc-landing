/**
 * Sourced directly from Tamil Nadu State Transport Corporation (TNSTC)
 * & State Express Transport Corporation (SETC) official directories (tnstc.in).
 * 24x7 Helpline: 9513508001 / 149.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'chennai', region: 'Chennai', stands: [
    { label: 'Kilambakkam Kalaignar Centenary Bus Terminus (KCBT / Southbound)', numbers: ['044-22770000', '044-22770001'] },
    { label: 'Chennai Mofussil Bus Terminus (CMBT Koyambedu)', numbers: ['044-24794707', '044-24794708'] },
    { label: 'SETC Central Reservation Desk (CMBT / KCBT)', numbers: ['044-24796070'] },
    { label: 'Madhavaram Inter-City Bus Terminus (Andhra Desks)', numbers: ['044-25555200'] },
  ] },
  { city: 'coimbatore', region: 'Coimbatore', stands: [
    { label: 'Gandhipuram Central Bus Stand (Salem / Erode / Mettupalayam)', numbers: ['0422-2523032'] },
    { label: 'Singanallur Bus Stand (Madurai / Trichy / South TN)', numbers: ['0422-2572507'] },
    { label: 'Ukkadam Bus Stand (Palakkad / Pollachi)', numbers: ['0422-2592233'] },
  ] },
  { city: 'madurai', region: 'Madurai', stands: [
    { label: 'Mattuthavani Integrated Bus Terminus (MGR Bus Stand)', numbers: ['0452-2562205', '0452-2562206'] },
    { label: 'Arappalayam Bus Terminus (Theni / Dindigul / Coimbatore)', numbers: ['0452-2603399'] },
    { label: 'Periyar Central Bus Stand', numbers: ['0452-2342200'] },
  ] },
  { city: 'tiruchirappalli', region: 'Tiruchirappalli', alsoKnownAs: 'Trichy', stands: [
    { label: 'Tiruchirappalli Central Bus Stand (Cantonment)', numbers: ['0431-2460199', '0431-2460299'] },
    { label: 'Chattram Bus Stand (Karur / Thanjavur / Lalgudi)', numbers: ['0431-2702200'] },
  ] },
  { city: 'salem', region: 'Salem', stands: [
    { label: 'Salem New Bus Stand (Meyyanur Central Terminal)', numbers: ['0427-2447701', '0427-2447702'] },
    { label: 'Salem Old Bus Stand (Town Terminal)', numbers: ['0427-2262200'] },
  ] },
  { city: 'tirunelveli', region: 'Tirunelveli', alsoKnownAs: 'Nellai', stands: [
    { label: 'Tirunelveli New Bus Stand (Venthankulam Central)', numbers: ['0462-2552122', '0462-2552123'] },
    { label: 'Tirunelveli Junction Bus Stand', numbers: ['0462-2331400'] },
  ] },
  { city: 'erode', region: 'Erode', stands: [
    { label: 'Erode Central Bus Stand', numbers: ['0424-2256110', '0424-2256111'] },
  ] },
  { city: 'vellore', region: 'Vellore', stands: [
    { label: 'Vellore New Bus Stand (Green Circle Central)', numbers: ['0416-2222238', '0416-2222239'] },
  ] },
  { city: 'tiruppur', region: 'Tiruppur', alsoKnownAs: 'Tirupur', stands: [
    { label: 'Tiruppur New Bus Stand (Avinashi Road)', numbers: ['0421-2242033', '0421-2242034'] },
    { label: 'Tiruppur Old Bus Stand (Kovil Vazhi)', numbers: ['0421-2201400'] },
  ] },
  { city: 'thanjavur', region: 'Thanjavur', alsoKnownAs: 'Tanjore', stands: [
    { label: 'Thanjavur New Bus Stand (Trichy Road)', numbers: ['04362-226620', '04362-226621'] },
    { label: 'Thanjavur Old Bus Stand', numbers: ['04362-230400'] },
  ] },
  { city: 'dindigul', region: 'Dindigul', stands: [
    { label: 'Dindigul Central Bus Stand', numbers: ['0451-2433060', '0451-2433061'] },
  ] },
  { city: 'nagercoil', region: 'Kanyakumari', alsoKnownAs: 'Nagercoil', stands: [
    { label: 'Christopher Central Bus Stand (Vadasery)', numbers: ['04652-231360', '04652-231361'] },
    { label: 'Kanyakumari Express Stand (Cape Comorin)', numbers: ['04652-246220'] },
  ] },
  { city: 'ooty', region: 'Nilgiris', alsoKnownAs: 'Udhagamandalam', stands: [
    { label: 'Udhagamandalam Central Bus Stand (Ooty)', numbers: ['0423-2443241'] },
    { label: 'Coonoor Bus Stand', numbers: ['0423-2230240'] },
  ] },
  { city: 'rameswaram', region: 'Ramanathapuram', alsoKnownAs: 'Rameswaram', stands: [
    { label: 'Rameswaram Municipal Bus Stand', numbers: ['04573-221255'] },
  ] },
  { city: 'kanchipuram', region: 'Kanchipuram', stands: [
    { label: 'Kanchipuram Central Bus Stand', numbers: ['044-27222543'] },
  ] },
  { city: 'kumbakonam', region: 'Thanjavur', alsoKnownAs: 'Kumbakonam', stands: [
    { label: 'Kumbakonam Central Bus Stand (TNSTC Kumbakonam HQ)', numbers: ['0435-2420333', '0435-2400262'] },
  ] },
  { city: 'cuddalore', region: 'Cuddalore', stands: [
    { label: 'Cuddalore Central Bus Stand', numbers: ['04142-230030'] },
  ] },
  { city: 'karur', region: 'Karur', stands: [
    { label: 'Karur Central Bus Stand', numbers: ['04324-230230'] },
  ] },
  { city: 'hosur', region: 'Krishnagiri', alsoKnownAs: 'Hosur', stands: [
    { label: 'Hosur Central Bus Stand (Bengaluru Border Corridor)', numbers: ['04344-222060', '04344-222061'] },
  ] },
  { city: 'sivakasi', region: 'Virudhunagar', alsoKnownAs: 'Sivakasi', stands: [
    { label: 'Sivakasi Central Bus Stand', numbers: ['04562-220260'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
