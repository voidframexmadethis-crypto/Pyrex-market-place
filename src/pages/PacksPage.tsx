import React from 'react';
import { PacksGrid } from '../components/PacksGrid';
import { usePersistentPacks } from '../context/PacksContext';

const Packs: React.FC = () => {
  const { packs } = usePersistentPacks();
  
  return (
    <div className="w-full min-h-screen bg-transparent">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 py-16">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-[2.5rem] font-extrabold tracking-tight uppercase italic leading-tight mb-2">BEAT PACKS</h2>
          <p className="text-[#9ca3af] text-[1.1rem] font-medium uppercase tracking-widest">Browse curated beat kits and sound packages</p>
        </div>

        <PacksGrid packs={packs} />

        <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-12 text-center max-w-3xl mx-auto mt-24 shadow-2xl">
          <h2 className="text-2xl font-black text-white mb-4 uppercase italic tracking-tighter">Want a Custom Pack?</h2>
          <p className="text-[#9ca3af] text-sm mb-8 font-medium">If you're looking for a specific sound or a tailored bundle of beats, get in touch for custom packaging and pricing.</p>
          <button className="px-10 py-4 bg-[#dc2626] hover:bg-red-700 text-white font-black rounded transition-all text-xs uppercase tracking-widest">
            Inquire Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Packs;
