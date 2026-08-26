import React from 'react';
import { Play, Pause } from 'lucide-react';
import { Track } from '../types';
import { cn } from '../lib/utils';

interface TopTracksGridProps {
  tracks: Track[];
  currentTrackId: string | null;
  isPlaying: boolean;
  onTrackSelect: (track: Track) => void;
}

const Waveform: React.FC = () => {
  return (
    <div className="flex items-center gap-0.5 h-6 overflow-hidden flex-1 opacity-40">
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="w-[2px] bg-zinc-600 rounded-full"
          style={{ height: `${Math.random() * 100}%` }}
        />
      ))}
    </div>
  );
};

export const TopTracksGrid: React.FC<TopTracksGridProps> = ({
  tracks,
  currentTrackId,
  isPlaying,
  onTrackSelect,
}) => {
  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-black text-white uppercase tracking-tighter">Top Tracks</h3>
        <button className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest hover:text-white transition-colors">
          View all
        </button>
      </div>

      <div className="space-y-2">
        {tracks.slice(0, 5).map((track, idx) => {
          const isActive = currentTrackId === track.id;
          return (
            <div
              key={track.id}
              className={cn(
                "flex items-center gap-4 p-2 bg-zinc-950 border border-zinc-800 rounded-lg hover:border-red-600/50 transition-all group",
                isActive && "border-red-600/50"
              )}
            >
              <span className="text-[10px] font-black text-zinc-700 w-4 text-center">{(idx + 1).toString().padStart(2, '0')}</span>
              
              <button
                onClick={() => onTrackSelect(track)}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-all shrink-0",
                  isActive 
                    ? "bg-red-600 text-white" 
                    : "bg-zinc-900 text-zinc-500 group-hover:bg-zinc-800 group-hover:text-white"
                )}
              >
                {isActive && isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className={cn("w-3.5 h-3.5 fill-current", !isActive && "ml-0.5")} />
                )}
              </button>

              <div className="w-10 h-10 bg-zinc-900 rounded shrink-0 overflow-hidden border border-zinc-800">
                 <img 
                   src={track.artwork || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=200'} 
                   alt={track.title} 
                   className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
                 />
              </div>

              <div className="min-w-[120px]">
                <div className="flex items-center gap-2">
                  <p className={cn("text-xs font-bold truncate", isActive ? "text-red-600" : "text-white")}>{track.title}</p>
                  {track.isHighQuality && (
                    <span className="text-[6px] font-black bg-[#dc2626] text-white px-1 py-0.5 rounded uppercase tracking-widest shrink-0">
                      Lossless
                    </span>
                  )}
                </div>
                <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">{track.producer}</p>
              </div>

              <div className="hidden md:block w-20 text-[10px] font-black text-zinc-600 text-center">
                {track.bpm} BPM
              </div>

              <div className="hidden lg:flex flex-1 items-center gap-3">
                <Waveform />
              </div>

              <button className="px-4 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-[10px] font-black text-white hover:border-red-600 transition-colors">
                ${track.price}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
