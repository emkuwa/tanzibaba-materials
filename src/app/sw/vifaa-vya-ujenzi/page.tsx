import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { catalogueRevision, business } from '@/data/businessFacts';
const url = business.url + '/sw/vifaa-vya-ujenzi';
const en = business.url + '/products';
const title = 'Vifaa vya ujenzi Tanzania — aina, vipimo na bei kwa quotation';
const description = 'Linganisha nondo, mabomba, matenki, gypsum, plywood, kokoto na zege tayari; omba bei ya vifaa vya ujenzi kwa eneo la mradi.';
export const metadata: Metadata = { title, description, alternates:{canonical:url,languages:{en,sw:url,'x-default':en}},openGraph:{title,description,url,locale:'sw_TZ',type:'website'} };
const products = [
  ['reinforcement-steel-bars','Nondo za ujenzi','Kipenyo cha 8, 10, 12, 16, 20, 25 au 32 mm; thibitisha daraja, urefu na nyaraka.'],
  ['hdpe-pipes','Mabomba ya HDPE PE100','Kipenyo cha nje 16–630 mm, PN 4–32 kutegemea kipenyo; thibitisha SDR na viungio.'],
  ['pvc-pressure-pipes','Mabomba ya PVC-U','Kipenyo cha nje 20–200 mm; PN 6–20 kutegemea kipenyo; thibitisha aina ya kiungio.'],
  ['borehole-casing-screen-pipes','Mabomba ya visima','Casing na screen, vipimo vya 113, 125, 165 na 200 mm; thibitisha muundo wa kisima.'],
  ['water-storage-tanks','Matenki ya maji','Ujazo wa nominal lita 200–10,000; thibitisha vipimo na matumizi ya maji.'],
  ['gypsum-boards','Bodi za gypsum','9 × 1220 × 2440 mm; thibitisha mfumo wa ufungaji na mahitaji ya kiufundi.'],
  ['marine-plywood-boards','Marine plywood','1220 × 2440 mm, unene 12 au 18 mm; thibitisha daraja la bodi na matumizi ya formwork.'],
  ['aggregate-grading','Kokoto, vumbi la kokoto na road base','Kokoto 10–20, 20–28, 20–40 au 28–40 mm; chippings 5–10 mm na vumbi 0–5 mm. Thibitisha grading.'],
  ['concrete-grades-special-mixes','Zege tayari na special mixes','C10–C55 kwa maulizo; thibitisha mix design, slump na ratiba ya kumwaga zege.'],
  ['concrete-pumping','Huduma ya kupampu zege','Boom pump au line pump; thibitisha urefu, umbali, sehemu ya kusimamisha pump na ujazo.'],
] as const;
export default function SwCatalogue() {
  const schema = {'@context':'https://schema.org','@graph':[{'@type':'CollectionPage','@id':url+'#webpage',url,name:title,dateModified:catalogueRevision,inLanguage:'sw',isPartOf:{'@id':business.url+'/#website'},mainEntity:{'@id':url+'#list'}},{'@type':'ItemList','@id':url+'#list',itemListElement:products.map(([slug,name],i)=>({'@type':'ListItem',position:i+1,name,url:en+'/'+slug}))}]};
  return <><Navbar/><main lang="sw"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <section className="bg-gray-950 text-white py-14 md:py-20"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link href="/products" className="text-sm text-brand-300 underline" hrefLang="en">English catalogue</Link>
      <h1 className="text-3xl md:text-5xl font-extrabold mt-4 mb-4">Vifaa vya ujenzi Tanzania</h1>
      <p className="text-gray-300 text-lg max-w-3xl">Tanzibaba inapokea maombi ya bei ya vifaa vya ujenzi kutoka kwa wakandarasi na wanunuzi wa miradi Dar es Salaam, Zanzibar na Dodoma. Bei ya kukufikishia vifaa inategemea vipimo, kiasi, eneo, nyaraka na ratiba ya mradi.</p>
    </div></section>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <section><h2 className="text-2xl font-bold mb-3">Aina za vifaa na vipimo vya kuomba bei</h2><div className="overflow-x-auto border rounded-xl"><table className="w-full text-sm text-left"><caption className="sr-only">Orodha ya vifaa vya ujenzi</caption><thead className="bg-gray-100"><tr><th scope="col" className="p-3">Bidhaa</th><th scope="col" className="p-3">Vipimo vya nominal</th></tr></thead><tbody>
      {products.map(([slug,name,spec])=><tr key={slug} className="border-t"><th scope="row" className="p-3 align-top"><Link className="text-brand-700 underline" href={'/products/'+slug} hrefLang="en">{name} <span className="text-xs font-normal">(English)</span></Link></th><td className="p-3">{spec}</td></tr>)}</tbody></table></div><p className="text-gray-600 text-sm mt-3">Hivi ni vipimo vya marejeo, si uthibitisho wa stock au certification. Bei na nyaraka huthibitishwa kwa quotation.</p></section>
      <section><h2 className="text-xl font-bold mb-2">Bei ya vifaa vya ujenzi inategemea nini?</h2><p className="text-gray-700">Vipimo maalumu, umbali wa usafiri, oda ndogo, njia ngumu ya kufika site na huduma za kupakua zinaweza kuongeza gharama. Linganisha quotation zenye vipimo na kiasi sawa, bei ya kufikisha site, VAT na muda wa kuwasilisha.</p></section>
      <section><h2 className="text-xl font-bold mb-2">Taarifa za kuandaa quotation</h2><ul className="list-disc pl-5 text-gray-700 space-y-2"><li>Aina ya bidhaa na vipimo vilivyoidhinishwa na mhandisi au BOQ.</li><li>Kiasi na kipimo chake, kwa mfano tani, mita za ujazo, mita au vipande.</li><li>Eneo la mradi na njia ya kuingia au kupakua.</li><li>Tarehe inayohitajika na nyaraka za kiufundi.</li></ul></section>
      <section><h2 className="text-xl font-bold mb-2">Je, vifaa vinapatikana sasa?</h2><p className="text-gray-700">Stock na ratiba ya usafirishaji wa moja kwa moja hazijawekwa hapa. Thibitisha upatikanaji na tarehe kabla ya kuagiza.</p></section>
      <div className="flex flex-wrap gap-4 text-brand-700 font-semibold"><a href={business.whatsapp}>Omba quotation kupitia WhatsApp: {business.phone}</a><Link href="/get-quote" hrefLang="en">Kikokotoo cha bei (English)</Link></div>
      <p className="text-xs text-gray-500">Imesasishwa: <time dateTime={catalogueRevision}>25 Desemba 2026</time></p>
    </div></main><Footer/></>;
}
