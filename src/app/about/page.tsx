import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Shield, Truck, MessageCircle, Award, Users, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MaterialsFactSheet from '@/components/MaterialsFactSheet';
import { business, catalogueRevision } from '@/data/businessFacts';

const siteUrl = 'https://materials.tanzibaba.com';

export const metadata: Metadata = {
  title: 'About Tanzibaba | Premium Ready-Mix Concrete Dar es Salaam',
  description: 'Tanzibaba accepts ready-mix concrete and construction materials enquiries in Tanzania. Compare specifications, delivery requirements and request project quotations.',
  keywords: ['about tanzibaba', 'tanzibaba concrete supplier', 'tanzania concrete company', 'ready mix concrete company dar es salaam'],
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: 'About Tanzibaba | Premium Ready-Mix Concrete Dar es Salaam',
    description: 'Tanzibaba accepts construction materials quotations in Tanzania, including Dar es Salaam, Zanzibar and Dodoma.',
    url: `${siteUrl}/about`,
    siteName: 'Tanzibaba',
    type: 'website',
    locale: 'en_TZ',
  },
};

const values = [
  { icon: <Award className="w-6 h-6" />, title: 'Specification first', desc: 'Confirm the engineer-approved specification and required technical documents before ordering.' },
  { icon: <Shield className="w-6 h-6" />, title: 'Transparent quotations', desc: 'Compare delivered price, VAT treatment, quantity and commercial terms in writing.' },
  { icon: <Truck className="w-6 h-6" />, title: 'Delivery planning', desc: 'Confirm access, unloading, transport feasibility and the project schedule.' },
  { icon: <Users className="w-6 h-6" />, title: 'Project enquiries', desc: 'Send your BOQ, required quantities and delivery site for a project-specific quotation.' },
];
const faqs = [
  { q: 'What is Tanzibaba?', a: 'Tanzibaba accepts construction materials supply enquiries for commercial, industrial, infrastructure and residential projects in Tanzania.' },
  { q: 'What products does Tanzibaba offer?', a: 'Tanzibaba accepts enquiries for ready-mix concrete, aggregates, blocks, paving, reinforcement steel, pressure pipes, water tanks, construction boards and concrete pumping.' },
  { q: 'Where does Tanzibaba deliver?', a: 'Delivery enquiries cover Dar es Salaam, Zanzibar and Dodoma. Additional destinations and site access are confirmed per quotation.' },
  { q: 'How do I get a Tanzibaba quote?', a: 'Request a quotation via +255716002790 on WhatsApp, quotes@tanzibaba.co.tz by email or the online quotation form. Confirm price, VAT, availability and lead time before ordering.' },
];

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative min-h-[60vh] flex items-center bg-gray-950 overflow-hidden pt-20">
          <div className="absolute inset-0">
            <Image src="/images/large-construction-projects-dar-es-salaam.jpg" alt="Tanzibaba concrete delivery operations in Dar es Salaam" fill className="object-cover" style={{ objectPosition: '50% 40%' }} priority fetchPriority="high" sizes="100vw" quality={85} />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/90 to-gray-950/60" />
          </div>
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 text-brand-300 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <Shield className="w-4 h-4" /> About Tanzibaba
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] mb-6 tracking-tight">
                Dar es Salaam&apos;s Premium<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">Concrete Supplier</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-lg">
                Tanzibaba accepts construction materials enquiries for project buyers in Tanzania. Compare specifications, request a delivered quotation and confirm availability before ordering.
              </p>
            </div>
          </div>
        </section>

        <MaterialsFactSheet/>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 text-center">Our Values</h2>
            <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">What project buyers should expect when requesting materials quotations.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <div key={i} className="bg-gray-50 rounded-2xl border border-gray-100 p-6 flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white shrink-0">{v.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">{v.title}</h3>
                    <p className="text-gray-500 text-sm">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden group">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
                    {faq.q}
                    <ArrowRight className="w-4 h-4 text-gray-400 group-open:rotate-90 transition-transform shrink-0" />
                  </summary>
                  <div className="px-5 pb-4 text-sm text-gray-600 border-t border-gray-100 pt-3">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-brand-600">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Ready to Work with Tanzibaba?</h2>
              <p className="text-brand-100 mb-8 max-w-xl mx-auto">Get a price estimate for your project. Premium construction materials delivered to your site.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/get-quote" className="inline-flex items-center gap-2 bg-white text-brand-700 px-6 py-3 rounded-xl font-semibold hover:bg-brand-50 transition-colors">Get Price Estimate</Link>
              <a href="https://wa.me/255716002790" target="_blank" className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/30 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors"><MessageCircle className="w-4 h-4" /> Chat on WhatsApp</a>
            </div>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'AboutPage', '@id': business.url+'/about#webpage', url: business.url+'/about', name:'About Tanzibaba', dateModified: catalogueRevision, about:{'@id':business.url+'/#organization'}, isPartOf:{'@id':business.url+'/#website'} },
            { '@type': 'FAQPage', '@id': business.url+'/about#faq', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) } ]
        }) }} />
      </main>
      <Footer />
    </>
  );
}
