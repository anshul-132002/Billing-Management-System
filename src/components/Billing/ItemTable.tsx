import React from 'react';
import type { BillingItem } from '../../types';
import { Trash2, BookOpen, Layers } from 'lucide-react';

interface ItemTableProps {
  items: BillingItem[];
  onRemoveItem: (id: string) => void;
}

export const ItemTable: React.FC<ItemTableProps> = ({ items, onRemoveItem }) => {
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white/50">
        <div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Billing Ledger</h2>
          <p className="text-xs text-slate-400 font-medium mt-0.5">Summary of all transactional items</p>
        </div>
        <div className="px-4 py-2 bg-primary-50 border border-primary-100 rounded-xl text-primary-700 text-xs font-black uppercase tracking-widest shadow-sm">
          {items.length} {items.length === 1 ? 'Item' : 'Items'} Listed
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            <tr>
              <th className="px-8 py-5">Product Details</th>
              <th className="px-8 py-5 text-right">Specifications</th>
              <th className="px-8 py-5 text-right">Base Rate</th>
              <th className="px-8 py-5 text-center">Qty</th>
              <th className="px-8 py-5 text-right">Line Total</th>
              <th className="px-8 py-5 text-center">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-8 py-20 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-200">
                      <Trash2 size={32} />
                    </div>
                    <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">No items in current session</p>
                  </div>
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="group hover:bg-primary-50/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${item.category === 'Books' ? 'bg-amber-50 text-amber-600' : 'bg-primary-50 text-primary-600'}`}>
                        {item.category === 'Books' ? <BookOpen size={16} /> : <Layers size={16} />}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 uppercase tracking-tight leading-none">{item.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-wider italic">
                          {item.category === 'Books' ? 'School Book Set' : 'Stationery Copy'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    {item.category === 'Copies' ? (
                      <div className="flex flex-col items-end gap-1">
                        <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-500 uppercase">
                          {item.pageCount}P
                        </span>
                        {item.lineType !== 'None' && (
                          <span className="px-2 py-1 bg-primary-50 rounded text-[10px] font-bold text-primary-600 uppercase">
                            {item.lineType}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-end gap-1">
                        <span className="px-2 py-1 bg-amber-50 rounded text-[10px] font-black text-amber-600 uppercase">
                          {item.schoolName}
                        </span>
                        <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-500 uppercase">
                          Class {item.className}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex flex-col items-end">
                      <span className="font-mono text-sm font-semibold">₹{item.rate.toFixed(2)}</span>
                      {item.itemDiscount && item.itemDiscount > 0 ? (
                        <span className="text-[10px] font-black text-green-600 uppercase">-{item.itemDiscount}% OFF</span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="w-8 h-8 inline-flex items-center justify-center bg-white border border-slate-200 rounded-lg text-sm font-black shadow-sm">
                      {item.quantity}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right font-black text-slate-900 text-lg font-mono tracking-tighter">
                    ₹{item.total.toFixed(2)}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
