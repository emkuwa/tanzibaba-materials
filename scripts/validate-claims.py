"""Regression checks for the reviewed claims and reversible legacy project routes."""
from pathlib import Path
import json
from html.parser import HTMLParser
root=Path('.next/server/app')
class Text(HTMLParser):
    def __init__(self,path):
        super().__init__();self.parts=[];self.skip=0;self.feed(path.read_text())
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style'):self.skip+=1
    def handle_endtag(self,tag):
        if tag in ('script','style'):self.skip=max(0,self.skip-1)
    def handle_data(self,data):
        if not self.skip:self.parts.append(data)
def check(path,forbidden):
    text=' '.join(Text(root/path).parts).lower()
    for claim in forbidden:assert claim.lower() not in text, (path,claim)
check('index.html',['150+','80+','decades of experience','24/7 customer support','2–4 hours of order confirmation','same-day quotes'])
check('projects.html',['47,000','100% on-time','viva towers','vijana towers','hotel verde zanzibar'])
check('faq.html',['all our products are tested','we manufacture and deliver','our batching plants','within 2-4 hours'])
check('aggregates-supplier-dar-es-salaam.html',['our Lugoba crusher','our crushing operations'])
check('services/concrete-supplier-dar-es-salaam.html',['we own and operate','direct-from-plant pricing','quality guaranteed'])
manifest=json.loads(Path('.next/routes-manifest.json').read_text())
expected={'/projects/hotel-verde-zanzibar','/projects/viva-towers','/projects/vijana-towers'}
found={r['source'] for r in manifest['redirects'] if r.get('destination')=='/projects' and r.get('statusCode')==307}
assert found==expected,found
print('Reviewed homepage, project, FAQ, aggregates and concrete claims: PASS; 3 reversible project redirects: PASS')
