import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import QuoteSelector from '../QuoteSelector';
import { catalogue, catalogueNotice, catalogueUrl, catalogueImage, catalogueImageNotice } from '@/data/productCatalogue';

export const dynamicParams = false;
export function generateStaticParams() { return catalogue.map(p=>({slug:p.slug})); }
export function generateMetadata({params}:{params:{slug:string}}): Metadata {
  const p = catalogue.find(q=>q.slug===params.slug);
  if (!p) return {};
  const url = `${catalogueUrl}/${p.slug}`;
  return {title:`${p.name} Tanzania – specifications & quotation`,description:p.description,alternates:{canonical:url},openGraph:{title:`${p.name} | Tanzibaba`,description:p.description,url,type:'website',images:[{url:`https://materials.tanzibaba.com${catalogueImage(p)}`,alt:p.imageAlt}]}};
}
export default function ProductPage({params}:{params:{slug:string}}) {
  const p = catalogue.find(q=>q.slug===params.slug);
  if (!p) notFound();
  const url = `${catalogueUrl}/${p.slug}`;
  const faqs = [
    {q:`What specifications can I request for ${p.name.toLowerCase()}?`,a:p.specs.map(([k,v])=>`${k}: ${v}.`).join(' ')},
    {q:`How do I get a price for ${p.name.toLowerCase()} in Tanzania?`,a:'Select the specification, quantity and delivery location, then send the WhatsApp request. Availability, delivered price, VAT and lead time are confirmed in the quotation.'},
    {q:'What should I confirm before ordering?',a:p.confirmation},
  ];
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':p.service?'Service':'Product','@id':url+'#item',name:p.name,description:p.description,url, ...(!p.service?{category:p.group,additionalProperty:p.specs.map(([name,value])=>({'@type':'PropertyValue',name,value}))}:{provider:{'@id':'https://materials.tanzibaba.com/#organization'},areaServed:'Tanzania'})},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://materials.tanzibaba.com/'},{'@type':'ListItem',position:2,name:'Products',item:catalogueUrl},{'@type':'ListItem',position:3,name:p.name,item:url}]},
    {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]};
  return <><Navbar/><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <section className="bg-gray-950 text-white py-12 md:py-16"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-300 flex flex-wrap gap-2"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span>{p.group}</span></nav>
      <h1 className="text-3xl md:text-5xl font-extrabold mt-4 mb-3">{p.name}</h1>
      <p className="text-gray-300 max-w-3xl text-lg">{p.description}</p>
    </div></section>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
      <div className="space-y-8">
        <figure><div className="relative aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden"><Image src={catalogueImage(p)} alt={p.imageAlt} fill sizes="(max-width: 1024px) 100vw, 60vw" priority className={p.slug.startsWith('concrete-') ? 'object-contain' : 'object-cover'}/></div><figcaption className="text-xs text-gray-500 mt-2">{catalogueImageNotice}</figcaption></figure>
        <section><h2 className="text-2xl font-bold text-gray-900 mb-3">Technical specifications</h2><dl className="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-200">
          {p.specs.map(([label,value])=><div key={label} className="grid sm:grid-cols-[1fr_1.7fr] gap-1 sm:gap-4 p-4 odd:bg-gray-50"><dt className="font-semibold text-gray-800">{label}</dt><dd className="text-gray-700">{value}</dd></div>)}
        </dl><p className="text-sm text-gray-600 mt-3">{catalogueNotice}</p></section>
        <section><h2 className="text-xl font-bold text-gray-900 mb-2">Applications</h2><p className="text-gray-700">{p.application}</p></section>
        <section><h2 className="text-xl font-bold text-gray-900 mb-2">Delivery and quotation in Tanzania</h2><p className="text-gray-700">Request a delivered quotation for your project in Dar es Salaam, Zanzibar, Dodoma or other locations. Supply feasibility, lead time and transport requirements depend on the product and delivery site.</p></section>
        <section><h2 className="text-xl font-bold text-gray-900 mb-4">Frequently asked questions</h2><div className="space-y-4">{faqs.map(f=><div key={f.q} className="border-b border-gray-200 pb-4"><h3 className="font-semibold text-gray-900">{f.q}</h3><p className="text-sm text-gray-700 mt-1">{f.a}</p></div>)}</div></section>
        {p.related && <Link className="text-brand-700 font-semibold" href={p.related}>View related supply page →</Link>}
      </div>
      <QuoteSelector product={p}/>
      <section className="lg:col-span-2 border-t pt-6"><h2 className="text-xl font-bold text-gray-900 mb-4">Related materials</h2><div className="flex flex-wrap gap-3">{catalogue.filter(q=>q.slug!==p.slug&&q.group===p.group).map(q=><Link key={q.slug} href={`/products/${q.slug}`} className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-brand-700 font-semibold">{q.name}</Link>)}<Link href="/products" className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-brand-700 font-semibold">All materials</Link></div></section>
    </div>
  </main><Footer/></>;
}
