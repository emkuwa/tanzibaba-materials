import { catalogue } from './productCatalogue';

import { availability } from './businessFacts';
export { business, catalogueRevision, availability, quoteNeeds } from './businessFacts';

type BuyerGuide = { answer: string; costUp: string; costDown: string; comparison: string; checks: string[] };
export const buyerGuides: Record<string, BuyerGuide> = {
  'reinforcement-steel-bars': {
    answer: 'Tanzibaba accepts reinforcement bar enquiries by diameter and quantity for engineer-designed reinforced concrete in Tanzania. A delivered quote depends on bar grade, length, mass, documents and site access.',
    costUp: 'Small mixed-diameter orders, special lengths, additional handling and remote delivery can increase the delivered cost.',
    costDown: 'Send a consolidated bar bending schedule and compare quotes using the same grade, length and measured mass.',
    comparison: 'Buying by tonne suits larger scheduled orders; buying by bar can suit a small exact cutting list. Compare the total required mass and verify length and grade rather than treating piece prices as equivalent.',
    checks: ['Provide the bar bending schedule.', 'Confirm exact steel grade and bar length.', 'Request mill documentation and check mass tolerance.'],
  },
  'hdpe-pipes': {
    answer: 'Tanzibaba accepts PE100 HDPE pipe enquiries for specified water and irrigation systems in Tanzania. Delivered pricing depends on outside diameter, pressure class, length, fittings and delivery requirements.',
    costUp: 'Higher specified wall thickness, fittings, specialised joining and awkward transport can raise system cost.',
    costDown: 'Supply the route length, engineering specification and fittings list together; compare complete installed-system requirements.',
    comparison: 'HDPE can suit routes requiring flexibility or welded joints. Rigid PVC-U may suit straight runs with an appropriate joint design. Neither is automatically better; compare design pressure, surge, temperature, installation and repairs.',
    checks: ['Confirm outside diameter, PN and SDR.', 'Specify operating pressure and surge conditions.', 'Include joints and fittings in the bill of materials.'],
  },
  'pvc-pressure-pipes': {
    answer: 'Tanzibaba accepts PVC-U pressure pipe enquiries for specified water systems in Tanzania. Quote inputs include outside diameter, pressure class, length and joint type.',
    costUp: 'Higher specified pressure classes, fittings, special lengths and transport restrictions can increase costs.',
    costDown: 'Consolidate lengths and fittings and request a like-for-like system quote.',
    comparison: 'PVC-U may suit a rigid pipe layout; HDPE may suit flexible routes or welded joints. Confirm the engineering design, joint method, installation conditions and pressure before choosing.',
    checks: ['Confirm PN, diameter and wall thickness.', 'Specify solvent or ring joint requirements.', 'Check fitting compatibility and documentation.'],
  },
  'borehole-casing-screen-pipes': {
    answer: 'Tanzibaba accepts borehole casing and screen pipe enquiries for groundwater well construction. Pricing depends on the well design, nominal size, screen or casing type, length and required documents.',
    costUp: 'Special screen slots, joints, depth-related strength requirements and separate deliveries can raise cost.',
    costDown: 'Send the drilling contractor’s casing and screen schedule together for comparable quotes.',
    comparison: 'Solid casing supports and isolates specified intervals, while screen sections allow water entry at designed intervals. These are complementary parts, not interchangeable alternatives.',
    checks: ['Request the borehole design from the drilling contractor.', 'Confirm screen slot size and intervals.', 'Confirm wall thickness and joint dimensions.'],
  },
  'water-storage-tanks': {
    answer: 'Tanzibaba accepts water tank enquiries in nominal capacities from 200 to 10,000 litres. The delivered quote depends on capacity, configuration, fittings, intended use and access.',
    costUp: 'Larger tank dimensions, special fittings, restricted access and additional unloading can affect cost.',
    costDown: 'Confirm usable capacity, installation footprint and access before comparing tank sizes and delivery.',
    comparison: 'One larger tank can simplify connections when access and base design permit; several smaller tanks may suit restricted access or staged storage. Check the installed system and intended water use.',
    checks: ['Confirm required usable storage.', 'Check base, dimensions and delivery access.', 'Request material documentation appropriate to intended use.'],
  },
  'gypsum-boards': {
    answer: 'Tanzibaba accepts gypsum board enquiries for specified interior walls, linings and ceilings. The quote depends on board dimensions, quantity, system requirements, documents and delivery.',
    costUp: 'Special moisture, acoustic or fire-performance requirements, handling and delivery may raise cost.',
    costDown: 'Measure sheet quantities against the layout, include an appropriate waste allowance and consolidate delivery.',
    comparison: 'Gypsum board is typically selected for interior lining systems; plywood may suit specified formwork or other designed panel uses. Do not substitute either for a required tested assembly.',
    checks: ['Confirm thickness and edge type.', 'Check required system performance documentation.', 'Protect sheets from moisture and transport damage.'],
  },
  'marine-plywood-boards': {
    answer: 'Tanzibaba accepts marine plywood and formwork board enquiries by sheet thickness and quantity. Delivered pricing depends on board specification, finish, required documentation and transport.',
    costUp: 'Specified bond or face quality, thickness, small orders and special handling may increase cost.',
    costDown: 'Plan sheet cutting and reuse based on the approved formwork design; compare equivalent board grades.',
    comparison: 'Plywood may suit specified formwork; gypsum board is intended for compatible interior lining systems. For formwork compare support spacing, condition, finish and documented suitability rather than relying on the marine label.',
    checks: ['Confirm thickness and sheet size.', 'Confirm core, bond class and finish.', 'Check formwork design and reuse requirements.'],
  },
  'aggregate-grading': {
    answer: 'Tanzibaba accepts crushed stone, chippings, stone dust and crushed rock road base enquiries in Tanzania. Delivered cost depends on grading, quantity, measured unit, source and transport.',
    costUp: 'Special grading or testing, small loads, longer haul distances and difficult unloading may increase delivered cost.',
    costDown: 'Consolidate compatible loads and compare quotes on the same measurement and moisture basis.',
    comparison: 'Coarse aggregate may be specified for concrete, while crushed rock road base and fines serve different civil works requirements. A lower price is not a suitable substitute for the prescribed sieve grading.',
    checks: ['Confirm sieve grading and intended application.', 'Agree tonnes or cubic metres and measurement basis.', 'Confirm delivery access and required test documents.'],
  },
  'concrete-grades-special-mixes': {
    answer: 'Tanzibaba accepts ready-mix concrete enquiries for project-specified grades C10–C55 and special mixes in Tanzania. Delivered price depends on the approved mix, volume, location, pump requirement and pour schedule.',
    costUp: 'Higher specified strength or special mix requirements, smaller loads, pumping, difficult access and waiting time can increase costs.',
    costDown: 'Provide the approved mix specification and measured volume, coordinate pour readiness and compare equivalent delivered quotes including pumping and VAT.',
    comparison: 'Ready-mix can suit larger or continuous pours with planned delivery; site mixing may suit small or remote works when the engineer permits it and quality control is feasible. A higher grade is not automatically more suitable; use the approved design.',
    checks: ['Confirm grade, strength definition and slump with the engineer.', 'Provide volume and scheduled pour rate.', 'Confirm mixer access, pump needs and testing arrangements.'],
  },
  'concrete-pumping': {
    answer: 'Tanzibaba accepts boom and line pump enquiries for planned concrete placement. The quote depends on reach, concrete volume, site access, setup and pour duration.',
    costUp: 'Greater reach, restricted setup, additional lines, waiting and longer pour duration can affect cost.',
    costDown: 'Share a site plan, access dimensions and pour schedule early; coordinate deliveries and pump setup.',
    comparison: 'A boom pump may suit a placement accessible by its articulated boom. A line pump may suit routes that require a hose or pipe line. Direct mixer discharge may be preferable when practical and approved.',
    checks: ['Provide horizontal and vertical reach.', 'Confirm suitable setup space and access.', 'Confirm mix compatibility, pour schedule and responsibility for cleaning.'],
  },
};

export function productGuide(slug: string): BuyerGuide {
  const guide = buyerGuides[slug];
  if (!guide) throw new Error('Missing buyer guide for ' + slug);
  return guide;
}

// Public knowledge is deliberately limited to documented nominal specs and inquiry terms.
export const knowledgeCatalogue = catalogue.map(p => ({
  id: p.slug, name: p.name, category: p.group, specifications: p.specs,
  options: p.options, units: p.units, application: p.application,
  confirm: p.confirmation, guide: productGuide(p.slug), image: '/images/catalogue/' + p.slug + '.webp',
  quotation: '/products/' + p.slug + '#quotation', availability,
}));
