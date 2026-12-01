// Amazon stores that sell the KDP paperback. The paperback's ASIN (its ISBN-10)
// is the same in every store, so one list of domains is all we need.
import { BOOK } from './config';

export const STORES = [
  { code: 'AU', name: 'Australia', domain: 'amazon.com.au' },
  { code: 'UK', name: 'United Kingdom', domain: 'amazon.co.uk' },
  { code: 'US', name: 'United States', domain: 'amazon.com' },
  { code: 'CA', name: 'Canada', domain: 'amazon.ca' },
  { code: 'DE', name: 'Germany', domain: 'amazon.de' },
  { code: 'FR', name: 'France', domain: 'amazon.fr' },
  { code: 'IT', name: 'Italy', domain: 'amazon.it' },
  { code: 'ES', name: 'Spain', domain: 'amazon.es' },
  { code: 'NL', name: 'Netherlands', domain: 'amazon.nl' },
  { code: 'SE', name: 'Sweden', domain: 'amazon.se' },
  { code: 'PL', name: 'Poland', domain: 'amazon.pl' },
  { code: 'JP', name: 'Japan', domain: 'amazon.co.jp' },
];

export const storeUrl = (domain: string) => `https://www.${domain}/dp/${BOOK.asin}`;

// Runs in the browser (inlined into pages). Picks a store from the visitor's
// time zone, then their language region. No cookies, no lookups.
export const PICK_STORE_JS = `
function ojPickStore() {
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var z = {
    'Europe/London':'co.uk','Europe/Belfast':'co.uk','Europe/Dublin':'co.uk','Europe/Isle_of_Man':'co.uk','Europe/Jersey':'co.uk','Europe/Guernsey':'co.uk','Europe/Gibraltar':'co.uk',
    'Europe/Berlin':'de','Europe/Vienna':'de','Europe/Zurich':'de','Europe/Busingen':'de','Europe/Luxembourg':'de',
    'Europe/Paris':'fr','Europe/Brussels':'fr','Europe/Monaco':'fr',
    'Europe/Madrid':'es','Atlantic/Canary':'es','Africa/Ceuta':'es','Europe/Lisbon':'es',
    'Europe/Rome':'it','Europe/Vatican':'it','Europe/San_Marino':'it','Europe/Malta':'it',
    'Europe/Amsterdam':'nl','Europe/Stockholm':'se','Europe/Oslo':'se','Europe/Copenhagen':'se','Europe/Helsinki':'se',
    'Europe/Warsaw':'pl','Asia/Tokyo':'co.jp','Pacific/Auckland':'com.au','Pacific/Chatham':'com.au'
  };
  var ca = ['Toronto','Vancouver','Edmonton','Winnipeg','Halifax','St_Johns','Regina','Moncton','Glace_Bay','Goose_Bay','Whitehorse','Dawson','Dawson_Creek','Yellowknife','Iqaluit','Swift_Current','Creston','Fort_Nelson','Cambridge_Bay','Rankin_Inlet','Resolute','Atikokan','Blanc-Sablon','Inuvik','Nipigon','Thunder_Bay','Rainy_River','Pangnirtung'];
  var d = z[tz];
  if (!d && tz.indexOf('Australia/') === 0) d = 'com.au';
  if (!d && tz.indexOf('America/') === 0) d = ca.indexOf(tz.slice(8)) > -1 ? 'ca' : 'com';
  if (!d) {
    var r = ((navigator.language || '').split('-')[1] || '').toUpperCase();
    d = { GB:'co.uk', IE:'co.uk', AU:'com.au', NZ:'com.au', CA:'ca', DE:'de', AT:'de', CH:'de', FR:'fr', BE:'fr', IT:'it', ES:'es', NL:'nl', SE:'se', PL:'pl', JP:'co.jp' }[r] || 'com';
  }
  return 'amazon.' + d;
}`;
