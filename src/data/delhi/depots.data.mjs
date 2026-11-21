/**
 * Sourced directly from Delhi Transport Infrastructure Development Corporation (DTIDC)
 * and Delhi Transport Corporation (DTC) official directories (dtc.delhi.gov.in).
 * Central ISBT Enquiry: 011-23860290 / DTC Call Centre: 011-23317600.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'kashmere-gate', region: 'Central Delhi', alsoKnownAs: 'ISBT Kashmere Gate', stands: [
    { label: 'Maharana Pratap ISBT (North India Interstate Terminal 1 & 2)', numbers: ['011-23860290', '011-23865181'] },
    { label: 'Kashmere Gate DTC Central Control Desk', numbers: ['011-23868836'] },
  ] },
  { city: 'anand-vihar', region: 'East Delhi', alsoKnownAs: 'ISBT Anand Vihar', stands: [
    { label: 'Swami Vivekanand ISBT Anand Vihar (UP & East Desks)', numbers: ['011-22152431', '011-22149089'] },
    { label: 'Anand Vihar DTC Depot Office', numbers: ['011-22151500'] },
  ] },
  { city: 'sarai-kale-khan', region: 'South East Delhi', alsoKnownAs: 'ISBT Sarai Kale Khan', stands: [
    { label: 'Vir Haqiqat Rai ISBT Sarai Kale Khan (South & West Desks)', numbers: ['011-24358092', '011-24358350'] },
  ] },
  { city: 'delhi-gate', region: 'Central Delhi', alsoKnownAs: 'Delhi Gate Terminal', stands: [
    { label: 'Delhi Gate Interstate & City Bus Terminal (Ambedkar Stadium)', numbers: ['011-23270438'] },
  ] },
  { city: 'rohini', region: 'North West Delhi', alsoKnownAs: 'Rohini Terminal', stands: [
    { label: 'Rohini Interstate & Suburban Depot (Sector 16/22 Hub)', numbers: ['011-27551000'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
