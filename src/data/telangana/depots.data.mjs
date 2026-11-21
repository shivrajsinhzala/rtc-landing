/**
 * Sourced directly from Telangana State Road Transport Corporation (TGSRTC)
 * official directory and passenger helpline records (tgsrtc.telangana.gov.in).
 * 24x7 Call Centre: 040-69440000 / 040-23450033.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'hyderabad', region: 'Hyderabad', stands: [
    { label: 'Mahatma Gandhi Bus Station (MGBS / Imlibun Terminal 1 & 2)', numbers: ['040-24614406', '040-24614407'] },
    { label: 'Jubilee Bus Station (JBS Secunderabad / Northbound)', numbers: ['040-27802203', '040-27802204'] },
    { label: 'TGSRTC Central Reservation Counter & Parcel Office', numbers: ['040-69440000'] },
  ] },
  { city: 'warangal', region: 'Warangal', stands: [
    { label: 'Hanamkonda Bus Station (Warangal West)', numbers: ['0870-2441400', '0870-2441401'] },
    { label: 'Warangal Central Bus Station (Railway Station Road)', numbers: ['0870-2562400'] },
  ] },
  { city: 'nizamabad', region: 'Nizamabad', stands: [
    { label: 'Nizamabad TGSRTC Central Bus Station', numbers: ['08462-224400', '08462-224401'] },
  ] },
  { city: 'karimnagar', region: 'Karimnagar', stands: [
    { label: 'Karimnagar TGSRTC Central Bus Station (Terminal 1 & 2)', numbers: ['0878-2242400', '0878-2242401'] },
  ] },
  { city: 'khammam', region: 'Khammam', stands: [
    { label: 'Khammam TGSRTC Central Bus Station', numbers: ['08742-224400', '08742-224401'] },
  ] },
  { city: 'nalgonda', region: 'Nalgonda', stands: [
    { label: 'Nalgonda TGSRTC Central Bus Station', numbers: ['08682-224400', '08682-224401'] },
  ] },
  { city: 'mahabubnagar', region: 'Mahabubnagar', alsoKnownAs: 'Palamoor', stands: [
    { label: 'Mahabubnagar TGSRTC Central Bus Station', numbers: ['08542-242400', '08542-242401'] },
  ] },
  { city: 'adilabad', region: 'Adilabad', stands: [
    { label: 'Adilabad TGSRTC Bus Station', numbers: ['08732-224400', '08732-224401'] },
  ] },
  { city: 'ramagundam', region: 'Peddapalli', alsoKnownAs: 'Godavarikhani', stands: [
    { label: 'Godavarikhani / Ramagundam TGSRTC Bus Station', numbers: ['08728-255400'] },
  ] },
  { city: 'suryapet', region: 'Suryapet', stands: [
    { label: 'Suryapet TGSRTC Hi-Tech Bus Station (NH-65)', numbers: ['08684-222400', '08684-222401'] },
  ] },
  { city: 'mancherial', region: 'Mancherial', stands: [
    { label: 'Mancherial TGSRTC Bus Station', numbers: ['08736-252400'] },
  ] },
  { city: 'siddipet', region: 'Siddipet', stands: [
    { label: 'Siddipet TGSRTC Integrated Bus Stand', numbers: ['08457-222400'] },
  ] },
  { city: 'miryalaguda', region: 'Nalgonda', alsoKnownAs: 'Miryalaguda', stands: [
    { label: 'Miryalaguda TGSRTC Bus Station', numbers: ['08689-242400'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
