import React from 'react';
import { Lock } from 'lucide-react';
import { Track } from '../types';

interface VipAccessGateProps {
  track?: Track | null;
}

export const VipAccessGate: React.FC<VipAccessGateProps> = ({ track }) => {
  return (
    <div className="bg-white border-2 border-[#dc2626] rounded-xl p-10 max-w-[500px] w-full mx-auto my-12 text-[#111827] shadow-[0_15px_35px_rgba(220,38,38,0.15)] text-center box-border font-sans">
      {/* Artwork Preview Thumbnail */}
      <div className="w-[120px] h-[120px] bg-[#f3f4f6] border-2 border-[#dc2626] rounded-xl mx-auto mb-5 flex items-center justify-center overflow-hidden shadow-md relative group">
        {track ? (
          <img 
            src={`https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg`} 
            alt={track.title} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-[0.7rem] font-bold text-[#6b7280]">ARTWORK</div>
        )}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Lock className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Header & Prompt */}
      <div className="text-[0.7rem] color-[#dc2626] font-black tracking-[0.15em] uppercase mb-2 text-[#dc2626]">
        VIP ACCESS GATE
      </div>
      <h2 className="text-[1.5rem] font-black mb-2 tracking-tight leading-none uppercase italic">
        Unlock Free Download & Stems
      </h2>
      <p className="text-[#6b7280] text-[0.9rem] mb-8 font-medium leading-relaxed px-4">
        Join the Pyrex Spinna VIP mailing list to get instant access to unreleased human beats, sound kits, and drop notifications.
      </p>

      {/* Email Form */}
      <div className="flex flex-col gap-3">
        <input 
          type="email" 
          placeholder="Enter your email address..." 
          className="bg-[#f9fafb] border border-[#d1d5db] p-4 rounded-lg text-[#111827] text-[0.95rem] outline-none text-center focus:border-[#dc2626] transition-colors font-bold"
        />
        <button className="bg-[#dc2626] hover:bg-red-700 text-white border-none p-4 rounded-lg font-black text-[1rem] uppercase tracking-widest cursor-pointer shadow-[0_4px_12px_rgba(220,38,38,0.3)] transition-all active:scale-95">
          UNLOCK NOW
        </button>
      </div>

      {/* Privacy Note */}
      <div className="text-[#9ca3af] text-[0.7rem] mt-5 font-bold uppercase tracking-wide">
        100% Human Beats Only. No spam ever.
      </div>
    </div>
  );
};
