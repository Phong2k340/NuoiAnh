import React, { useState } from 'react';
import { PaymentMethod } from '../types';
import { Copy, Check, ExternalLink, CreditCard } from 'lucide-react';

interface PaymentCardProps {
  method: PaymentMethod;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ method }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (method.accountNumber) {
      navigator.clipboard.writeText(method.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isCreditCard = method.type === 'CREDIT_CARD';

  return (
    <div className="bg-white/80 backdrop-blur-md border border-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 group h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`h-10 w-10 rounded-full ${method.color} flex items-center justify-center text-white font-bold text-xs shadow-md`}>
            {method.logoUrl ? <img src={method.logoUrl} alt="logo" className="w-full h-full rounded-full" /> : method.providerName.substring(0, 2)}
          </div>
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-500">
            {method.providerName}
          </span>
        </div>
        
        <div className="space-y-1">
          {isCreditCard ? (
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Cổng thanh toán</p>
          ) : (
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Số tài khoản / SĐT</p>
          )}

          {isCreditCard ? (
             <div className="flex items-center gap-2">
               <p className="text-lg font-bold text-gray-800 tracking-wide font-mono">Thanh toán thẻ</p>
             </div>
          ) : (
            <div className="flex items-center gap-2">
              <p className="text-lg md:text-xl font-bold text-gray-800 tracking-wide font-mono truncate">
                {method.accountNumber}
              </p>
              <button 
                onClick={handleCopy}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-primary transition-colors flex-shrink-0"
                title="Copy"
              >
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              </button>
            </div>
          )}
          
          <p className="text-sm text-gray-600 font-medium">{method.accountName}</p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 flex justify-center w-full">
         {isCreditCard ? (
           <a 
            href={method.paymentLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full py-3 bg-gray-900 text-white rounded-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors font-medium"
           >
             <CreditCard size={18} />
             Donate ngay
             <ExternalLink size={14} />
           </a>
         ) : (
           <div className="relative w-32 h-32 rounded-xl overflow-hidden border-2 border-gray-100 group-hover:border-primary/30 transition-colors bg-white">
              {method.qrUrl ? (
                <img 
                  src={method.qrUrl} 
                  alt="QR Code" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No QR</div>
              )}
           </div>
         )}
      </div>
    </div>
  );
};