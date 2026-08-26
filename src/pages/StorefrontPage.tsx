import React from 'react';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { TrackTable } from '../components/TrackTable';
import { usePersistentBeats } from '../context/TracksContext';
import { useAudio } from '../context/AudioContext';

const StorefrontPage: React.FC = () => {
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const { beats: tracks } = usePersistentBeats();

  return (
    <div className="w-full min-h-screen bg-transparent">
      {/* Immersive Hero Banner */}
      <div 
        className="w-full h-[450px] bg-cover bg-center flex flex-col justify-center items-start px-12 md:px-24 relative"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(11,15,25,0.3), rgba(11,15,25,1)), url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop')` }}
      >
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase italic mb-8"
        >
          Your First Hit <br /> Starts Here
        </motion.h1>
        
        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center px-6 h-14 gap-4">
          <Search className="w-5 h-5 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Explore new sounds - search for anything..." 
            className="bg-transparent border-none outline-none text-white flex-1 placeholder:text-zinc-500 text-sm font-medium"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-16 py-12 space-y-12">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-6">
          <h2 className="text-xl font-black text-white uppercase tracking-widest italic">Top Tracks</h2>
          <div className="flex gap-4">
            <select className="bg-transparent border-none text-xs font-black text-zinc-500 uppercase tracking-widest outline-none cursor-pointer hover:text-white">
              <option>Most Popular</option>
              <option>Newest</option>
            </select>
          </div>
        </div>

        <TrackTable
          tracks={tracks}
          currentTrackId={currentTrack?.id || null}
          isPlaying={isPlaying}
          onTrackSelect={playTrack}
        />

        <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-16 text-center">
          <h2 className="text-3xl font-black text-white uppercase italic mb-4">Bulk Deals Available</h2>
          <p className="text-zinc-500 max-w-xl mx-auto mb-10 font-medium">Buy 2 Get 1 Free on all MP3 and WAV leases. Discount applied automatically at checkout.</p>
          <button className="px-12 py-4 bg-white text-black font-black rounded text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
            View All Licenses
          </button>
        </div>
      </div>
    </div>
  );
};

export default StorefrontPage;
