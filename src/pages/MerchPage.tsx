import React from 'react';
import { ShoppingBag, ExternalLink } from 'lucide-react';

const MerchPage: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-transparent pt-32 pb-16 flex flex-col items-center justify-center text-white">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
        <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-red-600/10 shadow-[0_0_50px_rgba(220,38,38,0.15)] border border-red-500/20">
          <ShoppingBag className="w-14 h-14 text-red-500" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">
            Official <span className="text-red-500">Merch</span> Store
          </h1>
          <p className="text-zinc-400 font-medium text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Exclusive drops, limited edition apparel, and official Pyrex Spinna gear. Our merch store is officially hosted on Amaze Commerce.
          </p>
        </div>
        
        <div className="pt-8">
          <a 
            href="https://app.amazecommerce.com/shop/pyrex" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-12 py-5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-black uppercase text-sm tracking-widest shadow-[0_4px_24px_rgba(220,38,38,0.3)] transition-all transform hover:scale-[1.02] active:scale-95"
          >
            Shop Now on Amaze
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
        
        <div className="pt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#111827] border border-[#1f2937] p-8 rounded-2xl flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mb-6 text-red-500 font-black text-xl">1</div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-3 text-white">Premium Quality</h3>
            <p className="text-sm text-zinc-500 font-medium leading-relaxed">High-quality fabrics and prints designed for everyday wear in and out of the studio.</p>
          </div>
          <div className="bg-[#111827] border border-[#1f2937] p-8 rounded-2xl flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mb-6 text-red-500 font-black text-xl">2</div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-3 text-white">Worldwide Shipping</h3>
            <p className="text-sm text-zinc-500 font-medium leading-relaxed">Fast and reliable international shipping so you can rep the brand anywhere.</p>
          </div>
          <div className="bg-[#111827] border border-[#1f2937] p-8 rounded-2xl flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-red-600/10 rounded-full flex items-center justify-center mb-6 text-red-500 font-black text-xl">3</div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-3 text-white">Secure Checkout</h3>
            <p className="text-sm text-zinc-500 font-medium leading-relaxed">Safe, encrypted payment processing powered directly by Amaze Commerce.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MerchPage;
