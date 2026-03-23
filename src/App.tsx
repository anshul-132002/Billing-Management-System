import { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { ItemForm } from './components/Billing/ItemForm';
import { ItemTable } from './components/Billing/ItemTable';
import { CustomerInfo } from './components/Billing/CustomerInfo';
import { TotalsSummary } from './components/Billing/TotalsSummary';
import { InvoiceTemplate } from './components/Invoice/InvoiceTemplate';
import type { BillingItem, CustomerDetails, DiscountOption } from './types';
import { Store, Receipt } from 'lucide-react';

function App() {
  const [items, setItems] = useState<BillingItem[]>([]);
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    date: new Date().toISOString().split('T')[0],
    billNumber: 'AS-' + Math.floor(1000 + Math.random() * 9000),
  });
  const [discount, setDiscount] = useState<DiscountOption>(0);

  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: invoiceRef,
    documentTitle: `Invoce_${customer.billNumber}`,
  });

  const addItem = (item: BillingItem) => {
    setItems([...items, item]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const copiesSubtotal = items
    .filter(item => item.category === 'Copies')
    .reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20 no-print">
      {/* Navbar/Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 no-print">
        <div className="max-w-7xl mx-auto glass-card !rounded-2xl px-6 h-20 flex items-center justify-between border-white/50">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-primary-400 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative p-3 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
                <Store className="text-primary-600" size={24} />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-slate-900 uppercase leading-none">
                Atul <span className="text-primary-600 font-extrabold italic">Stationery</span>
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Live Billing Terminal</p>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <div className="px-4 py-2 bg-slate-50/50 rounded-lg border border-slate-100 flex items-center gap-3">
              <Receipt size={18} className="text-slate-400" />
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Running Total</p>
                <p className="text-sm font-bold text-slate-900 font-mono">₹{subtotal.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-32 pb-20 space-y-12">
        {/* Step 1: Customer Details */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-primary-100">01</div>
            <div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Customer Information</h3>
              <p className="text-xs text-slate-400 font-medium">Capture bill metadata and client details</p>
            </div>
          </div>
          <CustomerInfo details={customer} onChange={setCustomer} />
        </section>

        {/* Step 2: Add Items */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-10">
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-primary-100">02</div>
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Inventory Entry</h3>
                  <p className="text-xs text-slate-400 font-medium">Add items to the current transaction</p>
                </div>
              </div>
              <ItemForm onAddItem={addItem} />
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-primary-100">03</div>
                <div>
                  <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Billing Ledger</h3>
                  <p className="text-xs text-slate-400 font-medium">Review and manage added items</p>
                </div>
              </div>
              <ItemTable items={items} onRemoveItem={removeItem} />
            </section>
          </div>

          {/* Sidebar: Summary */}
          <div className="sticky top-28 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm">04</span>
              <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wide">Checkout</h3>
            </div>
            <TotalsSummary 
              items={items}
              subtotal={subtotal} 
              copiesSubtotal={copiesSubtotal}
              discount={discount} 
              onDiscountChange={setDiscount}
              onPrint={() => handlePrint()}
            />
          </div>
        </div>
      </main>

      {/* Hidden Invoice Template for Printing */}
      <div className="hidden">
        <InvoiceTemplate 
          ref={invoiceRef}
          items={items}
          customer={customer}
          discount={discount}
          subtotal={subtotal}
          copiesSubtotal={copiesSubtotal}
        />
      </div>

      <footer className="mt-20 border-t border-slate-200 py-10 text-center">
        <p className="text-sm font-medium text-slate-400">
          Built with precision for Anshul Shrivas &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;
