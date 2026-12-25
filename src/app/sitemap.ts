import { catalogue, catalogueUrl } from '@/data/productCatalogue';
import type { MetadataRoute } from 'next';
import areas, { concreteGrades, siteUrl } from '@/data/locations';
import { materialsServices, constructionServices } from '@/data/services';
import { darEsSalaamLocations, zanzibarLocations, extraLocations } from '@/data/materialsLocations';
import { tanzaniaRegions, africaCountries } from '@/data/countries';
import { catalogueRevision } from '@/data/businessFacts';
import { generateSwahiliSlugs, getSwahiliSlug, parseSwahiliSlug } from '@/data/swahili';
import { govPages } from '@/data/government/pages';
import { checklists } from '@/data/government/links';
import { allArticles } from '@/data/knowledge/articles';

const projectTypes = [
  'apartment-concrete-supply', 'commercial-concrete-supply', 'industrial-concrete-supply',
  'warehouse-concrete-supply', 'hotel-concrete-supply', 'hospital-concrete-supply',
  'school-concrete-supply', 'infrastructure-concrete-supply',
];

const allMaterialsLocations = [...darEsSalaamLocations, ...zanzibarLocations, ...extraLocations];

// === Segmented sitemap data (consolidated from individual sitemap files) ===

const productPages = [
  'ready-mix-concrete-dar-es-salaam',
  'ready-mix-concrete-dodoma',
  'ready-mix-concrete-zanzibar',
  'aggregates-supplier-dar-es-salaam',
  'aggregates-supplier-dodoma',
  'aggregates-supplier-zanzibar',
  'blocks-supplier-dar-es-salaam',
  'blocks-supplier-dodoma',
  'blocks-supplier-zanzibar',
  'paving-blocks-dar-es-salaam',
  'paving-blocks-dodoma',
  'paving-blocks-zanzibar',
  'culvert-pipes-dar-es-salaam',
  'culvert-pipes-dodoma',
  'culvert-pipes-zanzibar',
];

const locationPages = [
  'ready-mix-concrete-kinondoni',
  'ready-mix-concrete-ubungo',
  'ready-mix-concrete-ilala',
  'ready-mix-concrete-temeke',
  'ready-mix-concrete-kigamboni',
  'commercial-construction-dar-es-salaam',
  'commercial-construction-dodoma',
  'commercial-construction-tanzania',
  'infrastructure-construction-tanzania',
  'industrial-construction-tanzania',
  'construction-company-dodoma',
  'construction-company-tanzania',
  'construction-company-zanzibar',
  'construction-materials-zanzibar',
  'government-construction-projects',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ['', '/get-quote', '/about', '/contact', '/faq', '/projects', '/equipment', '/blog', '/news', '/resources',
    '/tools', '/directory', '/learn',
    '/commercial-construction',
  ];
  // Unknown historical revision dates omitted rather than mass-bumped.

  const mainEntries: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${siteUrl}${page}`,
    ...(['/about','/contact','/get-quote'].includes(page) ? {lastModified: catalogueRevision} : {}),
    changeFrequency: page === '' ? 'weekly' as const : 'monthly' as const,
    priority: page === '' ? 1.0 : 0.8,
  }));

  // Auto-generated materials pages for all locations
  const materialsEntries: MetadataRoute.Sitemap = materialsServices.flatMap(s =>
    allMaterialsLocations.map(l => ({
      url: `${siteUrl}/${s.slug}-${l.slug}`,
        changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  // Auto-generated Tanzania construction pages
  const tzConstructionEntries: MetadataRoute.Sitemap = constructionServices.flatMap(s =>
    tanzaniaRegions.map(r => ({
      url: `${siteUrl}/${s.slug}-${r.slug}`,
        changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  // Auto-generated Africa construction pages (exclude Tanzania - handled by static pages)
  const africaConstructionEntries: MetadataRoute.Sitemap = constructionServices.flatMap(s =>
    africaCountries.filter(c => c.slug !== 'tanzania').map(c => ({
      url: `${siteUrl}/${s.slug}-${c.slug}`,
        changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  // Granular area pages
  const areaEntries: MetadataRoute.Sitemap = [];
  for (const area of areas) {
    // Ready-mix ward-only paths redirect to the city page. Existing valid
    // ready-mix location routes are included by materialsEntries.
    areaEntries.push({ url: `${siteUrl}/concrete-supplier-${area.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 });
    areaEntries.push({ url: `${siteUrl}/concrete-pump-${area.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 });
  }

  const gradeEntries: MetadataRoute.Sitemap = concreteGrades.map((g) => ({
    url: `${siteUrl}/c${g.grade.toLowerCase()}-concrete-dar-es-salaam`,
    changeFrequency: 'monthly' as const, priority: 0.7,
  }));

  const projectTypeEntries: MetadataRoute.Sitemap = projectTypes.map((slug) => ({
    url: `${siteUrl}/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7,
  }));

  const overviewEntries: MetadataRoute.Sitemap = [
    'gravel-supplier-dar-es-salaam', 'crushed-stone-supplier-dar-es-salaam',
    'road-construction-materials', 'kokoto-supplier-dar-es-salaam',
    'construction-materials-dar-es-salaam',
    'government-projects-tanzania', 'turnkey-construction-tanzania',
    'construction-company-east-africa', 'commercial-construction-east-africa',
    'infrastructure-projects-east-africa',
  ].map(slug => ({
    url: `${siteUrl}/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7,
  }));

  const swahiliSlugs = generateSwahiliSlugs();
  const swahiliEntries: MetadataRoute.Sitemap = swahiliSlugs.map((slug) => ({
    url: `${siteUrl}/sw/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7,
  }));

  const governmentEntries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/government`, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${siteUrl}/government/official-resources`, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...govPages.map(p => ({ url: `${siteUrl}/government/${p.slug}` as string, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...checklists.map(c => ({ url: `${siteUrl}/government/checklist-${c.slug}` as string, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];

  // === Segmented sitemap entries (consolidated) ===

  const productEntries: MetadataRoute.Sitemap = productPages.map(slug => ({
    url: `${siteUrl}/${slug}`, changeFrequency: 'monthly' as const, priority: 0.8,
  }));

  const locationEntries: MetadataRoute.Sitemap = locationPages.map(slug => ({
    url: `${siteUrl}/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7,
  }));

  const directoryEntries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/directory`, changeFrequency: 'weekly' as const, priority: 0.8 },
  ];

  const learnEntries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/learn`, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...allArticles.map(a => ({
      url: `${siteUrl}/learn/${a.slug}`, changeFrequency: 'monthly' as const, priority: 0.7,
    })),
  ];

  const entries: MetadataRoute.Sitemap = [
    ...mainEntries,
    ...[catalogueUrl, ...catalogue.map(p=>`${catalogueUrl}/${p.slug}`), `${siteUrl}/sw/vifaa-vya-ujenzi`].map(url=>({url, lastModified: catalogueRevision, changeFrequency: 'monthly' as const, priority: 0.8})),
    ...areaEntries, ...gradeEntries, ...projectTypeEntries, ...overviewEntries,
    ...materialsEntries, ...tzConstructionEntries, ...africaConstructionEntries,
    ...swahiliEntries, ...governmentEntries,
    ...productEntries, ...locationEntries, ...directoryEntries,
    ...learnEntries,
  ];
  const unique = new Map(entries.map(entry => [entry.url, entry]));
  const knownSw = new Set(swahiliSlugs);
  for (const [url, entry] of unique) {
    const slug = url.slice(siteUrl.length + 1);
    if (slug === 'products' || slug === 'sw/vifaa-vya-ujenzi') {
      entry.alternates = { languages: { en: catalogueUrl, sw: siteUrl + '/sw/vifaa-vya-ujenzi', 'x-default': catalogueUrl } };
    } else if (slug.startsWith('sw/')) {
      const parsed = parseSwahiliSlug(slug.slice(3));
      const enSlug = parsed?.serviceType === 'special' ? parsed.enServiceSlug :
        parsed?.serviceType === 'east-africa' && parsed.enServiceSlug === 'infrastructure-construction' ? 'infrastructure-projects-east-africa' :
        parsed ? parsed.enServiceSlug + '-' + parsed.enLocationSlug : '';
      const en = siteUrl + '/' + enSlug;
      if (unique.has(en)) entry.alternates = { languages: { en, sw: url, 'x-default': en } };
    } else {
      const sw = getSwahiliSlug(slug);
      if (sw && knownSw.has(sw)) entry.alternates = { languages: { en: url, sw: siteUrl + '/sw/' + sw, 'x-default': url } };
    }
  }
  return [...unique.values()];
}
