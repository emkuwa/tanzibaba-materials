import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { catalogue, catalogueGroups, catalogueNotice, catalogueUrl, catalogueImage, catalogueImageNotice } from '@/data/productCatalogue';

const description = 'Explore Tanzibaba’s technical material catalogue for Tanzania: steel reinforcement, HDPE and PVC pipes, borehole casing, water tanks, construction boards, aggregates and concrete.';
export const metadata: Metadata = {
  title:'Building materials technical catalogue Tanzania',
  description, alternates:{canonical:catalogueUrl},
  openGraph:{title:'Building materials technical catalogue | Tanzibaba',description,url:catalogueUrl,type:'website'},
};
export default function ProductsPage() {
  const schema = {'@context':'https://schema.org','@type':'ItemList',name:'Building materials technical catalogue',url:catalogueUrl,itemListElement:catalogue.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:`${catalogueUrl}/${p.slug}`}))};
  return <><Navbar/><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <section className="bg-gray-950 text-white py-14 md:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link href="/" className="text-sm text-gray-300 hover:text-white">Home</Link>
      <h1 className="text-3xl md:text-5xl font-extrabold mt-4 mb-4">Building materials catalogue</h1>
      <p className="text-gray-300 text-lg max-w-3xl">Compare nominal technical specifications and request a project quotation for delivery in Tanzania, including Dar es Salaam, Zanzibar and Dodoma. Delivery feasibility is confirmed per order.</p>
    </div></section>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
      <p className="text-sm text-gray-500">{catalogueImageNotice}</p>
      {catalogueGroups.map(group=><section key={group}><h2 className="text-2xl font-bold text-gray-900 mb-4">{group}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {catalogue.filter(p=>p.group===group).map(p=><Link className="group flex flex-col overflow-hidden border border-gray-200 rounded-xl bg-white hover:border-brand-500 hover:shadow-md transition-all" key={p.slug} href={`/products/${p.slug}`}>
          <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden"><Image src={catalogueImage(p)} alt={p.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className={`${p.slug.startsWith('concrete-') ? 'object-contain' : 'object-cover'} transition-transform duration-300 group-hover:scale-[1.03]`}/></div>
          <div className="flex flex-1 flex-col p-5"><h3 className="font-bold text-lg text-gray-900">{p.name}</h3><p className="text-sm text-gray-600 mt-2 mb-4 flex-1">{p.description}</p>
          <span className="text-brand-600 font-semibold text-sm flex items-center gap-2">Specifications & quotation <ArrowRight className="w-4 h-4"/></span></div>
        </Link>)}
      </div></section>)}
      <section className="border-t pt-6"><h2 className="text-xl font-bold text-gray-900 mb-3">Other construction materials</h2><div className="flex flex-wrap gap-4 text-brand-700 font-medium">
        <Link href="/blocks-supplier-dar-es-salaam">Concrete blocks</Link><Link href="/paving-blocks-dar-es-salaam">Paving blocks</Link><Link href="/culvert-pipes-dar-es-salaam">Culvert pipes</Link><Link href="/aggregates-supplier-dar-es-salaam">Sand and aggregates</Link><Link href="/get-quote">General quotation</Link>
      </div></section>
      <p className="text-sm text-gray-600">{catalogueNotice}</p>
    </div>
  </main><Footer/></>;
}
