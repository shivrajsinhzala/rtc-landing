/**
 * RSRTC bus stand pages.
 *
 * Phone numbers come only from RSRTC's own lists, both stamped 24 December 2026 and read on
 * 26 December 2026:
 *   https://transport.rajasthan.gov.in/content/transportportal/en/RSRTC/directory/Depot-Enquiry.html
 *   https://transport.rajasthan.gov.in/content/transportportal/en/RSRTC/directory/general-enquiry.html
 * Where a town has an enquiry number that one is used, not the chief manager's office. An older
 * RSRTC page (facilities.html) gives other platform numbers for Sindhi Camp; it is not used.
 *
 * `portal` is the city's key in portal.data.mjs, which fills the bus tables. `nearby` lists other
 * official enquiry numbers: [town, number, page on this site if there is one].
 * Nothing here is invented: no addresses, hours or facilities. A wrong number is worse than no page.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');
const page = (c) => `/rajasthan/${c}-bus-station-contact-number`;

// Every town below is [name, official enquiry number, page slug if we have one]
const T = {
  jaipur: ['Jaipur Sindhi Camp', '0141-2207902', 'jaipur'], ajmer: ['Ajmer', '0145-2429398', 'ajmer'], alwar: ['Alwar', '0144-2334984', 'alwar'],
  bharatpur: ['Bharatpur', '8306399989', 'bharatpur'], bhilwara: ['Bhilwara', '01482-220111', 'bhilwara'], bikaner: ['Bikaner', '0151-2523800', 'bikaner'],
  chittorgarh: ['Chittorgarh', '01472-241177', 'chittorgarh'], ganganagar: ['Sri Ganganagar', '0154-2472220', 'sri-ganganagar'], jaisalmer: ['Jaisalmer', '02992-251541', 'jaisalmer'],
  jodhpur: ['Jodhpur', '0291-2544686', 'jodhpur'], kota: ['Kota', '0744-2451020', 'kota'], pali: ['Pali', '02932-357296', 'pali'], sikar: ['Sikar', '01572-270339', 'sikar'],
  udaipur: ['Udaipur', '0294-2484191', 'udaipur'], mountAbu: ['Mount Abu', '02974-235434', 'mount-abu'],
  abuRoad: ['Abu Road', '02974-222323'], anoopgarh: ['Anoopgarh', '01498-252173'], balotra: ['Balotra', '02988-221241'], banswara: ['Banswara', '02962-242825'], baran: ['Baran', '07453-230220'],
  barmer: ['Barmer', '02982-220199'], beawar: ['Beawar', '01462-257560'], bundi: ['Bundi', '0747-2445422'], churu: ['Churu', '01562-250904'], dausa: ['Dausa', '01427-223764'],
  dholpur: ['Dholpur', '05642-240859'], didwana: ['Didwana', '01580-220018'], dungarpur: ['Dungarpur', '02964-232260'], falna: ['Falna', '02938-236124'], hanumangarh: ['Hanumangarh', '01552-269075'],
  hindaun: ['Hindaun City', '07469-232171'], jalore: ['Jalore', '02973-222589'], jhalawar: ['Jhalawar', '07432-232386'], jhunjhunu: ['Jhunjhunu', '01592-232664'], karauli: ['Karauli', '07464-221041'],
  kekri: ['Kekri', '01467-220909'], khetri: ['Khetri', '01593-234450'], kotputli: ['Kotputli', '01421-222069'], nagaur: ['Nagaur', '01582-240863'], nathdwara: ['Nathdwara', '02953-234266'],
  phalodi: ['Phalodi', '02925-223562'], pilani: ['Pilani', '01596-242263'], pushkar: ['Pushkar', '0145-2772008'], rajsamand: ['Rajsamand', '02952-222411'], sardarshahar: ['Sardarshahar', '01564-220119'],
  shahpura: ['Shahpura', '01422-222065'], sirohi: ['Sirohi', '02972-222511'], sriMadhopur: ['Sri Madhopur', '01575-252006'], tijara: ['Tijara', '01469-262045'], tonk: ['Tonk', '01432-247497'],
};
const near = (...keys) => keys.map((k) => { if (!T[k]) throw new Error(`No number for ${k}`); const [name, n, slug] = T[k]; return slug ? [name, n, page(slug)] : [name, n]; });

export const DEPOTS = [
  { city: 'jaipur', region: 'Jaipur', portal: ['Jaipur'], nearby: near('dausa', 'tonk', 'kotputli', 'shahpura', 'sriMadhopur', 'sikar', 'alwar', 'ajmer'), stands: [
    { label: 'Sindhi Camp Central Bus Stand', numbers: ['0141-2207902'], note: 'Main enquiry' },
    { label: 'Sindhi Camp: Delhi, Alwar, Kota', numbers: ['0141-2207906'], note: 'Platform 3. Also Baran, Indore, Malpura and Kekri' },
    { label: 'Sindhi Camp: Ajmer, Jodhpur, Volvo', numbers: ['0141-2207907'], note: 'Platform 1. Also Pali, Chittorgarh, Ahmedabad and AC buses' },
    { label: 'Sindhi Camp: Bikaner, Sikar, Nagaur', numbers: ['0141-2207914'], note: 'Platform 4. Also Churu, Hisar, Hanumangarh, Ganganagar and Khetri' },
    { label: 'Sindhi Camp: Agra, Bharatpur', numbers: ['0141-2207912'], note: 'Platform 5. Also Hindaun and Dholpur' },
    { label: 'Sindhi Camp: deluxe reservation', numbers: ['0141-2205790'] },
    { label: 'Narayan Singh Circle Stand', numbers: ['0141-2574904'] },
  ] },
  { city: 'jodhpur', region: 'Jodhpur', portal: ['Jodhpur'], nearby: near('pali', 'nagaur', 'phalodi', 'balotra', 'barmer', 'jaisalmer', 'jalore'), stands: [
    { label: 'Jodhpur Central Bus Stand (Paota)', numbers: ['0291-2544686', '0291-2544989', '0291-2553582'] },
    { label: 'Jodhpur Volvo desk', numbers: ['0291-2550898'] },
  ] },
  { city: 'udaipur', region: 'Udaipur', portal: ['Udaipur'], nearby: near('nathdwara', 'rajsamand', 'chittorgarh', 'dungarpur', 'banswara', 'mountAbu'), stands: [
    { label: 'Udaipole Central Bus Station', numbers: ['0294-2484191'] },
  ] },
  { city: 'ajmer', region: 'Ajmer', portal: ['Ajmer'], nearby: near('pushkar', 'beawar', 'kekri', 'nagaur', 'bhilwara', 'jaipur'), stands: [
    { label: 'Ajmer Central Bus Stand', numbers: ['0145-2429398'] },
    { label: 'Pushkar Bus Stand', numbers: ['0145-2772008'] },
  ] },
  { city: 'kota', region: 'Kota', portal: ['Kota'], nearby: near('bundi', 'baran', 'jhalawar', 'tonk', 'chittorgarh'), stands: [
    { label: 'Kota Naya Nohra Bus Terminal', numbers: ['0744-2451020'], note: 'RSRTC lists one enquiry number for Kota' },
  ] },
  { city: 'bikaner', region: 'Bikaner', portal: ['Bikaner'], nearby: near('nagaur', 'ganganagar', 'hanumangarh', 'sardarshahar', 'churu', 'phalodi'), stands: [
    { label: 'Bikaner Central Bus Stand (KEM Road)', numbers: ['0151-2523800'] },
  ] },
  { city: 'alwar', region: 'Alwar', portal: ['Alwar'], nearby: near('tijara', 'dausa', 'bharatpur', 'kotputli', 'jaipur'), stands: [
    { label: 'Alwar Central Bus Stand', numbers: ['0144-2334984'] },
    { label: 'Matsya Nagar Depot, Alwar', numbers: ['0144-2338285'] },
  ] },
  { city: 'bharatpur', region: 'Bharatpur', portal: ['Bharatpur'], nearby: near('dholpur', 'hindaun', 'karauli', 'alwar', 'dausa'), stands: [
    { label: 'Bharatpur Central Bus Stand', numbers: ['8306399989', '05644-260330'] },
  ] },
  { city: 'bhilwara', region: 'Bhilwara', portal: ['Bhilwara'], nearby: near('chittorgarh', 'ajmer', 'rajsamand', 'kekri', 'udaipur'), stands: [
    { label: 'Bhilwara Central Bus Stand', numbers: ['01482-220111'] },
  ] },
  { city: 'sikar', region: 'Sikar', portal: ['Sikar'], nearby: near('jhunjhunu', 'churu', 'sriMadhopur', 'khetri', 'pilani', 'didwana', 'jaipur'), stands: [
    { label: 'Sikar Central Bus Stand', numbers: ['01572-270339'] },
  ] },
  { city: 'chittorgarh', region: 'Chittorgarh', portal: ['Chittorgarh'], nearby: near('bhilwara', 'udaipur', 'nathdwara', 'banswara', 'kota'), stands: [
    { label: 'Chittorgarh Central Bus Stand', numbers: ['01472-241177'] },
  ] },
  { city: 'pali', region: 'Pali', portal: ['Pali'], nearby: near('jodhpur', 'falna', 'sirohi', 'jalore', 'beawar'), stands: [
    { label: 'Pali Central Bus Stand', numbers: ['02932-357296'] },
  ] },
  { city: 'sri-ganganagar', region: 'Sri Ganganagar', alsoKnownAs: 'Sri Ganganagar', portal: ['Sri Ganganagar'], nearby: near('hanumangarh', 'anoopgarh', 'bikaner', 'sardarshahar'), stands: [
    { label: 'Sri Ganganagar Central Bus Stand', numbers: ['0154-2472220'] },
  ] },
  { city: 'mount-abu', region: 'Mount Abu', alsoKnownAs: 'Mount Abu', portal: ['Mount Abu', 'Abu Road'], nearby: near('sirohi', 'falna', 'jalore', 'udaipur', 'pali'), stands: [
    { label: 'Mount Abu Bus Station', numbers: ['02974-235434'], note: 'Listed by RSRTC as Abu Parbat' },
    { label: 'Abu Road Bus Stand', numbers: ['02974-222323'] },
  ] },
  { city: 'jaisalmer', region: 'Jaisalmer', portal: ['Jaisalmer'], nearby: near('barmer', 'phalodi', 'balotra', 'jodhpur', 'bikaner'), stands: [
    { label: 'Jaisalmer Central Bus Stand', numbers: ['02992-251541'] },
  ] },
];

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
