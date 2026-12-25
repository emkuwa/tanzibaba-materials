export const business = {
  name: 'Tanzibaba',
  url: 'https://materials.tanzibaba.com',
  phone: '+255716002790',
  email: 'info@tanzibaba.co.tz',
  quoteEmail: 'quotes@tanzibaba.co.tz',
  whatsapp: 'https://wa.me/255716002790',
  logo: '/images/logo/tanzibaba.svg',
  serviceAreas: ['Dar es Salaam', 'Zanzibar', 'Dodoma'],
  languages: ['English', 'Swahili'],
  // TODO: verify legal name, registration, official profiles, registered office, founder,
  // service hours, credentials, project references and actual stock/dispatch feed.
  // Never infer facility ownership from a supplier specification.
} as const;

// Dates correspond to this substantive editorial/data revision, not deployment time.
export const catalogueRevision = '2026-12-25';
export const availability = 'Live stock and dispatch availability are not published. Confirm availability, delivery date and documentation before ordering.';
export const quoteNeeds = [
  'Product and engineer-approved specification or BOQ',
  'Quantity and unit (tonnes, cubic metres, metres, pieces or sheets)',
  'Delivery address, access restrictions and unloading arrangements',
  'Required delivery date and any phased delivery schedule',
  'Required technical documents, testing and VAT treatment',
] as const;

