import React from 'react';
import { motion } from 'motion/react';
import { Play, ShoppingCart, Download, Heart, Share2, Plus, Zap } from 'lucide-react';
import { Track } from '../types';
import { cn } from '../lib/utils';

interface BouncingWaveformPlayerProps {
  track: Track;
  className?: string;
}

export const BouncingWaveformPlayer: React.FC<BouncingWaveformPlayerProps> = ({ track, className }) => {
  if (!track) return null;

  return (
    <div className={cn(
      "bg-white border-2 border-[#dc2626] rounded-xl p-8 w-full max-w-[1100px] mx-auto flex flex-col box-border shadow-[0_10px_25px_rgba(220,38,38,0.15)] text-[#111827] font-sans",
      className
    )}>
      {/* Top Interactive Action Bar */}
      <div className="flex justify-between items-center mb-6 border-bottom border-[#fee2e2] pb-4 border-b">
        <div className="flex gap-5 items-center">
          <button className="bg-transparent border-none text-[#4b5563] font-bold hover:text-black transition-colors flex items-center gap-2 text-[0.9rem] cursor-pointer">
            <Heart className="w-4 h-4" /> Like
          </button>
          <button className="bg-transparent border-none text-[#4b5563] font-bold hover:text-black transition-colors flex items-center gap-2 text-[0.9rem] cursor-pointer">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button className="bg-transparent border-none text-[#4b5563] font-bold hover:text-black transition-colors flex items-center gap-2 text-[0.9rem] cursor-pointer">
            <Plus className="w-4 h-4" /> Add to Playlist
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Free Download Button */}
          <button className="bg-white border-2 border-[#dc2626] text-[#dc2626] px-6 py-2.5 rounded-lg font-black text-[0.85rem] uppercase tracking-widest hover:bg-red-50 transition-colors shadow-sm flex items-center gap-2">
            <Download className="w-4 h-4" /> FREE
          </button>
          {/* Big Red Buy Button */}
          <button className="bg-[#dc2626] hover:bg-red-700 text-white border-none px-8 py-3 rounded-lg font-black text-[0.95rem] uppercase tracking-widest cursor-pointer shadow-[0_4px_12px_rgba(220,38,38,0.3)] transition-all active:scale-95">
            ADD TO CART — ${track.price.toFixed(2)}
          </button>
        </div>
      </div>

      {/* Inner Core Player Section (Red & White Theme) */}
      <div className="flex items-center gap-6 bg-[#fef2f2] border border-[#fca5a5] p-6 rounded-xl relative overflow-hidden group">
        {/* Track Artwork Thumbnail */}
        <div className="w-[80px] h-[80px] bg-white rounded-lg overflow-hidden border border-[#fecaca] shadow-md shrink-0 relative z-10">
          {track.artwork && (
            <img 
              src={track.artwork} 
              alt={track.title} 
              className="w-full h-full object-cover" 
            />
          )}
        </div>

        {/* Red Play Button */}
        <button className="bg-[#dc2626] text-white border-none w-[60px] h-[60px] rounded-full flex items-center justify-center cursor-pointer flex-shrink-0 shadow-[0_4px_10px_rgba(220,38,38,0.3)] hover:scale-105 transition-transform relative z-10">
          <Play className="w-7 h-7 fill-current ml-1" />
        </button>

        {/* Track Information Stack */}
        <div className="flex-grow relative z-10">
          <div className="flex items-center gap-3 mb-1">
            <div className="text-xl font-black text-[#111827] uppercase italic tracking-tight leading-none">{track.title}</div>
            {track.isHighQuality && (
              <div className="bg-black text-white px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                <Zap className="w-2.5 h-2.5 fill-[#dc2626] text-[#dc2626]" />
                Lossless Audio
              </div>
            )}
          </div>
          <div className="flex gap-2.5">
            <span className="bg-[#dc2626] text-white px-2.5 py-1 rounded text-[0.65rem] font-black uppercase tracking-widest">
              {track.bpm} BPM
            </span>
            <span className="bg-[#fee2e2] text-[#991b1b] px-2.5 py-1 rounded text-[0.65rem] font-black uppercase tracking-widest border border-[#f87171]">
              A# MINOR
            </span>
            <span className="bg-[#fee2e2] text-[#991b1b] px-2.5 py-1 rounded text-[0.65rem] font-black uppercase tracking-widest border border-[#f87171]">
              {track.producer}
            </span>
          </div>
        </div>

        {/* Time Counter */}
        <div className="font-black text-[#dc2626] text-lg tracking-tighter tabular-nums relative z-10">
          0:00 / {track.duration}
        </div>
      </div>
    </div>
  );
};
