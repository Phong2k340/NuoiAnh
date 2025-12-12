import React, { useState } from 'react';
import { PaymentMethod, PaymentType } from '../types';
import { PaymentCard } from './BankCard';
import { Building2, Smartphone, CreditCard } from 'lucide-react';

interface PaymentSectionProps {
  methods: PaymentMethod[];
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({ methods }) => {
  const [activeTab, setActiveTab] = useState<PaymentType | 'ALL'>('ALL');

  const filteredMethods = activeTab === 'ALL' 
    ? methods 
    : methods.filter(m => m.type === activeTab);

  const tabs = [
    { id: 'ALL', label: 'Tất cả', icon: null },
    { id: 'BANK', label: 'Ngân hàng', icon: Building2 },
    { id: 'E_WALLET', label: 'Ví điện tử', icon: Smartphone },
    { id: 'CREDIT_CARD', label: 'Thẻ / Credit', icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-center flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === tab.id 
                  ? 'bg-gray-800 text-white shadow-lg transform scale-105' 
                  : 'bg-white text-gray-500 hover:bg-gray-100'
              }`}
            >
              {Icon && <Icon size={16} />}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMethods.map((method) => (
          <PaymentCard key={method.id} method={method} />
        ))}
      </div>
      
      {filteredMethods.length === 0 && (
        <div className="text-center py-10 text-gray-400">
          Chưa có phương thức thanh toán nào cho mục này.
        </div>
      )}
    </div>
  );
};