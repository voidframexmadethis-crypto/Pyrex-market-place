import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';

export const CheckoutModal: React.FC = () => {
  const { isOpen, activeItem, closeCheckout } = useCart();
  const { settings } = useSettings();

  if (!activeItem) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCheckout}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Checkout Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-[#111827] border-2 border-[#dc2626] rounded-2xl p-8 md:p-10 w-full max-w-[440px] shadow-[0_20px_40px_rgba(0,0,0,0.5)] text-white font-sans overflow-hidden"
          >
            {/* Close Button */}
            <button 
              onClick={closeCheckout}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b border-[#374151] pb-4">
              <div>
                <div className="text-[10px] text-[#dc2626] font-black uppercase tracking-[0.15em] mb-1">INSTANT CHECKOUT</div>
                <h3 className="text-xl font-black text-white uppercase italic">Instrumental Lease</h3>
              </div>
              <div className="bg-red-900/20 text-[#f87171] px-3 py-1.5 rounded-md font-black text-[10px] border border-[#f87171]">
                ${activeItem.price.toFixed(2)} USD
              </div>
            </div>

            {/* Item Breakdown */}
            <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-5 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-black text-white text-sm uppercase">{activeItem.name}</span>
                <span className="font-black text-white text-sm">${activeItem.price.toFixed(2)}</span>
              </div>
              <div className="text-[11px] text-[#9ca3af] font-bold uppercase tracking-wider">
                Instant untagged delivery sent to pyrexxspinna@gmail.com
              </div>
            </div>

            {/* Button Group */}
            <div className="flex flex-col gap-3">
              {/* 1. PayPal Checkout Form */}
              <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank">
                <input type="hidden" name="cmd" value="_xclick" />
                <input type="hidden" name="business" value="pyrexxspinna@gmail.com" />
                <input type="hidden" name="item_name" value={`Pyrex Spinna - ${activeItem.name}`} />
                <input type="hidden" name="amount" value={activeItem.price.toFixed(2)} />
                <input type="hidden" name="currency_code" value="USD" />
                <input type="hidden" name="no_shipping" value="1" />
                <button type="submit" className="w-full bg-[#ffc439] text-[#111827] py-3.5 rounded-xl font-black text-sm uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-yellow-500/10">
                  PayPal Checkout
                </button>
              </form>

              {/* 2. Pay Later Option */}
              <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank">
                <input type="hidden" name="cmd" value="_xclick" />
                <input type="hidden" name="business" value="pyrexxspinna@gmail.com" />
                <input type="hidden" name="item_name" value={`Pyrex Spinna - ${activeItem.name} (Pay Later)`} />
                <input type="hidden" name="amount" value={activeItem.price.toFixed(2)} />
                <input type="hidden" name="currency_code" value="USD" />
                <input type="hidden" name="paymentaction" value="sale" />
                <button type="submit" className="w-full bg-[#0070ba] text-white py-3.5 rounded-xl font-black text-sm uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-blue-500/10">
                  Pay Later (Installments)
                </button>
              </form>

              {/* 3. Direct Credit / Debit Card Form */}
              <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank">
                <input type="hidden" name="cmd" value="_xclick" />
                <input type="hidden" name="business" value="pyrexxspinna@gmail.com" />
                <input type="hidden" name="item_name" value={`Pyrex Spinna - ${activeItem.name}`} />
                <input type="hidden" name="amount" value={activeItem.price.toFixed(2)} />
                <input type="hidden" name="currency_code" value="USD" />
                <input type="hidden" name="payment_method" value="cc" />
                <button type="submit" className="w-full bg-[#374151] text-white border border-[#4b5563] py-3.5 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-[#4b5563] transition-all">
                  Debit or Credit Card
                </button>
              </form>
            </div>

            {/* Trust Footer */}
            <div className="text-center text-[#9ca3af] text-[9px] mt-6 font-black uppercase tracking-[0.2em]">
              🔒 Direct payment routed to pyrexxspinna@gmail.com
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

