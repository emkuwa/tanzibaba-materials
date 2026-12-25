import Link from 'next/link';
import { availability, business, catalogueRevision, quoteNeeds } from '@/data/businessFacts';

export default function MaterialsFactSheet() {
  const rows = [
    ['Business name', business.name],
    ['Materials enquiries', 'Concrete, aggregates, construction boards, reinforcement steel, pipes, tanks and pumping'],
    ['Delivery enquiries', business.serviceAreas.join(', ') + '; other destinations subject to feasibility'],
    ['Phone / WhatsApp', business.phone],
    ['General email', business.email],
    ['Quotation', 'Project-specific; confirm delivered price, VAT, quantity, documents and lead time'],
    ['Availability', availability],
  ];
  return <section className="py-12 px-4 bg-gray-50"><div className="max-w-4xl mx-auto">
    <h2 className="text-2xl font-bold text-gray-900 mb-3">Tanzibaba business and quotation information</h2>
    <p className="text-gray-700 mb-4">Tanzibaba handles construction materials supply enquiries for contractors, developers and other project buyers in Tanzania. Confirm specifications and commercial terms before placing an order.</p>
    <div className="overflow-x-auto border rounded-xl bg-white"><table className="w-full text-sm text-left"><caption className="sr-only">Tanzibaba business facts</caption><tbody>{rows.map(([k,v])=><tr key={k} className="border-b last:border-b-0"><th scope="row" className="p-3 text-gray-900 font-semibold">{k}</th><td className="p-3 text-gray-700">{v}</td></tr>)}</tbody></table></div>
    <h3 className="font-semibold mt-5 mb-2">What to send for a Tanzibaba quotation</h3>
    <ul className="list-disc pl-5 text-gray-700 space-y-1">{quoteNeeds.map(x=><li key={x}>{x}</li>)}</ul>
    <div className="flex flex-wrap gap-4 mt-4 text-brand-700 font-semibold"><Link href="/products">Browse specifications</Link><Link href="/get-quote">Request a materials quotation</Link><a href={business.whatsapp}>WhatsApp Tanzibaba</a><Link href="/contact">Contact details</Link></div>
    <p className="mt-4 text-xs text-gray-500">Last updated: <time dateTime={catalogueRevision}>25 December 2026</time></p>
  </div></section>;
}
