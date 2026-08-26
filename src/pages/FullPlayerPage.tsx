import React from 'react';
import { useAudio } from '../context/AudioContext';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, ShoppingCart, Share2, Heart, ListMusic, Mic2, Users, Plus, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { usePersistentBeats } from '../context/TracksContext';

import { BouncingWaveformPlayer } from '../components/BouncingWaveformPlayer';
import { VipAccessGate } from '../components/VipAccessGate';

const FullPlayerPage: React.FC = () => {
  const { currentTrack, playTrack, progress } = useAudio();
  const { beats: tracks } = usePersistentBeats();

  if (!currentTrack) return null;

  return (
    <div className="mx-auto max-w-[1400px] min-h-screen bg-transparent text-white px-6 md:px-16 py-16 flex flex-col justify-center">
      {/* Featured Bouncing Waveform Player (Contains Action Bar & Buy Buttons) */}
      <div className="my-8">
        <BouncingWaveformPlayer track={currentTrack} />
      </div>

      {/* Red & White Middle Track List & Catalog Section */}
      <div className="bg-white border-2 border-[#dc2626] rounded-xl p-8 text-[#111827] shadow-[0_10px_25px_rgba(220,38,38,0.15)] max-w-[1100px] w-full mx-auto mt-16 font-sans">
        
        {/* Navigation Tabs (Related Tracks / Comments) */}
        <div className="flex gap-8 border-b-2 border-[#fee2e2] pb-4 mb-6">
          <div className="font-black text-[#dc2626] text-[1rem] cursor-pointer border-b-2 border-[#dc2626] pb-4 -mb-[1.1rem]">
            RELATED TRACKS
          </div>
          <div className="font-bold text-[#6b7280] text-[1rem] cursor-pointer hover:text-black transition-colors">
            COMMENTS
          </div>
        </div>

        {/* Track List Container */}
        <div className="space-y-2">
          {tracks.length === 0 ? (
            <div className="py-12 text-center text-[#6b7280] font-bold uppercase tracking-wider">
              No related tracks available.
            </div>
          ) : tracks.slice(0, 5).map((track, index) => {
            const isActive = currentTrack.id === track.id;
            return (
              <div 
                key={track.id} 
                className={cn(
                  "flex items-center justify-between p-3 px-4 rounded-lg border-b border-[#f3f4f6] transition-all group",
                  isActive ? "bg-[#fff5f5]" : "bg-white hover:bg-[#fff5f5]/50"
                )}
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => playTrack(track)}
                    className={cn(
                      "w-11 h-11 rounded-lg flex items-center justify-center font-bold text-sm transition-all shadow-sm",
                      isActive ? "bg-[#dc2626] text-white" : "bg-[#f3f4f6] border border-[#e5e7eb] text-[#374151] group-hover:bg-[#dc2626] group-hover:text-white"
                    )}
                  >
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </button>
                  <div>
                    <div className="font-black text-[#111827] text-[0.95rem] uppercase italic tracking-tight">{track.title}</div>
                    <div className="text-[#6b7280] text-[0.75rem] font-bold uppercase tracking-wider">{track.producer}</div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-[#6b7280] font-black text-[0.85rem] tabular-nums hidden sm:block">{track.duration}</span>
                  <span className="bg-[#fee2e2] text-[#991b1b] px-2.5 py-1 rounded text-[0.75rem] font-black uppercase tracking-widest border border-[#f87171] hidden md:block">
                    {track.bpm} BPM
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-[#dc2626] border border-[#dc2626] rounded-lg hover:bg-red-50 transition-colors" title="Free Download">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="bg-[#dc2626] hover:bg-red-700 text-white border-none px-5 py-2 rounded-lg font-black text-[0.8rem] uppercase tracking-widest shadow-md transition-all active:scale-95">
                      + ${track.price.toFixed(2)}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <VipAccessGate track={currentTrack} />
    </div>
  );
};

export default FullPlayerPage;
