"""Validate Next.js build output, not live ranking or browser rendering."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path('.next/server/app')
BASE = 'https://materials.tanzibaba.com'
NS = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9', 'x': 'http://www.w3.org/1999/xhtml'}
REVISION = '2026-12-25'

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.canonicals, self.alternates, self.schemas = [], {}, []
        self.h1 = self.tables = 0
        self.dates, self.robots, self.lang = [], [], []
        self.json_buf = None
        self.feed(path.read_text())
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and a.get('rel') == 'canonical': self.canonicals.append(a.get('href'))
        if tag == 'link' and a.get('rel') == 'alternate' and a.get('hreflang'): self.alternates[a['hreflang']] = a['href']
        if tag == 'h1': self.h1 += 1
        if tag == 'table': self.tables += 1
        if tag == 'time': self.dates.append(a.get('datetime'))
        if tag == 'meta' and a.get('name') == 'robots': self.robots.append(a.get('content', ''))
        if tag in ('html','main') and a.get('lang'): self.lang.append(a['lang'])
        if tag == 'script' and a.get('type') == 'application/ld+json': self.json_buf = ''
    def handle_data(self, data):
        if self.json_buf is not None: self.json_buf += data
    def handle_endtag(self, tag):
        if tag == 'script' and self.json_buf is not None:
            self.schemas.append(json.loads(self.json_buf))
            self.json_buf = None

def norm(u): return u.rstrip('/')
def page_path(url):
    path = url.removeprefix(BASE).strip('/') or 'index'
    return ROOT / (path + '.html')

errors, warnings, stats = [], [], Counter()
root = ET.parse(ROOT / 'sitemap.xml.body').getroot()
entries = root.findall('s:url', NS)
urls = [e.findtext('s:loc', namespaces=NS) for e in entries]
if len(urls) != len(set(urls)): errors.append('Duplicate sitemap URLs')
pages = {}
for url in urls:
    path = page_path(url)
    if not path.exists():
        errors.append(f'No static HTML: {url}')
        continue
    try: p = pages[url] = Page(path)
    except Exception as e:
        errors.append(f'HTML/JSON-LD parse failed {url}: {e}')
        continue
    if len(p.canonicals) != 1 or norm(p.canonicals[0]) != norm(url): errors.append(f'Non-self canonical: {url}: {p.canonicals}')
    if any('noindex' in x for x in p.robots): errors.append(f'Noindex in sitemap: {url}')
    if p.h1 != 1: warnings.append(f'Legacy H1 count {p.h1}: {url}')
    stats['sitemap_html_checked'] += 1
    stats['jsonld_scripts_parsed'] += len(p.schemas)
for e in entries:
    url = e.findtext('s:loc', namespaces=NS)
    p = pages.get(url)
    if not p: continue
    alternates = {a.attrib['hreflang']:a.attrib['href'] for a in e.findall('x:link', NS)}
    if alternates:
        stats['sitemap_alternate_sets'] += 1
        for lang, href in alternates.items():
            if p.alternates.get(lang) != href: errors.append(f'HTML/sitemap alternate mismatch {url}: {lang}: {href} versus {p.alternates.get(lang)}')
            target = pages.get(href)
            if not target or target.alternates.get('en') != alternates.get('en') or target.alternates.get('sw') != alternates.get('sw'): errors.append(f'Nonreciprocal/missing alternate {url}: {href}')
for url,p in pages.items():
    if url == BASE + '/products' or url.startswith(BASE + '/products/') or url == BASE + '/sw/vifaa-vya-ujenzi':
        if p.tables < 1 or p.h1 != 1: errors.append(f'Priority HTML table/heading missing {url}')
        if REVISION not in p.dates: errors.append(f'Visible revision missing {url}')
        if not any(n.get('dateModified') == REVISION for s in p.schemas for n in s.get('@graph', []) if isinstance(n,dict)): errors.append(f'Schema revision missing {url}')
        stats['priority_pages_checked'] += 1
robots = (ROOT / 'robots.txt.body').read_text()
for bot in ('OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-Web','Claude-SearchBot','Claude-User','PerplexityBot','Google-Extended','Googlebot'):
    if not re.search(r'User-Agent: '+re.escape(bot)+r'\s+Allow: /', robots, flags=re.I): errors.append(f'Robots allow missing {bot}')
for path in ('/admin','/dashboard','/api/','/quote/','/login','/register'):
    if f'Disallow: {path}' not in robots: errors.append(f'Robots restriction missing {path}')
manifest = json.loads(Path('.next/routes-manifest.json').read_text())
ward_redirects = [x for x in manifest.get('redirects', []) if x.get('source','').startswith('/ready-mix-concrete-') and x.get('destination') == '/ready-mix-concrete-dar-es-salaam']
if len(ward_redirects) != 46 or any(x.get('statusCode') != 307 for x in ward_redirects):
    errors.append('Expected 46 explicit reversible 307 legacy ward redirects')
stats['legacy_http_redirects'] = len(ward_redirects)
catalogue = json.loads((ROOT / 'products/catalogue.json.body').read_text())
if len(catalogue['products']) != 10: errors.append('Public catalogue must contain 10 products')
for product in catalogue['products']:
    if not product['quotation'].startswith(BASE + '/products/') or 'price' in product: errors.append('Malformed / overclaimed quote entry')
print(json.dumps({'unique_sitemap_urls':len(set(urls)),'stats':stats,'errors':errors,'legacy_warnings':len(warnings),'warning_examples':warnings[:8]},indent=2))
sys.exit(bool(errors))
