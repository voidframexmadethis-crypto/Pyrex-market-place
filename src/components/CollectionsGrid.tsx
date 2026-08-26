import React from 'react';
import { Collection } from '../types';

interface CollectionsGridProps {
  collections: Collection[];
}

export const CollectionsGrid: React.FC<CollectionsGridProps> = ({ collections }) => {
  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-black text-white uppercase tracking-tighter">Collections</h3>
        <button className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest hover:text-white transition-colors">
          Explore all
        </button>
      </div>

      <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
        {collections.length === 0 ? (
          <div className="w-full py-8 text-center text-zinc-600 font-bold uppercase tracking-widest text-[10px]">
            No collections created yet.
          </div>
        ) : collections.map((item) => (
          <div key={item.id} className="flex flex-col items-center gap-3 shrink-0 group cursor-pointer">
            <div className="w-20 h-20 rounded-full border-2 border-zinc-800 bg-zinc-950 flex items-center justify-center text-[10px] font-black text-zinc-500 group-hover:border-red-600 group-hover:text-red-600 transition-all shadow-xl">
              {item.name}
            </div>
            <span className="text-[11px] font-bold text-zinc-400 group-hover:text-white transition-colors">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
