import React from 'react';
import { Play, Pause, ShoppingCart, Plus, Search, Download } from 'lucide-react';
import { Track } from '../types';
import { cn } from '../lib/utils';
import { useCart } from '../context/CartContext';

interface TrackTableProps {
  tracks: Track[];
  currentTrackId: string | null;
  isPlaying: boolean;
  onTrackSelect: (track: Track) => void;
}

export const TrackTable: React.FC<TrackTableProps> = ({
  tracks,
  currentTrackId,
  isPlaying,
  onTrackSelect,
}) => {
  const { openCheckout } = useCart();
  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="text-zinc-600 uppercase font-black tracking-[0.2em] border-b border-zinc-900">
              <th className="px-4 py-4 w-12 text-center">#</th>
              <th className="px-4 py-4">Title</th>
              <th className="px-4 py-4 hidden md:table-cell text-center">Time</th>
              <th className="px-4 py-4 hidden md:table-cell text-center">BPM</th>
              <th className="px-4 py-4 hidden lg:table-cell">Tags</th>
              <th className="px-4 py-4 text-right">Price</th>
              <th className="px-4 py-4 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {tracks.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-20 text-center text-zinc-500 font-bold uppercase tracking-widest">
                  No tracks available. Start by uploading your beats.
                </td>
              </tr>
            ) : (
              tracks.map((track, index) => {
              const isActive = currentTrackId === track.id;
              return (
                <tr
                  key={track.id}
                  className={cn(
                    "group hover:bg-zinc-900/40 transition-colors border-b border-zinc-900/50",
                    isActive && "bg-white/5"
                  )}
                >
                  <td className="px-4 py-5 text-center">
                    <button
                      onClick={() => onTrackSelect(track)}
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center transition-all mx-auto",
                        isActive 
                          ? "bg-white text-black" 
                          : "bg-zinc-900 text-white opacity-0 group-hover:opacity-100"
                      )}
                    >
                      {isActive && isPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className={cn("w-3.5 h-3.5 fill-current", !isActive && "ml-0.5")} />
                      )}
                    </button>
                    {!isActive && (
                      <span className="text-[10px] font-black text-zinc-700 group-hover:hidden">
                        {index + 1}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 bg-zinc-900 rounded shrink-0 overflow-hidden border border-zinc-800">
                         <img 
                           src={track.artwork || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=200'} 
                           alt={track.title} 
                           className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
                         />
                      </div>
                      <div className="max-w-[240px]">
                        <div className="flex items-center gap-2">
                          <p className={cn("text-[11px] font-black uppercase italic tracking-tight truncate", isActive ? "text-white" : "text-zinc-200")}>
                            {track.title}
                          </p>
                          {track.isHighQuality && (
                            <span className="text-[7px] font-black bg-[#dc2626] text-white px-1 py-0.5 rounded uppercase tracking-widest shrink-0">
                              Lossless
                            </span>
                          )}
                        </div>
                        <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest mt-0.5">{track.producer}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-5 text-zinc-500 font-black text-center hidden md:table-cell">{track.duration}</td>
                  <td className="px-4 py-5 text-zinc-500 font-black text-center hidden md:table-cell">{track.bpm}</td>
                  <td className="px-4 py-5 hidden lg:table-cell">
                    <div className="flex gap-1.5">
                      {track.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2.5 py-1 bg-zinc-900/50 border border-zinc-800 text-zinc-500 rounded-full text-[8px] font-black uppercase tracking-tighter">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-zinc-500 border border-zinc-800 rounded hover:text-[#dc2626] hover:border-[#dc2626] transition-colors" title="Free Download">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => openCheckout({
                          id: track.id,
                          name: track.title,
                          price: track.price,
                          description: 'Untagged MP3/WAV/Stems'
                        })}
                        className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded flex items-center gap-2 text-white font-black text-[10px] hover:border-red-600 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                        ${track.price.toFixed(2)}
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-5">
                    <button className="w-8 h-8 text-zinc-600 hover:text-white transition-colors flex items-center justify-center">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            }))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
