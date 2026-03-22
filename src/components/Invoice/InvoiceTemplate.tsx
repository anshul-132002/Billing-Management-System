import { forwardRef } from 'react';
import type { BillingItem, CustomerDetails, DiscountOption } from '../../types';

interface InvoiceTemplateProps {
  items: BillingItem[];
  customer: CustomerDetails;
  discount: DiscountOption;
  subtotal: number;
}

export const InvoiceTemplate = forwardRef<HTMLDivElement, InvoiceTemplateProps>(
  ({ items, customer, discount, subtotal }, ref) => {
    const discountAmount = (subtotal * discount) / 100;
    const finalTotal = subtotal - discountAmount;

    return (
      <div 
        ref={ref} 
        className="bg-white p-12 text-slate-900 min-h-[11in] w-[8.5in] mx-auto overflow-hidden print:p-8 font-sans"
        id="printable-invoice"
      >
        <div className="flex justify-between items-start mb-14">
          <div className="space-y-4">
            <div>
              <h1 className="text-5xl font-serif font-black tracking-tight text-slate-950 leading-none mb-2">
                Atul Stationery
              </h1>
              <div className="flex items-center gap-3 text-[11px] font-black text-slate-900 mb-2">
                <span className="bg-slate-100 px-2 py-0.5 rounded tracking-widest">+91 94258-65779</span>
                <span className="bg-slate-100 px-2 py-0.5 rounded tracking-widest">+91 70000-84692</span>
              </div>
              <div className="h-1.5 w-16 bg-slate-900 rounded-full" />
            </div>
            <div className="text-[11px] space-y-1 font-bold text-slate-600 uppercase tracking-[0.15em] leading-relaxed">
              <p className="border-l-2 border-slate-200 pl-3">Premium Paper Goods • Corporate Workspace Essentials</p>
              <p className="border-l-2 border-slate-200 pl-3 italic opacity-75 text-[9px]">Established 1995 • Quality Beyond Measure</p>
            </div>
          </div>
          
          <div className="text-right">
            <h2 className="text-4xl font-serif italic font-black text-slate-950 tracking-tight leading-none mb-6">Invoice</h2>
            <div className="inline-grid grid-cols-2 gap-x-6 gap-y-2 text-right border-t-2 border-slate-100 pt-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Statement No.</span>
              <span className="text-sm font-black text-slate-900 font-mono tracking-tighter">#{customer.billNumber}</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Issue Date</span>
              <span className="text-sm font-black text-slate-900 font-mono tracking-tighter">{new Date(customer.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Customer & Billing Info Grid */}
        <div className="grid grid-cols-2 gap-16 mb-20">
          <div className="relative">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 border-b border-slate-100 pb-2">Client Participant</h3>
            <div className="space-y-1.5">
              <p className="text-2xl font-serif font-black text-slate-950">{customer.name || 'Cash Customer'}</p>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">General Purchase Account</p>
            </div>
          </div>
          <div className="bg-slate-50/50 p-8 border-l-8 border-slate-900 rounded-r-2xl">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3">Electronic Record</h3>
            <p className="text-xs font-black text-slate-900 mb-1.5">Consolidated Billing Confirmation</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Verified Transaction Integrity</p>
            </div>
          </div>
        </div>

        {/* Table Area */}
        <div className="mb-12">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="py-3 px-4 text-left text-[9px] font-black uppercase tracking-[0.2em]">S.No</th>
                <th className="py-3 px-4 text-left text-[9px] font-black uppercase tracking-[0.2em]">Item Description</th>
                <th className="py-3 px-4 text-center text-[9px] font-black uppercase tracking-[0.2em]">Specifications</th>
                <th className="py-3 px-4 text-right text-[9px] font-black uppercase tracking-[0.2em]">Rate</th>
                <th className="py-3 px-4 text-center text-[9px] font-black uppercase tracking-[0.2em]">Qty</th>
                <th className="py-3 px-6 text-right text-[9px] font-black uppercase tracking-[0.2em]">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 border-b border-slate-200">
              {items.map((item, index) => (
                <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 text-[10px] font-bold text-slate-400 w-8">{index + 1}</td>
                  <td className="py-4 px-4">
                    <p className="text-[11px] font-black text-slate-900 uppercase">{item.name}</p>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-tighter">
                      {item.pageCount}P • {item.lineType}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-[10px] font-bold text-slate-600">₹{item.rate.toFixed(2)}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[11px] font-black text-slate-900">{item.quantity}</span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="text-[11px] font-black text-slate-900">₹{item.total.toFixed(2)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial Summary */}
        <div className="flex justify-end mb-20">
          <div className="w-72 space-y-2 p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex justify-between items-center px-2">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Base Amount</span>
              <span className="text-xs font-bold text-slate-900">₹{subtotal.toFixed(2)}</span>
            </div>
            
            {discount > 0 && (
              <div className="flex justify-between items-center px-2 py-1 bg-red-50 text-red-600 rounded">
                <span className="text-[9px] font-black uppercase tracking-widest">Promotional Disc ({discount}%)</span>
                <span className="text-xs font-black">- ₹{discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="h-px bg-slate-200 mx-2 my-2" />
            
            <div className="flex justify-between items-center px-2 pt-1">
              <span className="text-[11px] font-black text-slate-900 uppercase tracking-[0.1em]">Total Payable</span>
              <span className="text-2xl font-black text-slate-900 tracking-tighter leading-none">₹{finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer with Signature & T&C */}
        <div className="mt-auto grid grid-cols-12 gap-12 pt-10 border-t border-slate-100">
          <div className="col-span-7">
            <h4 className="text-[9px] font-black text-slate-900 uppercase tracking-widest mb-3">Terms & Conditions</h4>
            <div className="space-y-1.5">
              <p className="text-[9px] text-slate-400 font-bold leading-relaxed">• Goods once sold will not be taken back or exchanged.</p>
              <p className="text-[9px] text-slate-400 font-bold leading-relaxed">• Returns accepted only within 48 hours for manufacturing defects.</p>
              <p className="text-[9px] text-slate-400 font-bold leading-relaxed">• All disputes are subject to the local judicial jurisdiction only.</p>
            </div>
          </div>
          
          <div className="col-span-5 text-right flex flex-col justify-end items-end">
            <div className="w-full h-16 border border-slate-100 rounded-xl mb-3 flex items-center justify-center bg-slate-50/50 italic text-[10px] text-slate-300 select-none">
              Signature / Digital Stamp
            </div>
            <p className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] mb-0.5">Authorized Signatory</p>
            <p className="text-[9px] font-bold text-primary-600 uppercase italic">Atul Stationery Terminals</p>
          </div>
        </div>

        {/* Aesthetic Branding Bottom Line */}
        <div className="mt-12 text-center">
          <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.5em]">
            Quality Beyond Measure • Est. 1995
          </p>
        </div>
      </div>
    );
  }
);

InvoiceTemplate.displayName = 'InvoiceTemplate';
