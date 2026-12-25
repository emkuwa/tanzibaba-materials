import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Building2, MapPin, MessageCircle, ArrowRight, Leaf, HardHat } from 'lucide-react';

const siteUrl = 'https://materials.tanzibaba.com';

export const metadata: Metadata = {
  title: 'Project Supply Planning | Tanzibaba',
  description: 'Plan material and equipment procurement for hospitality, commercial and residential construction projects in Tanzania.',
  alternates: { canonical: `${siteUrl}/projects` },
  openGraph: {
    title: 'Project Supply Planning | Tanzibaba',
    description: 'Prepare material specifications, quantity, delivery and equipment requirements for your project quotation.',
    url: `${siteUrl}/projects`, siteName: 'Tanzibaba', type: 'website', locale: 'en_TZ',
  },
};
const projects = [
  { href: '/products', title: 'Hotels & Resorts', subtitle: 'Hospitality supply planning', location: 'Tanzania', type: 'Hospitality', description: 'Prepare a phased materials schedule, engineer-approved concrete and aggregate specifications, access requirements and any coastal delivery constraints.', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', icon: Leaf },
  { href: '/products/concrete-grades-special-mixes', title: 'Commercial & High-Rise', subtitle: 'Concrete and steel enquiries', location: 'Tanzania', type: 'Commercial', description: 'Coordinate concrete grades, reinforcement schedules, pour volumes, pumping requirements and documentation for a comparable project quotation.', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80', icon: Building2 },
  { href: '/equipment', title: 'Residential & Civil Works', subtitle: 'Materials and equipment planning', location: 'Tanzania', type: 'Construction', description: 'Share the BOQ, required materials and equipment, site access, unloading and delivery dates to confirm the proposed supply arrangements.', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80', icon: HardHat },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative min-h-[50vh] flex items-center bg-gray-950 overflow-hidden pt-20">
          <div className="absolute inset-0">
            <Image
              src="/images/new/commercial-building.webp"
              alt="Illustrative commercial construction setting"
              fill
              className="object-cover"
              style={{ objectPosition: '50% 40%' }}
              priority
              fetchPriority="high"
              sizes="100vw"
              quality={85}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/90 to-gray-950/60" />
          </div>
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 text-brand-300 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <Building2 className="w-4 h-4" /> Project Supply
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] mb-6 tracking-tight">
                Construction{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">
                  Projects
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
                Plan materials and equipment procurement for hospitality, commercial, residential and civil works. Share your project requirements to request a quotation; project supply is confirmed per order.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 gap-8">
              {projects.map((project, i) => (
                <Link
                  key={project.href}
                  href={project.href}
                  className="group relative bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative h-64 md:h-full min-h-[300px]">
                      <Image
                        src={project.image}
                        alt={`Illustrative ${project.title.toLowerCase()} construction setting`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={i === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:bg-gradient-to-r md:from-transparent md:to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 bg-brand-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
                          <project.icon className="w-3.5 h-3.5" /> {project.type}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <MapPin className="w-4 h-4" />
                        {project.location}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-brand-600 font-semibold text-sm mb-3">{project.subtitle}</p>
                      <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>
                      <div className="inline-flex items-center gap-2 text-brand-600 font-semibold group-hover:gap-3 transition-all">
                        Browse relevant materials or equipment <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">What to prepare for a project quotation</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[['Specifications','Engineer-approved drawings, BOQ and technical requirements.'],['Quantities','Product quantities, units and phased delivery dates.'],['Site access','Site address, delivery constraints, unloading and pump requirements.']].map(([title, detail])=>
                <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6"><h3 className="font-bold text-brand-700 mb-2">{title}</h3><p className="text-sm text-gray-600">{detail}</p></div>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-4">Images illustrate project types and are not evidence of completed Tanzibaba projects.</p>
          </div>
        </section>

        <section className="py-16 px-4 bg-brand-600">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Planning a Major Project?</h2>
            <p className="text-lg text-brand-100 mb-8">Get a project-specific concrete quote or speak to our commercial sales team on WhatsApp.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/get-quote" className="inline-flex items-center gap-2 bg-white text-brand-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-50 transition-all shadow-xl">
                Get Project Quote
              </a>
              <a href="https://wa.me/255716002790" target="_blank" className="inline-flex items-center gap-2 bg-white/20 text-white border border-white/30 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/30 transition-all backdrop-blur-sm">
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
