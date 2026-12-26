import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calculator, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface ResourceItem {
  title: string;
  summary: string;
  href: string;
  cta: string;
}

interface ResourceCategory {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  items: ResourceItem[];
}

const RESOURCE_CATEGORIES: Record<string, ResourceCategory> = {
  guides: {
    slug: 'guides',
    title: 'Free Construction Guides',
    subtitle: 'Practical technical handbooks for Tanzanian sites',
    description:
      'Practical guides on ready-mix concrete selection, aggregate grading, concrete pumping, and construction budgeting across Dar es Salaam, Dodoma, and Zanzibar.',
    items: [
      {
        title: 'Concrete Price Guide Tanzania',
        summary: 'Understand grade pricing (C15–C40), distance bands, and pump requirements.',
        href: '/blog/concrete-price-guide-tanzania',
        cta: 'Read Guide',
      },
      {
        title: 'C25 vs C30 Ready-Mix Concrete',
        summary: 'When to specify C25 versus C30 for slabs, columns, beams, and apartments.',
        href: '/blog/c25-vs-c30-concrete',
        cta: 'Read Guide',
      },
      {
        title: 'Aggregate Sizes & Grading Guide',
        summary: 'Crusher dust, 0–5mm, 5–10mm, 10–20mm, 20–40mm, and road base applications.',
        href: '/blog/aggregate-sizes-guide',
        cta: 'Read Guide',
      },
      {
        title: 'Education Hub (All Technical Articles)',
        summary: 'Browse all engineering basics, material specifications, and site planning articles.',
        href: '/learn',
        cta: 'Open Education Hub',
      },
    ],
  },
  checklists: {
    slug: 'checklists',
    title: 'Site & Procurement Checklists',
    subtitle: 'Pre-pour, delivery, and compliance checklists for contractors',
    description:
      'Verify formwork readiness, access clearances, cube testing, and regulatory permits before concrete or bulk material deliveries arrive on site.',
    items: [
      {
        title: 'Pre-Pour Ready-Mix Concrete Delivery Guide',
        summary: 'Mixer access width, pump setup zone, slump checks, and pour scheduling.',
        href: '/blog/how-concrete-is-delivered',
        cta: 'View Checklist',
      },
      {
        title: 'Foundation Concrete Readiness',
        summary: 'Excavation, blinding (C10/C15), reinforcement cover, and curing essentials.',
        href: '/blog/foundation-concrete-guide',
        cta: 'View Checklist',
      },
      {
        title: 'Government Permits & Compliance Hub',
        summary: 'Official Tanzania construction compliance checklists and regulatory links.',
        href: '/government',
        cta: 'Open Government Hub',
      },
      {
        title: 'Concrete Pump Site Preparation',
        summary: 'Boom clearance, outrigger ground stability, and washout planning.',
        href: '/blog/concrete-pump-guide',
        cta: 'View Guide',
      },
    ],
  },
  templates: {
    slug: 'templates',
    title: 'Construction Planning Templates',
    subtitle: 'Interactive estimators and quotation worksheets',
    description:
      'Generate structured material quantities, concrete volumes, and project cost estimates ready to share with your QS or send directly to Tanzibaba on WhatsApp.',
    items: [
      {
        title: 'Interactive BOQ Generator',
        summary: 'Build a structured material bill of quantities for residential or commercial projects.',
        href: '/tools/boq-generator',
        cta: 'Open BOQ Generator',
      },
      {
        title: 'Concrete Volume & Price Calculator',
        summary: 'Calculate cubic metres and Dar es Salaam road-distance concrete estimates.',
        href: '/tools/concrete-calculator',
        cta: 'Open Calculator',
      },
      {
        title: 'Project Cost Calculator',
        summary: 'Estimate material budgets across concrete, blocks, aggregates, and finishes.',
        href: '/tools/cost-calculator',
        cta: 'Open Cost Calculator',
      },
      {
        title: 'Complete Material Estimator',
        summary: 'Multi-material quantity estimator for full building phases.',
        href: '/tools/material-estimator',
        cta: 'Open Estimator',
      },
    ],
  },
  'boq-samples': {
    slug: 'boq-samples',
    title: 'BOQ Samples & Quantity Tools',
    subtitle: 'Structure your Bill of Quantities for faster supplier pricing',
    description:
      'Prepare clear BOQ schedules for ready-mix concrete, aggregates, blocks, reinforcement steel, and precast items so procurement teams return accurate quotations quickly.',
    items: [
      {
        title: 'BOQ Generator Tool',
        summary: 'Create a shareable BOQ breakdown tailored to your building dimensions.',
        href: '/tools/boq-generator',
        cta: 'Launch BOQ Tool',
      },
      {
        title: 'Technical Product Specifications Catalogue',
        summary: 'Exact standard sizes for steel bars, HDPE/PVC pipes, blocks, and aggregates.',
        href: '/products',
        cta: 'View Specifications',
      },
      {
        title: 'Building Construction Costs in Tanzania',
        summary: 'Reference guide for budgeting residential and commercial construction.',
        href: '/blog/building-construction-costs-tanzania',
        cta: 'Read Cost Guide',
      },
      {
        title: 'Send Your BOQ for Direct Pricing',
        summary: 'Share your Excel or PDF BOQ via WhatsApp for itemised Tanzibaba supply pricing.',
        href: 'https://wa.me/255716002790?text=Hi%20Tanzibaba!%20I%20would%20like%20to%20share%20my%20BOQ%20for%20a%20materials%20quotation.',
        cta: 'Send BOQ on WhatsApp',
      },
    ],
  },
  forms: {
    slug: 'forms',
    title: 'Quotation & Procurement Forms',
    subtitle: 'Request itemised quotations or register your project requirements',
    description:
      'Submit structured material inquiries, concrete pour schedules, heavy equipment hire requests, or mining investment registrations directly to our desk.',
    items: [
      {
        title: 'Multi-Material Quotation Form',
        summary: 'Step-by-step form for ready-mix concrete, aggregates, blocks, and culverts.',
        href: '/get-quote',
        cta: 'Start Quote Form',
      },
      {
        title: 'Heavy Equipment Hire Inquiry',
        summary: 'Request excavators, concrete pumps, mobile cranes, and dump trucks.',
        href: '/equipment/rent',
        cta: 'Request Equipment',
      },
      {
        title: 'Mining Investment Inquiry',
        summary: 'Confidential inquiry form for mining investors and project sponsors in Tanzania.',
        href: '/mining-investment',
        cta: 'Open Inquiry Form',
      },
      {
        title: 'Direct Sales & Procurement Desk',
        summary: 'Reach our Dar es Salaam and Zanzibar supply coordinators.',
        href: '/contact',
        cta: 'Contact Desk',
      },
    ],
  },
  downloads: {
    slug: 'downloads',
    title: 'Calculators, Specs & Downloads',
    subtitle: 'All Tanzibaba planning tools and specification sheets in one place',
    description:
      'Access our full suite of free calculators, technical product specifications, and direct WhatsApp document requests for contractors and engineers.',
    items: [
      {
        title: 'All 9 Construction Calculators',
        summary: 'Concrete, blocks, sand, aggregates, tiles, paint, BOQ, and cost calculators.',
        href: '/tools',
        cta: 'Browse All Tools',
      },
      {
        title: 'Product Specifications Catalogue',
        summary: 'Technical dimensions and ordering specs for building and civil materials.',
        href: '/products',
        cta: 'Open Catalogue',
      },
      {
        title: 'Tanzania Construction Industry Directory',
        summary: 'Find verified categories across contractors, surveyors, engineers, and transport.',
        href: '/directory',
        cta: 'Open Directory',
      },
      {
        title: 'Request Spec Sheet or Price Schedule on WhatsApp',
        summary: 'Get latest PDF price schedules and product spec sheets sent straight to your phone.',
        href: 'https://wa.me/255716002790?text=Hi%20Tanzibaba!%20Please%20send%20me%20your%20latest%20materials%20specification%20sheet%20and%20price%20guide.',
        cta: 'Request via WhatsApp',
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(RESOURCE_CATEGORIES).map((category) => ({ category }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const data = RESOURCE_CATEGORIES[params.category];
  if (!data) {
    return { title: 'Resource Not Found | Tanzibaba' };
  }
  const url = `https://materials.tanzibaba.com/resources/${data.slug}`;
  return {
    title: `${data.title} | Tanzibaba Materials Tanzania`,
    description: data.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${data.title} | Tanzibaba`,
      description: data.description,
      url,
      type: 'website',
    },
  };
}

export default function ResourceCategoryPage({ params }: { params: { category: string } }) {
  const data = RESOURCE_CATEGORIES[params.category];
  if (!data) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-16 md:pt-20">
        <section className="bg-gray-950 text-white py-16 md:py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm text-brand-300 hover:text-brand-200 mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> All Resources
            </Link>
            <div className="inline-flex items-center gap-2 bg-brand-600/20 text-brand-300 px-3.5 py-1 rounded-full text-xs font-medium mb-4 border border-brand-500/20 ml-4">
              <FileText className="w-3.5 h-3.5" /> Tanzibaba Resources
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">{data.title}</h1>
            <p className="text-lg text-gray-300 max-w-3xl">{data.description}</p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.items.map((item) => {
              const isExternal = item.href.startsWith('http');
              const cardClasses =
                'bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-brand-300 transition-all flex flex-col justify-between group';
              const inner = (
                <>
                  <div>
                    <div className="flex items-center gap-2 text-brand-600 text-xs font-semibold uppercase tracking-wide mb-2">
                      <CheckCircle2 className="w-4 h-4" /> Verified Resource
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-700 transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6">{item.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-all">
                    {item.cta} <ArrowRight className="w-4 h-4" />
                  </span>
                </>
              );

              return isExternal ? (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClasses}
                >
                  {inner}
                </a>
              ) : (
                <Link key={item.title} href={item.href} className={cardClasses}>
                  {inner}
                </Link>
              );
            })}
          </div>

          <div className="mt-12 bg-gray-900 text-white rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold mb-2">Need a custom BOQ quote or technical specification?</h2>
              <p className="text-sm text-gray-300 max-w-xl">
                Send your drawings, BOQ, or site location via WhatsApp for itemised supply pricing across Dar es Salaam, Dodoma, and Zanzibar.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`https://wa.me/255716002790?text=${encodeURIComponent(`Hi Tanzibaba! I am browsing ${data.title} and need assistance with materials pricing.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Sales Desk
              </a>
              <Link
                href="/tools/concrete-calculator"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                <Calculator className="w-4 h-4" /> Concrete Calculator
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
