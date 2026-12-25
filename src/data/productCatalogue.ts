// Nominal sizes transcribed from the supplied manufacturing profile and brochure.
// Availability, compliance documents, design suitability and commercial terms must be confirmed per order.
export type Option = { label: string; values: string[] };
export type CatalogueProduct = {
  imageAlt: string;
  slug: string; name: string; group: string; description: string;
  specs: [string, string][]; options: Option[]; units: string[];
  application: string; confirmation: string; related?: string;
  pressureBySize?: Record<string, string[]>; service?: boolean;
};
const mm = (sizes: number[]) => sizes.map(n => `${n} mm`);
const pn = (classes: number[]) => classes.map(n => `PN ${n}`);
const hdpeSizes = [16,20,25,32,40,50,63,75,90,110,125,140,160,180,200,225,250,280,315,355,400,450,500,560,630];
const hdpePressure = Object.fromEntries(hdpeSizes.map(n => [`${n} mm`, pn(n === 16 ? [32] : [4,5,6,8,10,12.5,16,20,25,32].filter(p => p >= (n <= 40 ? 8 : n === 50 ? 6 : 4) && (n < 450 || p <= 25)))]));
const pvcSizes = [20,25,32,40,50,63,75,90,110,125,140,160,200];
const pvcPressure = Object.fromEntries(pvcSizes.map(n => [`${n} mm`, pn(n === 20 ? [16,20] : n === 25 ? [12.5,16,20] : n === 32 || n === 50 ? [8,10,12.5,16,20] : [6,8,10,12.5,16,20])]));
const grades = [10,15,20,25,30,35,40,45,50,55].map(n => `C${n}`);
export const catalogue: CatalogueProduct[] = [
  {
    slug: 'reinforcement-steel-bars', imageAlt: 'Illustration of bundled ribbed steel reinforcement bars', name: 'Reinforcement steel bars', group: 'Steel',
    description: 'High-strength deformed reinforcement bars for reinforced concrete projects in Tanzania.',
    specs: [['Nominal diameters', '8, 10, 12, 16, 20, 25 and 32 mm'], ['Grade requested', '500-grade reinforcement; verify exact grade designation and mill documentation']],
    options: [{label:'Bar diameter', values:mm([8,10,12,16,20,25,32])}], units:['tonnes','bars'],
    application:'Reinforced concrete foundations, columns, slabs and beams as specified by the structural engineer.',
    confirmation:'Confirm bar length, exact grade, ductility class, mass tolerance and mill test documentation against the project specification.'
  },
  {
    slug:'hdpe-pipes', imageAlt: 'Illustration of stacked black HDPE pressure pipes with blue stripes', name:'HDPE PE100 pressure pipes', group:'Pipes & water storage',
    description:'PE100 high-density polyethylene pressure pipes for water networks, irrigation and specified industrial pipelines.',
    specs:[['Material','PE100 HDPE'],['Nominal pipe diameter','16–630 mm'],['Pressure classes','PN 4–32, depending on diameter'],['Brochure size labels','¾, 1, 2, 3, 4, 6 and 8 inches (confirm outside diameter; not direct conversions)']],
    options:[{label:'Outside diameter',values:mm(hdpeSizes)},{label:'Pressure class',values:pn([4,5,6,8,10,12.5,16,20,25,32])}], pressureBySize:hdpePressure, units:['metres','lengths','coils'],
    application:'Water distribution, irrigation and industrial conveyance where the engineer specifies the pipe system.',
    confirmation:'Confirm SDR, actual outside diameter, pressure rating at operating conditions, length, joining method and fittings.'
  },
  {
    slug:'pvc-pressure-pipes', imageAlt: 'Illustration of straight rigid PVC-U pressure pipes', name:'PVC-U pressure pipes', group:'Pipes & water storage',
    description:'Unplasticised PVC pressure pipes for specified pumping and gravity water systems.',
    specs:[['Outside diameter','20–200 mm'],['Pressure classes','PN 6, 8, 10, 12.5, 16 and 20 (size dependent)'],['Nominal length','6 m; 5.8 m container length on request'],['Joint options','Solvent cement or rubber ring, depending on size']],
    options:[{label:'Outside diameter',values:mm(pvcSizes)},{label:'Pressure class',values:pn([6,8,10,12.5,16,20])},{label:'Length',values:['6 m','5.8 m (confirm)']}], pressureBySize:pvcPressure, units:['metres','lengths'],
    application:'Pressure water distribution and irrigation systems designed for PVC-U.',
    confirmation:'Confirm wall thickness, joint type, fittings, design pressure and required conformity documentation.'
  },
  {
    slug:'borehole-casing-screen-pipes', imageAlt: 'Illustration of borehole casing and slotted well-screen pipes', name:'Borehole casing & screen pipes', group:'Pipes & water storage',
    description:'Borehole casing and screened pipe options for groundwater well construction.',
    specs:[['Nominal sizes','113, 125, 165 and 200 mm (confirm exact dimensions)'],['Types','Casing and screen; special flush-fitting options for 165 and 200 mm'],['Special nominal length','6 m for 165 and 200 mm flush-fitting options']],
    options:[{label:'Type',values:['Casing','Screen']},{label:'Nominal diameter',values:mm([113,125,165,200])}], units:['metres','lengths'],
    application:'Well construction according to borehole design and hydrogeological requirements.',
    confirmation:'Confirm depth, wall thickness, slot size, joint dimensions, collapse resistance and actual outside diameter.'
  },
  {
    slug:'water-storage-tanks', imageAlt: 'Illustration of ribbed vertical polyethylene water storage tanks', name:'Water storage tanks', group:'Pipes & water storage',
    description:'Water storage tank capacity options for residential, commercial and construction project procurement.',
    specs:[['Nominal capacities','200, 500, 1,000, 1,500, 2,000, 3,000, 4,000, 5,000, 7,000 and 10,000 litres']],
    options:[{label:'Tank capacity',values:[200,500,1000,1500,2000,3000,4000,5000,7000,10000].map(n=>`${n.toLocaleString('en-US')} L`)}], units:['tanks'],
    application:'Water storage where tank configuration and intended water use are confirmed.',
    confirmation:'Confirm dimensions, fittings, installation base, material documentation, intended water use and delivery access.'
  },
  {
    slug:'gypsum-boards', imageAlt: 'Illustration of stacked gypsum boards with pale paper facing', name:'Gypsum boards', group:'Building boards',
    description:'Gypsum boards for specified interior wall, ceiling and partition systems.',
    specs:[['Nominal sheet size','9 × 1220 × 2440 mm'],['Nominal sheet weight','19.2–19.5 kg']],
    options:[{label:'Sheet size',values:['9 × 1220 × 2440 mm']}], units:['sheets'],
    application:'Interior partitions, wall linings and suspended ceiling systems as designed.',
    confirmation:'Confirm edge type, installation system and any fire, moisture or acoustic performance requirements. No performance certification is implied.'
  },
  {
    slug:'marine-plywood-boards', imageAlt: 'Illustration of stacked marine plywood sheets with layered edges', name:'Marine plywood boards', group:'Building boards',
    description:'Marine board and plywood sheet options for construction and specified formwork applications.',
    specs:[['Nominal sheet dimensions','1220 × 2440 mm'],['Thickness','12 or 18 mm'],['Nominal 18 mm sheet weight','34 kg']],
    options:[{label:'Thickness',values:mm([12,18])}], units:['sheets'],
    application:'Formwork and other specified construction applications where the board grade and exposure requirements are confirmed.',
    confirmation:'Confirm face finish, bond classification, core composition, allowable loads, coating and reuse requirements before purchase.'
  },
  {
    slug:'aggregate-grading', imageAlt: 'Illustration of crushed stone aggregate and fines in different gradings', name:'Crushed aggregates & road base grading', group:'Concrete & aggregates',
    description:'Nominal crushed stone, chippings, stone dust and crushed rock road base grading options for concrete and civil works.',
    specs:[['Crushed stone','10–20, 20–28, 20–40 or 28–40 mm (confirm grading)'],['Chippings','5–10 mm'],['Stone dust','0–5 mm'],['Crushed rock road base (CRR)','20, 25 or 32 mm nominal'],['Other','VSI material on specification']],
    options:[{label:'Material / grading',values:['Crushed stone 10–20 mm','Crushed stone 20–28 mm','Crushed stone 20–40 mm','Crushed stone 28–40 mm','Chippings 5–10 mm','Stone dust 0–5 mm','CRR 20 mm','CRR 25 mm','CRR 32 mm','VSI material (specify grading)']}], units:['tonnes','m³'],
    application:'Concrete aggregates, road base and civil works subject to the project grading and material specification.',
    confirmation:'The supplied references differ on the coarse fraction (20–40 vs 28–40 mm). Confirm the required sieve analysis, grading, source and moisture basis before ordering.',
    related:'/aggregates-supplier-dar-es-salaam'
  },
  {
    slug:'concrete-grades-special-mixes', imageAlt: 'Illustration of fresh ready-mix concrete being placed from a mixer chute', name:'Ready-mix concrete grades & special mixes', group:'Concrete & aggregates',
    description:'Ready-mix grade and special mix enquiries, including C55 and project-specific concrete requirements.',
    specs:[['Nominal grades','C10, C15, C20, C25, C30, C35, C40, C45, C50, C55'],['Special mixes','Rapid-hardening, low-shrinkage/crack-resistant, self-consolidating (SCC), architectural and pervious concrete enquiries']],
    options:[{label:'Grade',values:[...grades,'Engineer to specify']},{label:'Mix requirement',values:['Standard','Rapid-hardening','Low-shrinkage / crack-resistant','Self-consolidating (SCC)','Architectural','Pervious (confirm)']},{label:'Pumping',values:['Not requested','Boom pump','Line pump','Advise on pump']}], units:['m³'],
    application:'Structural and non-structural placements, foundations, piling and slabs as specified by the project engineer.',
    confirmation:'Confirm strength definition, mix design, slump, exposure class, aggregate size, pour schedule and testing requirements. C55 and special mixes require individual quotation.',
    related:'/ready-mix-concrete-dar-es-salaam'
  },
  {
    slug:'concrete-pumping', imageAlt: 'Illustration of a truck-mounted concrete boom pump at a construction site', name:'Concrete pumping enquiries', group:'Concrete & aggregates', service:true,
    description:'Boom and line pump quotation requests for concrete placement at construction sites.',
    specs:[['Pump types','Boom pump and line pump'],['Quotation basis','Concrete volume, reach, height, access and pour duration']],
    options:[{label:'Pump type',values:['Boom pump','Line pump','Advise on pump']}], units:['m³ of concrete'],
    application:'Concrete delivery to placement points where direct mixer discharge is not suitable.',
    confirmation:'Confirm horizontal and vertical reach, safe setup, site access, concrete mix, pour volume and schedule.',
    related:'/equipment/concrete-pump'
  }
];
export const catalogueGroups = Array.from(new Set(catalogue.map(p=>p.group)));
export const catalogueUrl = 'https://materials.tanzibaba.com/products';
export const catalogueNotice = 'Specifications are nominal reference options, not a stock or compliance guarantee. Price, availability, delivery and required documentation are confirmed in your quotation.';

export const catalogueImage = (product: CatalogueProduct) => `/images/catalogue/${product.slug}.webp`;
export const catalogueImageNotice = 'AI-generated product illustration; actual appearance, dimensions and availability may vary.';
