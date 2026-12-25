/**
 * UPSRTC bus stand pages: 20 region cities plus 16 stands and towns people search for by name.
 *
 * Phone numbers come only from the corporation's own directory:
 *   https://upsrtc.up.gov.in/en/page/helpline-directory   (page updated 18 Nov 2026)
 *   checked again 26 Dec 2026.
 * Landlines the directory prints without a leading zero (Raebareli, Sultanpur, Banda) are
 * written here as STD code and number so that they dial from a mobile. Orai's second number has
 * 11 digits in the directory and cannot be dialled, so it is left out. Numbers the directory
 * ties to one named employee are not added.
 *
 * `portal` is the station name on UPSRTC's booking portal; `boards` limits a page to one stand
 * of a city. The bus tables on each page come from portal.data.mjs through these keys.
 * `hours` appears only where the directory itself prints desk hours.
 *
 * Nothing here is invented: no addresses, platform numbers or facilities. A wrong number is
 * worse than no page.
 */

const tel = (n) => n.replace(/[^0-9]/g, '');

export const DEPOTS = [
  { city: 'agra', region: 'Agra', portal: ['AGRA'], stands: [
    { label: 'Agra ISBT', numbers: ['9412803927'], note: 'Listed by UPSRTC as Agra Fort (I.B.S.T.)' },
    { label: 'Idgah Bus Station', numbers: ['9456981069'] },
    { label: 'Bijli Ghar (Agra Fort) Bus Station', numbers: ['9411466318'] },
    { label: 'Foundry Nagar Satellite Bus Station', numbers: ['8923004590'] },
  ] },
  { city: 'ghaziabad', region: 'Ghaziabad', portal: ['GHAZIABAD', 'DELHI'], stands: [
    { label: 'Kaushambi Bus Station', numbers: ['0120-2988721', '9711120699'] },
    { label: 'Ghaziabad Old Bus Station', numbers: ['9711972860', '9758769891'], hours: 'First number 6 AM to 2 PM, second 2 PM to 10 PM' },
    { label: 'Anand Vihar Bus Station (Delhi)', numbers: ['7290042649'] },
    { label: 'Kashmiri Gate Bus Station (Delhi)', numbers: ['011-23868709'] },
    { label: 'Sarai Kale Khan Bus Station (Delhi)', numbers: ['7290929464'] },
  ] },
  { city: 'meerut', region: 'Meerut', portal: ['MEERUT'], stands: [
    { label: 'Meerut Bus Station', numbers: ['9412703103', '0121-2420117'] },
    { label: 'Sohrab Gate Bus Station', numbers: ['7895061806'] },
  ] },
  { city: 'saharanpur', region: 'Saharanpur', portal: ['SAHARANPUR'], stands: [
    { label: 'Saharanpur Bus Station', numbers: ['01322-648131'] },
    { label: 'Saharanpur (Ambala) Bus Station', numbers: ['0132-2642496'] },
  ] },
  { city: 'aligarh', region: 'Aligarh', portal: ['ALIGARH SATELITE'], stands: [
    { label: 'Aligarh Satellite Bus Station', numbers: ['7618466466'], note: 'Also called Soot Mill' },
    { label: 'Aligarh Masoodabad Bus Station', numbers: ['9412084553', '8726005900'] },
    { label: 'Budh Vihar Depot', numbers: ['0571-2405444'] },
  ] },
  { city: 'moradabad', region: 'Moradabad', portal: ['MORADABAD'], stands: [
    { label: 'Moradabad Bus Station', numbers: ['8726005894', '0591-248000'] },
    { label: 'Katghar / Pital Nagri Bus Station', numbers: ['8726005895', '9412705035'] },
  ] },
  { city: 'bareilly', region: 'Bareilly', portal: ['BAREILLY SATELITE'], stands: [
    { label: 'Bareilly Old Bus Station', numbers: ['6389149018'] },
    { label: 'Bareilly Satellite Bus Station', numbers: ['6389149100'] },
  ] },
  { city: 'hardoi', region: 'Hardoi', portal: ['HARDOI'], stands: [
    { label: 'Hardoi Bus Station', numbers: ['05852-235444'] },
  ] },
  { city: 'etawah', region: 'Etawah', portal: ['ETAWAH BUS STATION'], stands: [
    { label: 'Etawah Bus Station', numbers: ['05688-255494'] },
  ] },
  { city: 'kanpur', region: 'Kanpur', portal: ['KANPUR'], stands: [
    { label: 'Jhakarkati Bus Station', numbers: ['8726005906'] },
    { label: 'Chunniganj / Fazalganj Bus Station', numbers: ['8726005905'] },
  ] },
  { city: 'jhansi', region: 'Jhansi', portal: ['JHANSI'], stands: [
    { label: 'Jhansi Bus Station', numbers: ['8858478833'] },
  ] },
  { city: 'chitrakoot', region: 'Chitrakoot', alsoKnownAs: 'Banda', portal: ['BANDA'], stands: [
    { label: 'Banda Bus Station', numbers: ['05192-297299'] },
    { label: 'Karvi Bus Station', numbers: ['05198-298457'] },
    { label: 'Mahoba Bus Station', numbers: ['05281-244130'] },
  ] },
  { city: 'lucknow', region: 'Lucknow', portal: ['LUCKNOW'], stands: [
    { label: 'Charbagh Bus Station', numbers: ['8726005892'] },
    { label: 'Alambagh Bus Station', numbers: ['8726005891'], page: 'alambagh' },
    { label: 'Kaiserbagh Bus Station', numbers: ['8726005893'], page: 'kaiserbagh' },
    { label: 'Awadh Bus Station', numbers: ['8726005858'] },
  ] },
  { city: 'ayodhya', region: 'Ayodhya', portal: ['AYODHYA DHAM'], stands: [
    { label: 'Ayodhya Bus Station', numbers: ['05278-222964', '7704823093'] },
    { label: 'Ayodhya Dham Bus Station', numbers: ['7752951415'] },
  ] },
  { city: 'gonda', region: 'Devipatan', portal: ['GONDA'], stands: [
    { label: 'Gonda Bus Station', numbers: ['9453269789', '9838813485'], hours: '6 AM to 2 PM' },
  ] },
  { city: 'prayagraj', region: 'Prayagraj', portal: ['PRAYAGRAJ'], stands: [
    { label: 'Civil Lines Bus Station', numbers: ['8726005896'] },
    { label: 'Zero Road Bus Station', numbers: ['7521801226'] },
    { label: 'Leader Road Bus Station', numbers: ['8726005896'] },
  ] },
  { city: 'azamgarh', region: 'Azamgarh', portal: ['AZAMGARH BUS STATION'], stands: [
    { label: 'Azamgarh Bus Station', numbers: ['8726005150', '9453005878'] },
  ] },
  { city: 'gorakhpur', region: 'Gorakhpur', portal: ['GORAKHPUR'], stands: [
    { label: 'Gorakhpur Bus Station', numbers: ['9451063836'] },
    { label: 'Raptinagar / Kachehri Bus Station', numbers: ['0551-2500632'] },
  ] },
  { city: 'varanasi', region: 'Varanasi', portal: ['VARANASI CANT'], stands: [
    { label: 'Varanasi Cantt / Grami Bus Station', numbers: ['8726005897'] },
    { label: 'Kashi Depot', numbers: ['8957896832', '8423564796'] },
  ] },
  { city: 'noida', region: 'Noida', portal: ['NOIDA'], stands: [
    { label: 'Noida City Centre Bus Station', numbers: ['0120-2507864', '7906352776'], hours: 'Landline 6 AM to 10 PM' },
    { label: 'Greater Noida Bus Station', numbers: ['9870387661'] },
  ] },

  // Stands and towns with a page of their own
  { city: 'alambagh', region: 'Lucknow', kind: 'stand', inCity: 'Lucknow', portal: ['LUCKNOW'], boards: 'ALAMBAGH', stands: [
    { label: 'Alambagh Bus Station', numbers: ['8726005891'] },
  ] },
  { city: 'kaiserbagh', region: 'Lucknow', kind: 'stand', inCity: 'Lucknow', portal: ['LUCKNOW'], boards: 'KAISERBAGH', stands: [
    { label: 'Kaiserbagh Bus Station', numbers: ['8726005893'] },
    { label: 'Kaiserbagh Depot', numbers: ['7017314020'] },
  ] },
  { city: 'mathura', region: 'Agra', portal: ['MATHURA'], stands: [
    { label: 'Mathura New Bus Station', numbers: ['7599684029'] },
    { label: 'Mathura Old Bus Station', numbers: ['0565-2406468'] },
  ] },
  { city: 'bulandshahr', region: 'Ghaziabad', portal: ['BULANDSHAHR NEW BUS STAND', 'BULANDSHAHR'], stands: [
    { label: 'Bulandshahr Bus Station', numbers: ['05732-259775', '8218848775'] },
  ] },
  { city: 'muzaffarnagar', region: 'Saharanpur', portal: ['MUZAFFAR NAGAR'], stands: [
    { label: 'Muzaffarnagar Bus Station', numbers: ['9639017105'] },
    { label: 'Khatauli Bus Station', numbers: ['01396-272336'] },
  ] },
  { city: 'hathras', region: 'Aligarh', portal: ['HATHRAS'], stands: [
    { label: 'Hathras Bus Station', numbers: ['05722-232594'] },
  ] },
  { city: 'sitapur', region: 'Hardoi', portal: ['SITAPUR'], stands: [
    { label: 'Sitapur Bus Station', numbers: ['05862-243254'], hours: '6 AM to 10 PM, in two shifts' },
  ] },
  { city: 'lakhimpur', region: 'Hardoi', portal: ['LAKHIMPUR'], stands: [
    { label: 'Lakhimpur Bus Station', numbers: ['05872-272623'] },
    { label: 'Gola Bus Station', numbers: ['9415791176'] },
  ] },
  { city: 'shahjahanpur', region: 'Hardoi', portal: ['SHAHJAHANPUR'], stands: [
    { label: 'Shahjahanpur Bus Station', numbers: ['9305412660'] },
  ] },
  { city: 'raebareli', region: 'Lucknow', portal: ['RAEBARELI'], stands: [
    { label: 'Raebareli Bus Station', numbers: ['0535-2212323'] },
  ] },
  { city: 'fatehpur', region: 'Kanpur', portal: ['FATEHPUR BUS STATION'], stands: [
    { label: 'Fatehpur Bus Station', numbers: ['8726005907'] },
  ] },
  { city: 'orai', region: 'Jhansi', portal: ['ORAI'], stands: [
    { label: 'Orai Bus Station', numbers: ['05162-252278'] },
  ] },
  { city: 'sultanpur', region: 'Ayodhya', portal: ['SULTANPUR'], stands: [
    { label: 'Sultanpur Bus Station', numbers: ['05362-226094'] },
  ] },
  { city: 'mirzapur', region: 'Prayagraj', portal: ['MIRZAPUR'], stands: [
    { label: 'Mirzapur Bus Station', numbers: ['05442-220562'] },
  ] },
  { city: 'jaunpur', region: 'Varanasi', portal: ['JAUNPUR'], stands: [
    { label: 'Jaunpur Bus Station', numbers: ['8400486692'] },
  ] },
  { city: 'ghazipur', region: 'Varanasi', portal: ['GHAZIPUR'], stands: [
    { label: 'Ghazipur Bus Station', numbers: ['9026315241'] },
  ] },
];

/** Smaller stations of each region, from the same directory, shown on the region's pages. */
export const REGION_STANDS = {
  Agra: [['Bah', '9457949196']],
  Ghaziabad: [['Hapur', '0122-2316613'], ['Khurja', '8445804546']],
  Meerut: [['Baghpat', '8445614822'], ['Garh', '8126323894'], ['Baraut', '9761144822']],
  Saharanpur: [['Shamli', '01398-250154'], ['Gangoh', '8443080793']],
  Aligarh: [['Etah', '8726005899'], ['Kasganj', '05744-244279'], ['Narora', '8650710122'], ['Atrauli', '9536718681']],
  Moradabad: [['Amroha', '05922-252008'], ['Rampur', '7217534668'], ['Bijnor', '0134-2262705'], ['Dhampur', '0134-4230013'], ['Najibabad', '7302824268']],
  Bareilly: [['Budaun', '8791124107'], ['Pilibhit', '8726005901']],
  Hardoi: [['Kannauj', '8953977465']],
  Etawah: [['Mainpuri', '05672-234228'], ['Firozabad', '9410679001'], ['Auraiya', '9761575765'], ['Farrukhabad', '9628120402'], ['Shikohabad', '05676-234751'], ['Chhibramau', '05691-220031']],
  Kanpur: [['Unnao', '8726005908']],
  Chitrakoot: [['Hamirpur', '05282-222002']],
  Lucknow: [['Barabanki', '05248-222284']],
  Ayodhya: [['Amethi', '05368-222161'], ['Akbarpur', '9651179178']],
  Devipatan: [['Bahraich', '7897542229'], ['Balrampur', '8299049448']],
  Prayagraj: [['Pratapgarh', '0534-2220820'], ['Lalganj', '8009814039']],
  Azamgarh: [['Mau', '0547-2220915'], ['Ballia', '05498-220739'], ['Belthra Road', '8858966887']],
  Gorakhpur: [['Deoria', '9451133475'], ['Basti', '05542-282505'], ['Siddharthnagar', '8960784842'], ['Sonauli', '05522-238647']],
  Varanasi: [['Sonbhadra', '0544-4297087']],
};

export const depotSlug = (city) => `${city}-bus-station-contact-number`;
export { tel };
