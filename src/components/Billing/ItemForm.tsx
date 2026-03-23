import React, { useState, useEffect } from 'react';
import type { BillingItem, LineType, PageCount, ItemCategory, SchoolName, SchoolClass } from '../../types';
import { PlusCircle, ChevronDown, BookOpen, Layers } from 'lucide-react';

interface ItemFormProps {
  onAddItem: (item: BillingItem) => void;
}

const ITEM_NAMES = ['Register', 'Drawing Copy', 'Notebook', 'Practical Copy', 'Rough Copy', 'Roll', 'Name Chit', 'Stapler',
  'Pen', 'Pencil', 'Eraser', 'Sharpener', 'Color Pencil', 'Crayon', 'Other'];
const PAGE_COUNTS: PageCount[] = ['100', '200', '300', '400', '500', 'N/A'];
const LINE_TYPES: LineType[] = ['Single Line', 'Double Line', 'Square Line', 'Four Line (Handwriting)', 'None'];

const SCHOOLS: SchoolName[] = ['Vatsalya', 'Royal School'];
const CLASSES: SchoolClass[] = [
  'Nursery', 'KG-I', 'KG-II',
  '1st', '2nd', '3rd', '4th', '5th',
  '6th', '7th', '8th', '9th', '10th',
  '11th', '12th'
];
const BOOK_DISCOUNTS = [0, 10, 15];

export const ItemForm: React.FC<ItemFormProps> = ({ onAddItem }) => {
  const [category, setCategory] = useState<ItemCategory>('Copies');

  // Copies State
  const [name, setName] = useState(ITEM_NAMES[0]);
  const [pageCount, setPageCount] = useState<PageCount>('100');
  const [lineType, setLineType] = useState<LineType>('Single Line');

  // Books State
  const [schoolName, setSchoolName] = useState<SchoolName>(SCHOOLS[0]);
  const [className, setClassName] = useState<SchoolClass>(CLASSES[0]);
  const [itemDiscount, setItemDiscount] = useState<number>(0);

  // Common State
  const [rate, setRate] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('1');
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    const r = parseFloat(rate) || 0;
    const q = parseInt(quantity) || 0;

    if (category === 'Books') {
      const discountMult = 1 - (itemDiscount / 100);
      setTotal(r * q * discountMult);
    } else {
      setTotal(r * q);
    }
  }, [rate, quantity, category, itemDiscount]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rate || !quantity) return;

    const baseRate = parseFloat(rate);
    const qty = parseInt(quantity);

    let newItem: BillingItem;

    if (category === 'Copies') {
      newItem = {
        id: crypto.randomUUID(),
        category: 'Copies',
        name,
        pageCount,
        lineType,
        rate: baseRate,
        quantity: qty,
        total: baseRate * qty,
      };
    } else {
      const discountMult = 1 - (itemDiscount / 100);
      newItem = {
        id: crypto.randomUUID(),
        category: 'Books',
        name: `${schoolName} - ${className}`,
        schoolName,
        className,
        rate: baseRate,
        quantity: qty,
        itemDiscount,
        total: baseRate * qty * discountMult,
      };
    }

    onAddItem(newItem);
    setRate('');
    setQuantity('1');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-8 ml-0 space-y-8">
      {/* Category Toggle */}
      <div className="flex p-1.5 bg-slate-100 rounded-2xl w-fit border border-slate-200 shadow-inner">
        <button
          type="button"
          onClick={() => setCategory('Copies')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${category === 'Copies'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
            }`}
        >
          <Layers size={14} />
          Stationery Copies
        </button>
        <button
          type="button"
          onClick={() => setCategory('Books')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${category === 'Books'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-slate-400 hover:text-slate-600'
            }`}
        >
          <BookOpen size={14} />
          School Book Sets
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {category === 'Copies' ? (
          <>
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
          </>
        ) : (
          <>
            <div className="space-y-1.5">
              <label className="premium-label">School Name</label>
              <div className="relative group">
                <select
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value as SchoolName)}
                  className="premium-select"
                >
                  {SCHOOLS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-500 transition-colors pointer-events-none" size={18} />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="premium-label">Target Class</label>
              <div className="relative group">
                <select
                  value={className}
                  onChange={(e) => setClassName(e.target.value as SchoolClass)}
                  className="premium-select"
                >
                  {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-500 transition-colors pointer-events-none" size={18} />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="premium-label">Item Discount</label>
              <div className="relative group">
                <select
                  value={itemDiscount}
                  onChange={(e) => setItemDiscount(parseInt(e.target.value))}
                  className="premium-select"
                >
                  {BOOK_DISCOUNTS.map(d => <option key={d} value={d}>{d}% OFF</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary-500 transition-colors pointer-events-none" size={18} />
              </div>
            </div>
          </>
        )}

        <div className="space-y-1.5">
          <label className="premium-label">{category === 'Books' ? 'Price of Set (₹)' : 'Unit Rate (₹)'}</label>
          <div className="relative">
            <input
              type="number"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="0.00"
              className="premium-input"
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
          <label className="premium-label">Final Value (₹)</label>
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
