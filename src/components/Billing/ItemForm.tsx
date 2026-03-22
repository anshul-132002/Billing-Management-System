import React, { useState, useEffect } from 'react';
import type { BillingItem, LineType, PageCount } from '../../types';
import { PlusCircle, ChevronDown } from 'lucide-react';

interface ItemFormProps {
  onAddItem: (item: BillingItem) => void;
}

const ITEM_NAMES = ['Register', 'Drawing Copy', 'Notebook', 'Practical Copy', 'Rough Copy', 'Other'];
const PAGE_COUNTS: PageCount[] = ['100', '200', '300', '400', '500', 'N/A'];
const LINE_TYPES: LineType[] = ['Single Line', 'Double Line', 'Square Line', 'Four Line (Handwriting)', 'None'];

export const ItemForm: React.FC<ItemFormProps> = ({ onAddItem }) => {
  const [name, setName] = useState(ITEM_NAMES[0]);
  const [pageCount, setPageCount] = useState<PageCount>('100');
  const [lineType, setLineType] = useState<LineType>('Single Line');
  const [rate, setRate] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('1');
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    const r = parseFloat(rate) || 0;
    const q = parseInt(quantity) || 0;
    setTotal(r * q);
  }, [rate, quantity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rate || !quantity) return;

    const newItem: BillingItem = {
      id: crypto.randomUUID(),
      name,
      pageCount,
      lineType,
      rate: parseFloat(rate),
      quantity: parseInt(quantity),
      total: parseFloat(rate) * parseInt(quantity),
    };

    onAddItem(newItem);
    // Reset some fields but keep product type for quick entry
    setRate('');
    setQuantity('1');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-8 ml-0 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="space-y-1.5">
          <label className="premium-label">Product Selection</label>
          <div className="relative group">
            <select
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="premium-select"
            >
              {ITEM_NAMES.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-500 transition-colors pointer-events-none" size={18} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="premium-label">Page Count</label>
          <div className="relative group">
            <select
              value={pageCount}
              onChange={(e) => setPageCount(e.target.value as PageCount)}
              className="premium-select"
            >
              {PAGE_COUNTS.map(pc => <option key={pc} value={pc}>{pc}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-500 transition-colors pointer-events-none" size={18} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="premium-label">Rulings / Type</label>
          <div className="relative group">
            <select
              value={lineType}
              onChange={(e) => setLineType(e.target.value as LineType)}
              className="premium-select"
            >
              {LINE_TYPES.map(lt => <option key={lt} value={lt}>{lt}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-500 transition-colors pointer-events-none" size={18} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="premium-label">Unit Rate (₹)</label>
          <div className="relative">
            {/* <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 font-bold pointer-events-none select-none z-10">₹</span> */}
            <input
              type="number"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="0.00"
              className="premium-input pl-12"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="premium-label">Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="1"
            className="premium-input"
            min="1"
            required
          />
        </div>

        <div className="space-y-1.5">
          <label className="premium-label">Item Value (₹)</label>
          <div className="h-[46px] flex items-center justify-end px-6 bg-primary-50 text-primary-700 rounded-xl font-black text-lg border border-primary-100 shadow-inner">
            ₹{total.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="pt-4 flex justify-end border-t border-slate-100">
        <button
          type="submit"
          className="premium-button-primary px-10 group"
        >
          <PlusCircle size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          Add To Inventory
        </button>
      </div>
    </form>
  );
};
