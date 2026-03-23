import { forwardRef } from 'react';
import type { BillingItem, CustomerDetails, DiscountOption } from '../../types';

interface InvoiceTemplateProps {
  items: BillingItem[];
  customer: CustomerDetails;
  discount: DiscountOption;
  subtotal: number;
  copiesSubtotal: number;
}

export const InvoiceTemplate = forwardRef<HTMLDivElement, InvoiceTemplateProps>(
  ({ items, customer, discount, subtotal, copiesSubtotal }, ref) => {
    // Calculations for Books
    const booksItems = items.filter(item => item.category === 'Books');
    const booksGross = booksItems.reduce((sum, item) => sum + (item.rate * item.quantity), 0);
    const booksNet = booksItems.reduce((sum, item) => sum + item.total, 0);
    const booksSavings = booksGross - booksNet;

    // Calculations for Copies (Stationery)
    const copiesItems = items.filter(item => item.category === 'Copies');
    const copiesGross = copiesItems.reduce((sum, item) => sum + (item.rate * item.quantity), 0);
    const stationeryDiscount = (copiesSubtotal * discount) / 100;
    const copiesNet = copiesGross - stationeryDiscount;
    const copiesSavings = stationeryDiscount; // Currently global discount only

    const totalGross = booksGross + copiesGross;
    const totalSavings = booksSavings + copiesSavings;
    const finalTotal = booksNet + copiesNet;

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
            {/* <div className="text-[11px] space-y-1 font-bold text-slate-600 uppercase tracking-[0.15em] leading-relaxed">
              <p className="border-l-2 border-slate-200 pl-3">Premium Paper Goods • Corporate Workspace Essentials</p>
              <p className="border-l-2 border-slate-200 pl-3 italic opacity-75 text-[9px]">Established 1995 • Quality Beyond Measure</p>
            </div> */}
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
        {/* <div className="grid grid-cols-2 gap-16 mb-20">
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
        </div> */}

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
                    {item.category === 'Books' && (
                      <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">
                        School Book Set • {item.schoolName}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {item.category === 'Copies' ? (
                      <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-tighter">
                        {item.pageCount}P • {item.lineType}
                      </span>
                    ) : (
                      <span className="text-[9px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded uppercase tracking-tighter">
                        Class {item.className}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-bold text-slate-600">₹{item.rate.toFixed(2)}</span>
                      {item.itemDiscount && item.itemDiscount > 0 ? (
                        <span className="text-[8px] font-black text-green-600 uppercase">-{item.itemDiscount}%</span>
                      ) : null}
                    </div>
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

        {/* Full Financial Breakdown */}
        <div className="flex flex-col items-end mb-20 space-y-4">
          <div className="w-96 grid grid-cols-2 gap-x-8 gap-y-3 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
            {/* Books Section Summary */}
            {booksItems.length > 0 && (
              <>
                <div className="col-span-2 border-b border-slate-200 pb-1 mb-1">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">School Books Summary</span>
                </div>
                <span className="text-[10px] font-bold text-slate-600">Total Books Value</span>
                <span className="text-[10px] font-bold text-right text-slate-900">₹{booksGross.toFixed(2)}</span>
                <span className="text-[10px] font-bold text-red-500">Books Discount (-)</span>
                <span className="text-[10px] font-bold text-right text-red-500">- ₹{booksSavings.toFixed(2)}</span>
              </>
            )}

            {/* Copies Section Summary */}
            {copiesItems.length > 0 && (
              <>
                <div className="col-span-2 border-b border-slate-200 pb-1 mb-1 mt-2">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Stationery Copies Summary</span>
                </div>
                <span className="text-[10px] font-bold text-slate-600">Total Copies Value</span>
                <span className="text-[10px] font-bold text-right text-slate-900">₹{copiesGross.toFixed(2)}</span>
                <span className="text-[10px] font-bold text-red-500">Stationery Discount (-)</span>
                <span className="text-[10px] font-bold text-right text-red-500">- ₹{copiesSavings.toFixed(2)}</span>
              </>
            )}

            {/* Final Grand Summary */}
            <div className="col-span-2 h-px bg-slate-200 my-2" />

            <div className="flex flex-col">
              <span className="text-[11px] font-black text-slate-900 uppercase tracking-wider">Net Payable</span>
              <span className="text-[8px] font-bold text-slate-400 uppercase italic">All Savings Included</span>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-slate-950 tracking-tighter">₹{finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="mr-6">
            <p className="text-[9px] font-black text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100 uppercase tracking-widest">
              Total Business Savings: ₹{totalSavings.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Footer with Signature & T&C */}
        {/* <div className="mt-auto grid grid-cols-12 gap-12 pt-10 border-t border-slate-100">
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
        </div> */}

        {/* Aesthetic Branding Bottom Line */}
        {/* <div className="mt-12 text-center">
          <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.5em]">
            Quality Beyond Measure • Est. 1995
          </p>
        </div> */}
      </div>
    );
  }
);

InvoiceTemplate.displayName = 'InvoiceTemplate';
