import React from 'react';
import type { CustomerDetails } from '../../types';
import { User, Calendar, Receipt } from 'lucide-react';

interface CustomerInfoProps {
  details: CustomerDetails;
  onChange: (details: CustomerDetails) => void;
}

export const CustomerInfo: React.FC<CustomerInfoProps> = ({ details, onChange }) => {
  const handleChange = (field: keyof CustomerDetails, value: string) => {
    onChange({ ...details, [field]: value });
  };

  return (
    <div className="glass-card p-8 grid grid-cols-1 md:grid-cols-3 gap-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full -mr-16 -mt-16 opacity-50" />
      
      <div className="space-y-2 relative">
        <label className="premium-label flex items-center gap-2">
          <User size={14} className="text-primary-500" />
          Customer Name
        </label>
        <input 
          type="text"
          value={details.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="Client Name or 'Cash'"
          className="premium-input"
        />
      </div>

      <div className="space-y-2 relative">
        <label className="premium-label flex items-center gap-2">
          <Calendar size={14} className="text-primary-500" />
          Transaction Date
        </label>
        <input 
          type="date"
          value={details.date}
          onChange={(e) => handleChange('date', e.target.value)}
          className="premium-input"
        />
      </div>

      <div className="space-y-2 relative">
        <label className="premium-label flex items-center gap-2">
          <Receipt size={14} className="text-primary-500" />
          Bill Reference
        </label>
        <div className="h-[46px] flex items-center px-4 bg-slate-900 text-white rounded-xl font-mono font-black tracking-[0.2em] text-sm shadow-inner overflow-hidden">
          <span className="text-primary-400 mr-2">#</span>
          {details.billNumber}
        </div>
      </div>
    </div>
  );
};
