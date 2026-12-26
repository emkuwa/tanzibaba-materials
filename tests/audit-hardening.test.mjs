import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

describe('tanzibaba-materials security & hardening regressions', () => {
  it('GET /api/leads requires LEADS_ADMIN_SECRET and never writes to process.cwd() disk', () => {
    const src = read('src/app/api/leads/route.ts');
    assert.ok(src.includes('LEADS_ADMIN_SECRET'), 'must require LEADS_ADMIN_SECRET');
    assert.ok(src.includes('isValidAdminSecret'), 'must validate secret with constant-time helper');
    assert.ok(src.includes('isRateLimited'), 'must rate-limit POST /api/leads');
    assert.ok(src.includes('no-store'), 'must prevent caching of lead responses');
    assert.ok(!src.includes('writeFileSync'), 'must not write to read-only Vercel filesystem');
  });

  it('third-party routing & geocoding API proxies are rate-limited', () => {
    const priceSrc = read('src/app/api/concrete-price/route.ts');
    const locSrc = read('src/app/api/concrete-locations/route.ts');
    assert.ok(priceSrc.includes('isRateLimited'), 'concrete-price must be rate-limited');
    assert.ok(locSrc.includes('isRateLimited'), 'concrete-locations must be rate-limited');
  });

  it('next.config.js sets HSTS, CSP, X-Frame-Options, nosniff, and disables X-Powered-By', () => {
    const src = read('next.config.js');
    assert.ok(src.includes('poweredByHeader: false'), 'must disable X-Powered-By');
    assert.ok(src.includes('Strict-Transport-Security'), 'must set HSTS');
    assert.ok(src.includes('Content-Security-Policy'), 'must set CSP');
    assert.ok(src.includes('X-Frame-Options'), 'must set X-Frame-Options');
    assert.ok(src.includes('X-Content-Type-Options'), 'must set X-Content-Type-Options');
    assert.ok(src.includes('clarity.ms'), 'CSP must allow Microsoft Clarity');
    assert.ok(src.includes('tile.openstreetmap.org'), 'CSP must allow OpenStreetMap Leaflet tiles');
  });

  it('Clarity and GTM providers sanitize container IDs before script injection', () => {
    const clarity = read('src/lib/analytics/clarity.tsx');
    const gtm = read('src/lib/analytics/gtm.tsx');
    assert.ok(clarity.includes('/^[A-Za-z0-9_-]{6,40}$/'), 'clarity.tsx must validate ID regex');
    assert.ok(gtm.includes('/^GTM-[A-Z0-9]{4,16}$/i'), 'gtm.tsx must validate GTM container ID');
  });
});

describe('tanzibaba-materials conversion, navigation & SEO/AEO regressions', () => {
  it('LeadCaptureForm and ProjectQualificationForm properly encode WhatsApp URLs', () => {
    const leadForm = read('src/components/LeadCaptureForm.tsx');
    const qualForm = read('src/components/ProjectQualificationForm.tsx');
    assert.ok(leadForm.includes('encodeURIComponent'), 'LeadCaptureForm must encode WhatsApp text');
    assert.ok(leadForm.includes('noopener,noreferrer'), 'LeadCaptureForm must pass noopener,noreferrer');
    assert.ok(qualForm.includes('encodeURIComponent'), 'ProjectQualificationForm must encode WhatsApp text');
    assert.ok(qualForm.includes('noopener,noreferrer'), 'ProjectQualificationForm must pass noopener,noreferrer');
  });

  it('/get-quote has resilient /api/leads and WhatsApp fallback', () => {
    const src = read('src/app/get-quote/page.tsx');
    assert.ok(src.includes("fetch('/api/leads'"), 'get-quote must fall back to /api/leads');
    assert.ok(src.includes('buildWhatsAppQuoteUrl'), 'get-quote must generate WhatsApp fallback URL');
  });

  it('Navbar avoids duplicate dropdown keys and /resources/[category] handles all 6 categories', () => {
    const nav = read('src/components/Navbar.tsx');
    const resPage = read('src/app/resources/[category]/page.tsx');
    assert.ok(nav.includes('${child.href}-${child.label}'), 'Navbar must use composite keys');
    for (const slug of ['guides', 'checklists', 'templates', 'boq-samples', 'forms', 'downloads']) {
      assert.ok(resPage.includes(slug), `/resources/[category] must handle ${slug}`);
    }
  });

  it('Footer uses international +255716002790 tel links and noopener noreferrer', () => {
    const footer = read('src/components/Footer.tsx');
    assert.ok(!footer.includes('tel:0716002790'), 'Footer must not use local-only tel:0716002790');
    assert.ok(footer.includes('tel:+255716002790'), 'Footer must use tel:+255716002790');
    assert.ok(footer.includes('rel="noopener noreferrer"'), 'Footer WhatsApp link must include rel');
  });

  it('public/llms.txt exists, is concise (<15 KB), and points to canonical domain', () => {
    const llms = read('public/llms.txt');
    assert.ok(Buffer.byteLength(llms, 'utf8') < 15_000, 'llms.txt must stay concise (<15 KB)');
    assert.ok(llms.includes('https://materials.tanzibaba.com'), 'llms.txt must reference canonical domain');
    assert.ok(llms.includes('https://wa.me/255716002790'), 'llms.txt must include WhatsApp link');
  });

  it('sitemap.ts deduplicates entries and includes equipment, blog, mining-investment, tools, and resources', () => {
    const sitemap = read('src/app/sitemap.ts');
    assert.ok(sitemap.includes('new Map<string'), 'sitemap.ts must deduplicate entries');
    assert.ok(sitemap.includes('/mining-investment'), 'sitemap.ts must include /mining-investment');
    assert.ok(sitemap.includes('/equipment/excavator'), 'sitemap.ts must include equipment pages');
    assert.ok(sitemap.includes('/blog/concrete-price-guide-tanzania'), 'sitemap.ts must include blog guides');
    assert.ok(sitemap.includes('/tools/concrete-calculator'), 'sitemap.ts must include calculator tools');
    assert.ok(sitemap.includes('/resources/boq-samples'), 'sitemap.ts must include resource pages');
  });
});
