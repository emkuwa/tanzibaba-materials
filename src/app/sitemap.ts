import { catalogue, catalogueUrl } from '@/data/productCatalogue';
import type { MetadataRoute } from 'next';
import areas, { concreteGrades, siteUrl } from '@/data/locations';
import { materialsServices, constructionServices } from '@/data/services';
import { darEsSalaamLocations, zanzibarLocations, extraLocations } from '@/data/materialsLocations';
import { tanzaniaRegions, africaCountries } from '@/data/countries';
import { generateSwahiliSlugs } from '@/data/swahili';
import { govPages } from '@/data/government/pages';
import { checklists } from '@/data/government/links';
import { allArticles } from '@/data/knowledge/articles';

const projectTypes = [
  'apartment-concrete-supply', 'commercial-concrete-supply', 'industrial-concrete-supply',
  'warehouse-concrete-supply', 'hotel-concrete-supply', 'hospital-concrete-supply',
  'school-concrete-supply', 'infrastructure-concrete-supply',
];

const allMaterialsLocations = [...darEsSalaamLocations, ...zanzibarLocations, ...extraLocations];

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

const toolRoutes = [
  '/tools',
  '/tools/concrete-calculator',
  '/tools/block-calculator',
  '/tools/sand-calculator',
  '/tools/aggregate-calculator',
  '/tools/tile-calculator',
  '/tools/paint-calculator',
  '/tools/material-estimator',
  '/tools/cost-calculator',
  '/tools/boq-generator',
];

const equipmentRoutes = [
  '/equipment',
  '/equipment/rent',
  '/equipment/buy',
  '/equipment/rent-to-own',
  '/equipment/list-equipment',
  '/equipment/excavator',
  '/equipment/concrete-pump',
  '/equipment/dump-truck',
  '/equipment/wheel-loader',
  '/equipment/bulldozer',
  '/equipment/mobile-crane',
];

const blogRoutes = [
  '/blog',
  '/blog/aggregate-sizes-guide',
  '/blog/building-construction-costs-tanzania',
  '/blog/c25-vs-c30-concrete',
  '/blog/commercial-construction-guide',
  '/blog/concrete-price-guide-tanzania',
  '/blog/concrete-pump-guide',
  '/blog/foundation-concrete-guide',
  '/blog/hotel-construction-zanzibar',
  '/blog/how-concrete-is-delivered',
  '/blog/industrial-construction-tanzania',
  '/blog/infrastructure-construction-guide',
  '/blog/ready-mix-concrete-for-apartments',
  '/blog/road-construction-materials-guide',
  '/blog/what-is-ready-mix-concrete',
];

const projectRoutes = [
  '/projects',
  '/projects/hotel-verde-zanzibar',
  '/projects/vijana-towers',
  '/projects/viva-towers',
];

const resourceRoutes = [
  '/resources',
  '/resources/guides',
  '/resources/checklists',
  '/resources/templates',
  '/resources/boq-samples',
  '/resources/forms',
  '/resources/downloads',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '',
    '/get-quote',
    '/about',
    '/contact',
    '/faq',
    '/major-projects',
    '/mining-investment',
    '/news',
    '/directory',
    '/learn',
    '/commercial-construction',
    '/infrastructure-construction',
  ];

  // Stable last-modified date updated when site content/structure changes.
  const lastModified = new Date('2026-12-26');

  const mainEntries: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${siteUrl}${page}`,
    lastModified,
    changeFrequency: page === '' ? ('weekly' as const) : ('monthly' as const),
    priority: page === '' ? 1.0 : 0.8,
  }));

  const catalogueEntries: MetadataRoute.Sitemap = [
    catalogueUrl,
    ...catalogue.map((p) => `${catalogueUrl}/${p.slug}`),
  ].map((url) => ({
    url,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const toolEntries: MetadataRoute.Sitemap = toolRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: route === '/tools/concrete-calculator' ? 0.9 : 0.8,
  }));

  const equipmentEntries: MetadataRoute.Sitemap = equipmentRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: route === '/equipment' ? 0.8 : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: route === '/blog' ? 0.8 : 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = projectRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const resourceEntries: MetadataRoute.Sitemap = resourceRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const materialsEntries: MetadataRoute.Sitemap = materialsServices.flatMap((s) =>
    allMaterialsLocations.map((l) => ({
      url: `${siteUrl}/${s.slug}-${l.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  const tzConstructionEntries: MetadataRoute.Sitemap = constructionServices.flatMap((s) =>
    tanzaniaRegions.map((r) => ({
      url: `${siteUrl}/${s.slug}-${r.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  const africaConstructionEntries: MetadataRoute.Sitemap = constructionServices.flatMap((s) =>
    africaCountries
      .filter((c) => c.slug !== 'tanzania')
      .map((c) => ({
        url: `${siteUrl}/${s.slug}-${c.slug}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }))
  );

  const areaEntries: MetadataRoute.Sitemap = [];
  for (const area of areas) {
    areaEntries.push({ url: `${siteUrl}/ready-mix-concrete-${area.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.7 });
    areaEntries.push({ url: `${siteUrl}/concrete-supplier-${area.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.6 });
    areaEntries.push({ url: `${siteUrl}/concrete-pump-${area.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.6 });
  }

  const gradeEntries: MetadataRoute.Sitemap = concreteGrades.map((g) => ({
    url: `${siteUrl}/c${g.grade.toLowerCase()}-concrete-dar-es-salaam`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const projectTypeEntries: MetadataRoute.Sitemap = projectTypes.map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const overviewEntries: MetadataRoute.Sitemap = [
    'gravel-supplier-dar-es-salaam', 'crushed-stone-supplier-dar-es-salaam',
    'road-construction-materials', 'kokoto-supplier-dar-es-salaam',
    'construction-materials-dar-es-salaam',
    'government-projects-tanzania', 'turnkey-construction-tanzania',
    'construction-company-east-africa', 'commercial-construction-east-africa',
    'infrastructure-projects-east-africa',
  ].map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const swahiliSlugs = generateSwahiliSlugs();
  const swahiliEntries: MetadataRoute.Sitemap = swahiliSlugs.map((slug) => ({
    url: `${siteUrl}/sw/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const governmentEntries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/government`, lastModified, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${siteUrl}/government/official-resources`, lastModified, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...govPages.map((p) => ({ url: `${siteUrl}/government/${p.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...checklists.map((c) => ({ url: `${siteUrl}/government/checklist-${c.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];

  const productEntries: MetadataRoute.Sitemap = productPages.map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const locationEntries: MetadataRoute.Sitemap = locationPages.map((slug) => ({
    url: `${siteUrl}/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const learnEntries: MetadataRoute.Sitemap = allArticles.map((a) => ({
    url: `${siteUrl}/learn/${a.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Deduplicate by URL while preserving highest-priority entry.
  const deduped = new Map<string, MetadataRoute.Sitemap[number]>();
  const allEntries: MetadataRoute.Sitemap = [
    ...mainEntries,
    ...catalogueEntries,
    ...toolEntries,
    ...equipmentEntries,
    ...blogEntries,
    ...projectEntries,
    ...resourceEntries,
    ...productEntries,
    ...locationEntries,
    ...areaEntries,
    ...gradeEntries,
    ...projectTypeEntries,
    ...overviewEntries,
    ...materialsEntries,
    ...tzConstructionEntries,
    ...africaConstructionEntries,
    ...swahiliEntries,
    ...governmentEntries,
    ...learnEntries,
  ];

  for (const entry of allEntries) {
    const existing = deduped.get(entry.url);
    if (!existing || (entry.priority ?? 0) > (existing.priority ?? 0)) {
      deduped.set(entry.url, entry);
    }
  }

  return Array.from(deduped.values());
}
