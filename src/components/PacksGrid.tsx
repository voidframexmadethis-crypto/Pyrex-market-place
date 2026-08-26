import React from 'react';
import { Pack } from '../types';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';

interface PacksGridProps {
  packs: Pack[];
}

export const PacksGrid: React.FC<PacksGridProps> = ({ packs }) => {
  const { openCheckout } = useCart();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
      {packs.length === 0 ? (
        <div className="col-span-full py-20 text-center border border-dashed border-zinc-800 rounded-lg text-zinc-600 font-bold uppercase tracking-widest text-xs">
          No beat packs available yet.
        </div>
      ) : packs.map((pack) => (
        <div 
          key={pack.id} 
          className="bg-[#111827] border border-[#1f2937] rounded-lg overflow-hidden flex flex-col hover:border-red-600/50 transition-all group"
        >
          {/* Square Image Box */}
          <div className={cn(
            "w-full aspect-square flex items-center justify-center text-zinc-500 font-black text-xs uppercase tracking-widest relative overflow-hidden",
            pack.color || "bg-[#1f2937]"
          )}>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
            <span className="relative z-10 drop-shadow-xl text-center px-4">
              {pack.name}
            </span>
          </div>

          {/* Card Details */}
          <div className="p-6 flex flex-col gap-2 flex-1 justify-between">
            <div>
              <div className="font-bold text-[1.05rem] text-white leading-tight mb-1 uppercase italic tracking-tight">
                {pack.name}
              </div>
              <div className="color-[#9ca3af] text-[#9ca3af] text-[0.85rem] font-medium uppercase tracking-widest">
                {pack.trackCount} Beats • {pack.id % 2 === 0 ? '140 BPM' : 'A# Minor'}
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <span className="font-extrabold text-white text-xl">
                ${pack.price.toFixed(2)}
              </span>
              <button 
                onClick={() => openCheckout({
                  id: pack.id,
                  name: pack.name,
                  price: pack.price,
                  description: 'Full Sample Pack + WAVs'
                })}
                className="bg-[#dc2626] text-white border-none px-5 py-2.5 rounded font-bold text-[0.85rem] uppercase tracking-widest cursor-pointer hover:bg-red-700 transition-colors"
              >
                BUY NOW
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
