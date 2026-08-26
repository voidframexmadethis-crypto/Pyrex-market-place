import React from 'react';
import { PackagePlus, ShoppingCart } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { useCart } from '../context/CartContext';
import { usePersistentPacks } from '../context/PacksContext';
import { cn } from '../lib/utils';

const BundlePacksPage: React.FC = () => {
  const { settings } = useSettings();
  const { openCheckout } = useCart();
  const { packs } = usePersistentPacks();
  
  const bundles = settings.customBundles || [];

  return (
    <div className="w-full min-h-screen bg-transparent pt-32 pb-24 text-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-16">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-600/10 mb-2 shadow-[0_0_40px_rgba(220,38,38,0.15)] border border-red-500/20">
            <PackagePlus className="w-12 h-12 text-red-500" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic">
            Exclusive <span className="text-red-500">Bundles</span>
          </h1>
          <p className="text-zinc-400 font-medium text-lg max-w-2xl mx-auto uppercase tracking-widest">
            Hand-picked combinations of our best beat packs. Get more beats for less when you buy them together.
          </p>
        </div>

        {bundles.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-zinc-800 rounded-lg text-zinc-600 font-bold uppercase tracking-widest text-xs">
            No bundles available right now. Check back later!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bundles.map((bundle) => {
              // Find the packs for this bundle
              const bundlePacks = bundle.packIds
                .map(id => packs.find(p => p.id === id))
                .filter((p): p is NonNullable<typeof p> => p !== undefined);

              return (
                <div 
                  key={bundle.id}
                  className="bg-[#111827] border border-[#1f2937] hover:border-red-600/50 rounded-2xl overflow-hidden transition-all duration-300 group flex flex-col shadow-xl hover:shadow-[0_12px_40px_rgba(220,38,38,0.15)]"
                >
                  {/* Artwork Showcase */}
                  <div className="relative w-full aspect-video bg-zinc-900 p-6 flex items-center justify-center overflow-hidden border-b border-[#1f2937]">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-black/60 pointer-events-none" />
                    
                    <div className="relative z-10 flex justify-center items-center -space-x-8 group-hover:space-x-4 transition-all duration-500 ease-out">
                      {bundlePacks.map((pack, i) => (
                        <div 
                          key={pack.id} 
                          className={cn(
                            "w-24 h-24 md:w-32 md:h-32 rounded-lg border-2 border-white/10 shadow-2xl overflow-hidden shrink-0 transform transition-transform duration-500",
                            pack.color || "bg-[#1f2937]",
                            "group-hover:rotate-0",
                            i % 2 === 0 ? "-rotate-6" : "rotate-6"
                          )}
                          style={{ zIndex: bundlePacks.length - i }}
                          title={pack.name}
                        >
                          {pack.coverImage ? (
                            <img src={pack.coverImage} alt={pack.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-zinc-800">
                              <span className="text-[9px] font-black uppercase text-white/50">{pack.name}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Bundle Details */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="mb-6">
                      <h3 className="text-2xl font-black uppercase italic tracking-tight text-white mb-2">{bundle.name}</h3>
                      <p className="text-sm text-zinc-400 font-medium">Includes {bundlePacks.length} premium beat packs.</p>
                    </div>
                    
                    <div className="mb-8">
                      <div className="flex items-end gap-2">
                        <span className="text-4xl font-black text-white">${bundle.price.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="flex-1 space-y-4 mb-8">
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Included Packs:</p>
                      <ul className="space-y-2">
                        {bundlePacks.map((pack) => (
                          <li key={pack.id} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5" />
                            <span className="text-sm text-zinc-300 font-medium">{pack.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button 
                      onClick={() => openCheckout({
                        id: bundle.id,
                        name: bundle.name,
                        price: bundle.price,
                        description: `Bundle containing ${bundlePacks.length} packs`
                      })}
                      className="w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all bg-[#dc2626] hover:bg-red-700 text-white flex items-center justify-center gap-2 mt-auto"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      BUY BUNDLE NOW
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BundlePacksPage;
