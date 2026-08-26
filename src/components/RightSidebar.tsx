import React from 'react';
import { Share2, Globe, Music2, MapPin, Calendar, CheckCircle2, UserCircle, MessageCircle } from 'lucide-react';
import { useStats } from '../context/StatsContext';
import { useSettings } from '../context/SettingsContext';

export const RightSidebar: React.FC = () => {
  const { stats, toggleFollow } = useStats();
  const { settings } = useSettings();

  return (
    <div className="space-y-6">
      {/* About Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">About Producer</h3>
        <p className="text-xs text-zinc-500 leading-relaxed mb-6">
          {settings.bio}
        </p>
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium">
            <MapPin className="w-3.5 h-3.5 text-red-600" />
            <span>Worldwide</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium">
            <Calendar className="w-3.5 h-3.5 text-red-600" />
            <span>Member since {settings.memberSince}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
            <span>Verified Producer</span>
          </div>
        </div>
      </div>

      {/* Hardware Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">Hardware & DAW</h3>
        <p className="text-xs text-zinc-500 font-bold italic tracking-wide">
          {settings.hardware}
        </p>
      </div>

      {/* Follow Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">Follow Me</h3>
        <button 
          onClick={toggleFollow}
          className={`w-full mb-4 py-2 font-black rounded-lg transition-all text-[10px] uppercase tracking-widest ${
            stats.isFollowing 
              ? 'bg-zinc-800 text-zinc-500 border border-zinc-700' 
              : 'bg-red-600 text-white shadow-lg shadow-red-900/20'
          }`}
        >
          {stats.isFollowing ? 'FOLLOWING ✓' : '+ FOLLOW'}
        </button>
        <div className="flex justify-between">
          {[Globe, Music2, Share2, MessageCircle].map((Icon, idx) => (
            <button key={idx} className="w-10 h-10 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-red-600 hover:border-red-600 transition-all">
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Playlists Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
        <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">My Playlists</h3>
        <div className="space-y-3">
          {[
            { label: '🔥 Hard Hits', count: 32 },
            { label: '🎧 My Collabs', count: 24 },
            { label: '💎 Top Picks', count: 18 },
            { label: '💰 Placements', count: 41 },
          ].map((item) => (
            <div key={item.label} className="flex justify-between items-center text-xs">
              <span className="text-zinc-300 font-bold">{item.label}</span>
              <span className="text-zinc-600 font-black">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
