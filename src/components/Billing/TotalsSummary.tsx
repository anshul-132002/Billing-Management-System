import React from 'react';
import type { BillingItem, DiscountOption } from '../../types';
import { Calculator, Tag, CreditCard, ChevronDown, ShoppingBag } from 'lucide-react';

interface TotalsSummaryProps {
  items: BillingItem[];
  subtotal: number;
  copiesSubtotal: number;
  discount: DiscountOption;
  onDiscountChange: (discount: DiscountOption) => void;
  onPrint: () => void;
}

export const TotalsSummary: React.FC<TotalsSummaryProps> = ({ 
  items,
  subtotal, 
  copiesSubtotal,
  discount, 
  onDiscountChange,
  onPrint
}) => {
  const stationeryDiscountAmount = (copiesSubtotal * discount) / 100;
  const bookDiscountAmount = items.reduce((sum, item) => {
    if (item.category === 'Books' && item.itemDiscount) {
      return sum + (item.rate * item.quantity * item.itemDiscount / 100);
    }
    return sum;
  }, 0);
  
  const totalDiscountAmount = stationeryDiscountAmount + bookDiscountAmount;
  const grossAmount = items.reduce((sum, item) => sum + (item.rate * item.quantity), 0);
  const finalTotal = subtotal - stationeryDiscountAmount;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="glass-card p-10 space-y-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-primary-50 rounded-full -mr-20 -mt-20 opacity-30" />
      
      <div className="flex items-center gap-4 text-slate-800 border-b border-slate-100 pb-6 relative">
        <div className="p-2.5 bg-primary-50 rounded-xl">
          <Calculator className="text-primary-600" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight">Checkout Summary</h2>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Finalize transaction & print</p>
        </div>
      </div>

      <div className="space-y-6 relative">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Items</p>
            <div className="flex items-center gap-2">
              <ShoppingBag size={14} className="text-slate-400" />
              <span className="text-lg font-black text-slate-900">{items.length}</span>
            </div>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Quantity</p>
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-slate-900">{totalQuantity}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Units</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center text-slate-600">
            <span className="text-xs font-bold uppercase tracking-wider">Gross Amount</span>
            <span className="font-mono text-lg font-bold text-slate-900">₹{grossAmount.toFixed(2)}</span>
          </div>

          <div className="space-y-3 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Tag size={12} className="text-primary-500" />
                Stationery Discount (Copies Only)
              </label>
              <span className="text-[10px] font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">
                Base: ₹{copiesSubtotal.toFixed(2)}
              </span>
            </div>
            
            <div className="relative group">
              <select 
                value={discount}
                onChange={(e) => onDiscountChange(Number(e.target.value) as DiscountOption)}
                className="premium-select bg-white border-slate-200 text-slate-900 font-bold tracking-tight h-12"
              >
                <option value={0}>NO DISCOUNT (0%)</option>
                <option value={10}>10% OFF - BRONZE</option>
                <option value={20}>20% OFF - SILVER</option>
                <option value={30}>30% OFF - GOLD</option>
                <option value={40}>40% OFF - PLATINUM</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-600 transition-colors pointer-events-none" size={18} />
            </div>
          </div>

          {bookDiscountAmount > 0 && (
            <div className="flex justify-between items-center p-3 bg-amber-50/50 text-amber-700 rounded-xl border border-amber-100 italic">
              <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase tracking-widest">Books Savings</span>
                <span className="text-[8px] font-bold opacity-60 uppercase">Item-level discounts</span>
              </div>
              <span className="font-mono font-bold text-sm">- ₹{bookDiscountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between items-center p-4 bg-red-50/50 text-red-600 rounded-2xl border border-red-100 shadow-sm">
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest">Stationery Savings</span>
              <span className="text-[8px] font-bold opacity-60 uppercase">Global promotional discount</span>
            </div>
            <span className="font-mono font-black text-xl">- ₹{stationeryDiscountAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="pt-2 border-t-2 border-dashed border-slate-200">
          <div className="flex flex-col gap-1 items-end">
            <div className="flex items-center gap-2 mb-2 self-start">
              <CreditCard size={18} className="text-primary-600" />
              <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Net Payable Amount</span>
            </div>
            <span className="text-5xl font-black text-primary-600 font-mono tracking-tighter drop-shadow-sm">
              ₹{finalTotal.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <button 
        onClick={onPrint}
        disabled={subtotal === 0}
        className="premium-button-primary w-full py-5 !text-xl group"
      >
        <ReceiptIcon size={24} className="group-hover:-translate-y-1 transition-transform duration-300" />
        Generate Bill
      </button>
      
      <div className="flex items-center justify-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
        Safe & Secure Checkout
        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
      </div>
    </div>
  );
};

const ReceiptIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z" />
    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
    <path d="M12 17.5V6.5" />
  </svg>
);
