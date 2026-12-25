// Homepage FAQs — rendered visibly in HomeClient AND used for FAQPage
// JSON-LD in src/app/page.tsx. Keep both in sync by editing here only.
// All answers use facts already present in the codebase (no invented claims).

export interface HomeFaq {
  q: string;
  a: string;
}

export const homeFaqs: HomeFaq[] = [
  {
    q: 'How much does ready-mix concrete cost in Dar es Salaam?',
    a: 'Use the concrete calculator to estimate C15–C40 prices by delivery distance from Temeke or Mikocheni. Enter your site area and concrete volume. VAT, pump charges and the final delivery route are confirmed in the quotation; locations beyond 40 km require a custom price.',
  },
  {
    q: 'What concrete grades does Tanzibaba supply?',
    a: 'Tanzibaba accepts enquiries for ready-mix grades C10 through C55 and specified special mixes. Confirm the required grade with the project engineer, along with availability and approved mix documentation.',
  },
  {
    q: 'Where does Tanzibaba deliver construction materials?',
    a: 'Tanzibaba delivers across Dar es Salaam — Kinondoni, Ubungo, Ilala, Temeke and Kigamboni — as well as Zanzibar, Dodoma and surrounding areas. Contact the team on WhatsApp at +255 716 002 790 to confirm delivery availability for a specific site.',
  },
  {
    q: 'How fast is delivery to my construction site?',
    a: 'Delivery timing depends on availability, site location, access, order quantity and the required pour schedule. Confirm the dispatch plan in writing before arranging your site crew.',
  },
  {
    q: 'What is the minimum order quantity?',
    a: 'Minimum order quantities depend on the material, batch or transport constraints and delivery location. Request the minimum available quantity with your quotation.',
  },
  {
    q: 'How do I request a quote?',
    a: 'Request a quote on the Get a Quote page, through the Request Quote button, or directly via WhatsApp at +255 716 002 790. Include the required product, quantity, site location and delivery date.',
  },
];
