import { catalogue } from '@/data/productCatalogue';
import { business, catalogueRevision, availability, quoteNeeds } from '@/data/businessFacts';
import { knowledgeCatalogue } from '@/data/materialsKnowledge';

export const dynamic = 'force-static';

// Read-only, public catalogue. An inquiry still requires the buyer to send
// a message / submit through the existing quotation flow; no automatic orders.
export function GET() {
  return Response.json({
    schemaVersion: 1,
    lastModified: catalogueRevision,
    business: { name: business.name, url: business.url, phone: business.phone, whatsapp: business.whatsapp, serviceAreas: business.serviceAreas },
    availability,
    terms: 'Nominal reference options only. No stock, price, certification or fulfilment guarantee. Confirm commercial and engineering requirements before ordering.',
    quoteNeeds,
    products: knowledgeCatalogue.map((item, index) => ({
      ...item,
      validPressureBySize: catalogue[index].pressureBySize || undefined,
      canonical: business.url + '/products/' + item.id,
      image: business.url + item.image,
      imageType: 'illustration',
      quotation: business.url + item.quotation,
      inquiryMethod: 'human_confirmed_whatsapp',
    })),
  }, { headers: { 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' } });
}
