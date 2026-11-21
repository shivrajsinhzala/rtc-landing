/**
 * Sourced directly from Madhya Pradesh State Transport & District Administration records.
 * Regional intercity transport enquiry directory.
 * Central MP transport helpline: 0755-2460144.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'indore', region: 'Indore', stands: [
    { label: 'Sarwate Central Bus Stand', numbers: ['0731-2465688', '0731-2461945'] },
    { label: 'AICTSL ISBT Terminal (Vijay Nagar)', numbers: ['0731-2499888'] },
    { label: 'Gangwal Bus Stand (Dhar / Western MP)', numbers: ['0731-2380121'] },
  ] },
  { city: 'bhopal', region: 'Bhopal', stands: [
    { label: 'Kushabhau Thakre ISBT (Hoshangabad Road)', numbers: ['0755-2460144'] },
    { label: 'Nadra Bus Stand (Old City / Railway Station)', numbers: ['0755-2740289'] },
    { label: 'Halalpura Intercity Bus Stand (Indore Highway)', numbers: ['0755-2735777'] },
  ] },
  { city: 'jabalpur', region: 'Jabalpur', stands: [
    { label: 'Jabalpur ISBT Central Bus Terminal (Karmeta)', numbers: ['0761-2640101', '0761-2640102'] },
  ] },
  { city: 'gwalior', region: 'Gwalior', stands: [
    { label: 'Gwalior Inter-State Bus Terminal (ISBT)', numbers: ['0751-2340155', '0751-2340156'] },
  ] },
  { city: 'ujjain', region: 'Ujjain', stands: [
    { label: 'Dewas Gate Central Bus Stand', numbers: ['0734-2551066'] },
    { label: 'Nanakheda Bus Stand (Indore Road)', numbers: ['0734-2511222'] },
  ] },
  { city: 'sagar', region: 'Sagar', stands: [
    { label: 'Sagar Central Bus Stand', numbers: ['07582-222411'] },
  ] },
  { city: 'ratlam', region: 'Ratlam', stands: [
    { label: 'Ratlam New Bus Stand', numbers: ['07412-234200'] },
  ] },
  { city: 'rewa', region: 'Rewa', stands: [
    { label: 'Rewa New Intercity Bus Stand', numbers: ['07662-252100'] },
  ] },
  { city: 'satna', region: 'Satna', stands: [
    { label: 'Satna Central Bus Stand', numbers: ['07672-222340'] },
  ] },
  { city: 'dewas', region: 'Dewas', stands: [
    { label: 'Dewas Bus Station', numbers: ['07272-224400'] },
  ] },
  { city: 'katni', region: 'Katni', stands: [
    { label: 'Katni Intercity Bus Stand', numbers: ['07622-220100'] },
  ] },
  { city: 'chhindwara', region: 'Chhindwara', stands: [
    { label: 'Chhindwara Central Bus Stand', numbers: ['07162-242300'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
