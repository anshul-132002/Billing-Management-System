import React from 'react';
import type { DiscountOption } from '../../types';
import { Calculator, Tag, CreditCard, ChevronDown } from 'lucide-react';

interface TotalsSummaryProps {
  subtotal: number;
  discount: DiscountOption;
  onDiscountChange: (discount: DiscountOption) => void;
  onPrint: () => void;
}

export const TotalsSummary: React.FC<TotalsSummaryProps> = ({ 
  subtotal, 
  discount, 
  onDiscountChange,
  onPrint
}) => {
  const discountAmount = (subtotal * discount) / 100;
  const finalTotal = subtotal - discountAmount;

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

      <div className="space-y-5 relative">
        <div className="flex justify-between items-center text-slate-600">
          <span className="text-sm font-bold uppercase tracking-wider">Gross Subtotal</span>
          <span className="font-mono text-xl font-black text-slate-900 border-b-2 border-slate-100">₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="space-y-2">
          <label className="premium-label flex items-center gap-2">
            <Tag size={12} className="text-primary-500" />
            Promotional Discount
          </label>
          <div className="relative group">
            <select 
              value={discount}
              onChange={(e) => onDiscountChange(Number(e.target.value) as DiscountOption)}
              className="premium-select bg-primary-50/30 border-primary-100 text-primary-950 font-black tracking-wide"
            >
              <option value={0}>NO DISCOUNT (0%)</option>
              <option value={10}>10% OFF - BRONZE</option>
              <option value={20}>20% OFF - SILVER</option>
              <option value={30}>30% OFF - GOLD</option>
              <option value={40}>40% OFF - PLATINUM</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-400 group-hover:text-primary-600 transition-colors pointer-events-none" size={18} />
          </div>
        </div>

        {discount > 0 && (
          <div className="flex justify-between items-center text-red-500 bg-red-50 p-4 rounded-xl border border-red-100 animate-pulse">
            <span className="text-xs font-black uppercase tracking-widest">Savings Applied</span>
            <span className="font-mono font-black text-lg">- ₹{discountAmount.toFixed(2)}</span>
          </div>
        )}

        <div className="pt-8 mt-4 border-t-2 border-dashed border-slate-200">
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
