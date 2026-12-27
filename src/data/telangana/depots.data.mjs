/**
 * Source: https://tgsrtc.telangana.gov.in/contact-us (Bus Stations tab).
 * Read on 27 December 2026. The page shows no date. Only numbers listed there are kept.
 * Call centre: 040-69440000 / 040-23450033 (same page).
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'hyderabad', region: 'Hyderabad', portal: ['Hyderabad'], stands: [
    { label: 'Mahatma Gandhi Bus Station (MGBS / Imlibun Terminal 1 & 2)', numbers: ['9959226257', '9959224911'] },
    { label: 'Jubilee Bus Station (JBS Secunderabad / Northbound)', numbers: ['040-27802203', '9959226246'] },
    { label: 'TGSRTC Call Centre', numbers: ['040-69440000', '040-23450033'] },
  ] },
  { city: 'warangal', region: 'Warangal', portal: ['Warangal'], stands: [
    { label: 'Hanamkonda Bus Station (Warangal West)', numbers: ['7382926136'] },
    { label: 'Warangal-1 Bus Station', numbers: ['9959226056'] },
    { label: 'Warangal-2 Bus Station', numbers: ['9959226057'] },
  ] },
  { city: 'nizamabad', region: 'Nizamabad', portal: ['Nizamabad'], stands: [
    { label: 'Nizamabad TGSRTC Central Bus Station', numbers: ['9959226022'] },
  ] },
  { city: 'karimnagar', region: 'Karimnagar', portal: ['Karimnagar'], stands: [
    { label: 'Karimnagar TGSRTC Central Bus Station (Terminal 1 & 2)', numbers: ['9959225931'] },
  ] },
  { city: 'khammam', region: 'Khammam', portal: ['Khammam'], stands: [
    { label: 'Khammam Old Bus Station', numbers: ['9959225979'] },
  ] },
  { city: 'nalgonda', region: 'Nalgonda', portal: ['Nalgonda'], stands: [
    { label: 'Nalgonda TGSRTC Central Bus Station', numbers: ['9490053652'] },
  ] },
  { city: 'mahabubnagar', region: 'Mahabubnagar', portal: ['Mahabubnagar'], alsoKnownAs: 'Palamoor', stands: [
    { label: 'Mahabubnagar TGSRTC Central Bus Station', numbers: ['9959226295'] },
  ] },
  { city: 'adilabad', region: 'Adilabad', portal: ['Adilabad'], stands: [
    { label: 'Adilabad TGSRTC Bus Station', numbers: ['8331033707'] },
  ] },
  { city: 'ramagundam', region: 'Peddapalli', portal: ['Ramagundam'], alsoKnownAs: 'Godavarikhani', stands: [
    { label: 'Godavarikhani / Ramagundam TGSRTC Bus Station', numbers: ['9441335701'] },
  ] },
  { city: 'suryapet', region: 'Suryapet', portal: ['Suryapet'], stands: [
    { label: 'Suryapet TGSRTC Hi-Tech Bus Station (NH-65)', numbers: ['7382943819'] },
  ] },
  { city: 'mancherial', region: 'Mancherial', portal: ['Mancherial'], stands: [
    { label: 'Mancherial TGSRTC Bus Station', numbers: ['8331033700'] },
  ] },
  { city: 'siddipet', region: 'Siddipet', portal: ['Siddipet'], stands: [
    { label: 'Siddipet TGSRTC Integrated Bus Stand', numbers: ['9491510310'] },
  ] },
  { city: 'miryalaguda', region: 'Nalgonda', portal: ['Miryalaguda'], alsoKnownAs: 'Miryalaguda', stands: [
    { label: 'Miryalaguda TGSRTC Bus Station', numbers: ['9063159818'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
