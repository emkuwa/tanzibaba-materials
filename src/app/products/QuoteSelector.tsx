'use client';
import { useState, useRef, useEffect, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import type { CatalogueProduct } from '@/data/productCatalogue';
import { trackEvent } from '@/lib/analytics/events';
import { availability, business } from '@/data/businessFacts';

export default function QuoteSelector({ product }: {product: CatalogueProduct}) {
  const [values,setValues] = useState<Record<string,string>>({});
  const [quantity,setQuantity] = useState('');
  const [unit,setUnit] = useState(product.units[0]);
  const [location,setLocation] = useState('');
  const [date,setDate] = useState('');
  const [details,setDetails] = useState('');
  const started = useRef(false);
  const viewed = useRef(false);
  useEffect(() => {
    if (!viewed.current) {
      viewed.current = true;
      trackEvent('catalogue_product_view', {product:product.slug});
    }
  },[product.slug]);
  const start = () => {
    if (!started.current) {
      started.current = true;
      trackEvent('catalogue_quote_start',{product:product.slug});
    }
  };
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!Number.isFinite(Number(quantity)) || Number(quantity) <= 0 || !location.trim() || product.options.some(o=>!values[o.label])) return;
    if (product.pressureBySize && !product.pressureBySize[values['Outside diameter']]?.includes(values['Pressure class'])) return;
    const message = ['Hello Tanzibaba, I would like a quotation.','',`Product: ${product.name}`,...product.options.map(o=>`${o.label}: ${values[o.label]}`),`Quantity: ${quantity} ${unit}`,`Delivery location: ${location.trim()}`,date ? `Required date: ${date}` : '',details.trim() ? `Additional specifications: ${details.trim()}` : '', 'Please confirm availability, delivered price, VAT and required technical documents.'].filter(Boolean).join('\n');
    trackEvent('catalogue_whatsapp_quote_click',{product:product.slug,method:'whatsapp'});
    window.open(`https://wa.me/255716002790?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
  }
  const inputStyle='w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:ring-2 focus:ring-brand-500';
  return <form id="quotation" className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-5 md:p-7 shadow-sm space-y-4" onSubmit={submit} onFocus={start}>
    <h2 className="text-xl font-bold text-gray-900">Request a quotation</h2>
    <p className="text-sm text-gray-600">Select the specification and enter your delivery requirements.</p>
    {product.options.map(o=>{
      const pressure = o.label==='Pressure class' && product.pressureBySize;
      const options = pressure ? product.pressureBySize?.[values['Outside diameter']] || [] : o.values;
      return <label key={o.label} className="block text-sm font-medium text-gray-700">{o.label}
        <select required disabled={Boolean(pressure && !values['Outside diameter'])} className={inputStyle+' mt-1'} name={o.label} value={values[o.label]||''} onChange={e=>setValues(prev=>({...prev,[o.label]:e.target.value,...(o.label==='Outside diameter' && product.pressureBySize ? {'Pressure class':''}: {})}))}>
          <option value="">{pressure && !values['Outside diameter'] ? 'Select diameter first' : 'Select option'}</option>
          {options.map(v=><option key={v}>{v}</option>)}
        </select>
      </label>;
    })}
    <div className="grid grid-cols-2 gap-3">
      <label className="text-sm font-medium text-gray-700">Quantity<input name="quantity" required type="number" min="0.001" step="any" value={quantity} onChange={e=>setQuantity(e.target.value)} className={inputStyle+' mt-1'}/></label>
      <label className="text-sm font-medium text-gray-700">Unit<select name="unit" value={unit} onChange={e=>setUnit(e.target.value)} className={inputStyle+' mt-1'}>{product.units.map(u=><option key={u}>{u}</option>)}</select></label>
    </div>
    <label className="block text-sm font-medium text-gray-700">Delivery location / site<input name="deliveryLocation" required maxLength={180} value={location} onChange={e=>setLocation(e.target.value)} placeholder="Town, district or project site" className={inputStyle+' mt-1'}/></label>
    <label className="block text-sm font-medium text-gray-700">Required date (optional)<input name="requiredDate" type="date" value={date} onChange={e=>setDate(e.target.value)} className={inputStyle+' mt-1'}/></label>
    <label className="block text-sm font-medium text-gray-700">Technical details (optional)<textarea name="technicalDetails" maxLength={1000} rows={3} value={details} onChange={e=>setDetails(e.target.value)} placeholder={product.confirmation} className={inputStyle+' mt-1'}/></label>
    <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 hover:bg-green-800 text-white px-4 py-3 font-semibold" type="submit"><MessageCircle className="w-5 h-5"/> Request quote on WhatsApp</button>
    <p className="text-xs text-gray-500">Opens WhatsApp with your specification. Send the message there to complete the enquiry.</p><p className="text-xs text-gray-500">{availability}</p><p className="text-xs text-gray-600">Alternatively <a className="underline" href={business.whatsapp}>contact Tanzibaba on WhatsApp</a> with the product, specification, quantity and delivery site.</p>
  </form>;
}
